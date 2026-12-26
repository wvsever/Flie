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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 3d160566c4c3407e3b12db3596947ba60d385f72"
 }
]
```

## lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3

- inputSha256: `e7727a6946bc4c54c6462211375ae0b2ae8621a1779c6ec589ff95152dc2bda0`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3","kind":"obligation","title":"Transport undertaking driver training and checks","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Vervoersondernemingen zijn verantwoordelijk voor het waarborgen dat hun bestuurders goed zijn opgeleid en geïnstrueerd met betrekking tot de correcte werking van digitale of analoge tachografen"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"voeren regelmatig controles uit om zich ervan te vergewissen dat hun bestuurders de tachograaf correct gebruiken"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"mag haar bestuurders niet direct of indirect aanzetten tot misbruik van tachografen."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e21","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e22","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Transport undertakings","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensure that drivers are properly trained and instructed on the correct working of digital or analogue tachographs; carry out regular checks that they use the tachograph correctly; and do not directly or indirectly encourage them to misuse it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e4"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e17","e21","e19","e18"]}],"limitations":["Art. 33(1) gives no interval for the regular checks. The similar duty of Art. 10(2) of Regulation (EC) No 561/2006 is in lk-776769e8-ddec-4564-8eed-fd960f1ef36c.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope, exemptions and indirect encouragement added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e6","e22","e20"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 33(1) is original text and applied from 2 March 2016 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003

- inputSha256: `0b6dd9ec90a76f810a016a535be9ef42dc3968ca98f52eb22d2d82285b6f00d2`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-da71c7dfde916c5deccfc776 (context), eu-tachograph-regulation-165-2014/p-405db8705bb88fbe72bb0fce (cited), eu-tachograph-regulation-165-2014/p-46e1c27b037befa23a7c573e (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (cited), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003","kind":"amendment","title":"Amendment since 2 March 2015: the radius in Article 13(1)(d), (f) and (p) of Regulation 561/2006, optional national exceptions, went from 50 km to 100 km","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-405db8705bb88fbe72bb0fce","quote":"in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst."},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-97ac278373b7685ed5c1a7d8","quote":"voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"De artikelen 24, 34 en 45 zijn van toepassing met ingang van 2 maart 2015."}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"Article 45 of Regulation (EU) No 165/2014 replaced 50 km by 100 km in Article 13(1)(d), (f) and (p) of Regulation (EC) No 561/2006 from 2 March 2015. The change is past, but its result still stands: the consolidation of 31 December 2024 shows 100 km in all three points.","evidenceIds":["e1","e7","e4","e5","e6"]},"conditions":[{"text":"Article 13(1) exempts nobody by itself. A Member State may allow exceptions to Articles 5 to 9 for its own territory, or with consent for that of another Member State, and may attach conditions.","evidenceIds":["e2"]},{"text":"Point (d): vehicles or combinations of at most 7.5 tonnes used by universal postal service providers to deliver items of that service, if this transport is not the driver's main activity. Point (f): goods vehicles running on natural gas, LPG or electricity, at most 7.5 tonnes including trailers. Point (p): vehicles carrying live animals from farms to local markets and back, or from markets to local slaughterhouses.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Article 45 applied from 2 March 2015, a year before most of the Regulation.","evidenceIds":["e7"]}],"limitations":["Whether a Member State uses these options must be read in its own law. For Belgium that is Art. 40 of the Royal Decree of 17 October 2016, not stated here.","Read in the archived Dutch consolidations of 31 December 2024 of both regulations, which are not the authentic text. Later amendments are not archived and were not read. The other exceptions of Article 13(1), and the exemption for tradespeople that Article 45 also inserted in Article 3, are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: start date, continuing effect and optional character added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-03-02","evidenceIds":["e7"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes Art. 45 apply from 2 March 2015. The quoted amendment is original text (▼B)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The amended radius still stands in the consolidation of 31 December 2024; later changes not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b

- inputSha256: `c9b9abd3fabef3cc050b76d9a76fcd218ecc96c88da5940554da77f54d9ae58c`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-566c3ddd1951db5170d8a415 (context), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (cited), eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (context), eu-tachograph-regulation-165-2014/p-bc3c3ecdbbd73986fa61c972 (context), eu-tachograph-regulation-165-2014/p-e96bd0cece09bd59ea0d9a0e (cited), eu-tachograph-regulation-165-2014/p-0d1c0a0b76202e357906dffe (cited), eu-tachograph-regulation-165-2014/p-ee7f2c6c4a41ff368f9c2f45 (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b","kind":"obligation","title":"Written justification of analogue tachograph seal breakage","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"de adapter zelf en de aansluiting ervan op het circuit;"},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:"},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"in noodgevallen;"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;"},{"id":"e8","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3d8d67315d948140dcccb9e4","quote":"op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld."},{"id":"e9","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"voor herstel of wijziging van het voertuig waardoor de verzegeling wordt aangetast. In dergelijke gevallen wordt in het voertuig een verklaring bewaard met vermelding van de datum en het tijdstip waarop de verzegeling is verbroken en van de redenen voor de verwijdering van de verzegeling. De Commissie ontwikkelt via uitvoeringshandelingen een standaardformulier voor een dergelijke verklaring."},{"id":"e10","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-e96bd0cece09bd59ea0d9a0e","quote":"De verwijderde of verbroken verzegelingen worden door een erkende installateur of werkplaats zonder onnodige vertraging en binnen zeven dagen vanaf de verwijdering of verbreking ervan, vervangen."},{"id":"e11","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-0d1c0a0b76202e357906dffe","quote":"Voordat de verzegelingen worden vervangen, wordt de tachograaf door een erkende werkplaats gecontroleerd en geijkt, behalve wanneer een verzegeling voor controledoeleinden is verwijderd of verbroken en door een controlerend ambtenaar is vervangen."},{"id":"e12","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"},{"id":"e13","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Whoever removes or breaks a seal of Annex I, Part V, point 4(b), (c) or (e), on an analogue tachograph. The text names no person.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"State the reasons for every breakage of these seals in writing and keep the statement available for the competent authority.","evidenceIds":["e1"]},"conditions":[{"text":"The seals are those on the ends of the connection between the tachograph and the vehicle, on the adapter and its connection to the circuit, and on the links of the adapter and the switch mechanism with the rest of the installation.","evidenceIds":["e2","e3","e4"]},{"text":"They may be removed only in an emergency, or to fit, adjust or repair a speed limiter or another device that contributes to road safety, and provided that the tachograph goes on working reliably and correctly.","evidenceIds":["e5","e6","e7","e8"]},{"text":"An approved fitter or workshop reseals immediately after fitting the speed limiter or other road-safety device, and in other cases within seven days.","evidenceIds":["e8"]},{"text":"Art. 22(5) of the Regulation also applies: if a seal is broken for repair or modification of the vehicle, a statement with date, time and reasons is kept in the vehicle; an approved fitter or workshop replaces the seal without undue delay and within seven days; and an approved workshop first checks and calibrates the tachograph. Seals removed for control purposes have their own rules there.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Resealing: immediately, or within seven days, as stated in the conditions.","evidenceIds":["e8","e10"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Annex I concerns analogue tachographs. How the periods of Annex I and Art. 22(5) fit together is not stated in the text. The standard form for the statement of Art. 22(5) is not archived.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: permitted cases, resealing periods and Art. 22(5) added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-12-31","evidenceIds":["e12","e13"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EU) No 165/2014. The duty to give written reasons (Annex I) is original text and applied from 2 March 2016 (Art. 48), but the replacement and calibration rules of Art. 22(5) quoted here are marked as text of Regulation (EU) 2020/1054, whose start clause is not archived. They very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d

- inputSha256: `c1f26db6cba2a6dfa3fe7eefd6c72f7baae7124ce29e3b8dada1118ffe37e5ca`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-5969262064311f44eb63fdb0 (cited), eu-tachograph-regulation-165-2014/p-3fea6d344a7b6b25847aa1f6 (cited), eu-tachograph-regulation-165-2014/p-eb6124a18e25189f0849321a (context), tachograph-royal-decree-2016/p-0bf7275bd85a717ca26b12ab (context), tachograph-royal-decree-2016/p-a1c2915dedc51478770a7482 (cited), tachograph-royal-decree-2016/p-8214c45d4c3c50dd5cddc3aa (context), eu-tachograph-regulation-165-2014/p-3d8d67315d948140dcccb9e4 (context), eu-tachograph-regulation-165-2014/p-0d1c0a0b76202e357906dffe (context), eu-tachograph-regulation-165-2014/p-ee7f2c6c4a41ff368f9c2f45 (cited), eu-tachograph-regulation-165-2014/p-4b98d25b4a6a092ebf6d8ce8 (context), tachograph-royal-decree-2016/p-64735617c1edbc874a04bc0b (context), tachograph-royal-decree-2016/p-ba357a391e519886a851a695 (cited), tachograph-royal-decree-2016/p-bbac625ca0ac1e0cdd6c0a5d (context), tachograph-royal-decree-2016/p-3b68d62c5b7367d0dc4ddbc6 (context), tachograph-royal-decree-2016/p-89ae1917e284d286842f1ca1 (cited), tachograph-royal-decree-2016/p-b197c262e73e54f83239b17a (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d","kind":"deadline","title":"Analogue tachograph: in-use accuracy check at least every six years; in Belgium inspection with calibration at least every two years","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-3fea6d344a7b6b25847aa1f6","quote":"b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen."},{"id":"e2","sourceId":"tachograph-royal-decree-2016","passageId":"p-a1c2915dedc51478770a7482","quote":"Art. 27. De voertuigen, onderworpen aan het in artikel 2 van Verordening 561/2006 bedoelde toepassingsgebied, ondergaan minstens om de twee jaar een inspectie van de tachograaf en van zijn installatie in haar geheel, overeenkomstig artikel 23 van Verordening 165/2014. Deze inspectie gebeurt met inbegrip van een ijking. Bij deze inspectie moet de installateur het installatieplaatje vernieuwen."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5969262064311f44eb63fdb0","quote":"De lidstaten wijzen de autoriteiten aan die de ijkingen en controles moeten verrichten."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-ee7f2c6c4a41ff368f9c2f45","quote":"Tachografen worden regelmatig door een erkende werkplaats geïnspecteerd. Ten minste om de twee jaar wordt een routine-inspectie uitgevoerd."},{"id":"e5","sourceId":"tachograph-royal-decree-2016","passageId":"p-ba357a391e519886a851a695","quote":"Art. 52. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"tachograph-royal-decree-2016","passageId":"p-89ae1917e284d286842f1ca1","quote":"Inwerkingtreding : 24 oktober 2016"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"The bodies designated by the Member States to carry out calibrations and checks of analogue tachographs; the vehicle must be presented for the check. Routine inspections are done by an approved workshop (Art. 23(1)).","evidenceIds":["e3","e4"]},"action":{"text":"Check at least once every six years that the errors of the analogue tachograph in use stay within the maximum permitted limits, and replace the installation plate at that check. In Belgium an inspection that includes a calibration, with renewal of the plate, is needed at least every two years.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Besides this check, every tachograph is inspected by an approved workshop at least every two years (Art. 23(1)).","evidenceIds":["e4"]}],"exceptions":[{"text":"A Member State may prescribe a shorter interval for vehicles registered on its territory.","evidenceIds":["e1"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 27): vehicles within Art. 2 of Regulation (EC) No 561/2006 undergo an inspection of the tachograph and its whole installation at least every two years, including a calibration, and the fitter renews the plate each time. The decree does not mention the six-year check by name; that the two-year calibration takes its place is a reading.","evidenceIds":["e2"]}],"timing":[{"text":"Annex I: at least once every six years. Belgium: at least every two years, with calibration.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Annex I, Part VI, point 3(b) concerns analogue tachographs only. The Belgian Art. 27 also requires an inspection on other occasions, such as after a repair or when the vehicle enters service; these are not stated here. Read in the archived text of the decree, updated to 19 March 2025.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: Belgian two-year inspection with calibration and the bodies that check added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-24","evidenceIds":["e5","e6","e7"],"note":"Latest start among the parts: the Belgian Royal Decree of 17 October 2016 entered into force on the day of its publication, 24 October 2016 (Art. 52); the archived Art. 27 shows no later amendment. The six-year check of Annex I is original text (▼B) and applied from 2 March 2016 (Art. 48 of Regulation (EU) No 165/2014)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date; later changes (Regulation after 31 December 2024, decree after 19 March 2025) not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01

- inputSha256: `b0f3ba57c7e4e54b645b2100a302d109fcda828531dd1bcfe7f9c203ee210d4b`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-ec7c391134630582e6f1f026 (context), eu-tachograph-regulation-165-2014/p-74dceaf0e2e68304a6702714 (cited), eu-tachograph-regulation-165-2014/p-b8f412735317ded89dea9fb2 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context), eu-tachograph-regulation-165-2014/p-25f7eafceac9b6d7f8e22de2 (cited), eu-tachograph-regulation-165-2014/p-6eb37227a242840f9c76421a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01","kind":"obligation","title":"Analogue tachograph roadside inspection evidence","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"Een bestuurder die rijdt met een voertuig dat is uitgerust met een analoge tachograaf, moet op verzoek van de voor controle bevoegde ambtenaar het volgende kunnen overleggen:"},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"de registratiebladen van de lopende dag en van de voorgaande 56 dagen;"},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-74dceaf0e2e68304a6702714","quote":"de bestuurderskaart, indien hij houder is van een dergelijke kaart, en"},{"id":"e5","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e17","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e21","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e22","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e23","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."},{"id":"e24","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-25f7eafceac9b6d7f8e22de2","quote":"02014R0165 — NL — 31.12.2024 — 003.001"}],"actor":{"text":"Driver of a vehicle fitted with an analogue tachograph","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Produce, on request by an authorised officer, the record sheets of the current day and the preceding 56 days, the driver card if the driver holds one, and all manual records and printouts of the current day and the preceding 56 days.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"On request of the authorised inspection officer.","evidenceIds":["e1"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e5"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e18","e22","e20","e19"]}],"timing":[{"text":"Current day plus preceding 56 days.","evidenceIds":["e2","e3"]}],"limitations":["The number of days before the 56-day wording is not in the archived text. Drivers of vehicles with a digital tachograph follow Art. 36(2), which is not stated here.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e24","e23","e21"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: the 56-day periods of Art. 36(1)(i) and (iii) are marked as text of Regulation (EU) 2020/1054, so it applied in this wording by the consolidation of 31 December 2024 at the latest; the start clause of that regulation is not archived. Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64

- inputSha256: `fcf6c0364a2d485c0a65e63158db6432c331d2427101cedd93875ab4500333fa`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context), tachograph-royal-decree-2016/p-a47c1ac003ea0cf438b398c5 (context), tachograph-royal-decree-2016/p-f3b3169eb370d36b814d4c49 (cited), tachograph-royal-decree-2016/p-ab8017909d3288dca35a4973 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64","kind":"obligation","title":"Transport undertaking keeps record sheets and Article 35 printouts for at least one year","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"De registratiebladen en in voorkomend geval de in artikel 35 bedoelde afdrukken worden door de vervoersondernemingen ten minste één jaar na het gebruik in chronologische volgorde en leesbare vorm bewaard; de onderneming verstrekt de betrokken bestuurder op diens verzoek een kopie."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"De registratiebladen, afdrukken en overgebrachte gegevens moeten op verzoek van de met de controleambtenaren worden overgelegd of overhandigd."},{"id":"e3","sourceId":"tachograph-royal-decree-2016","passageId":"p-f3b3169eb370d36b814d4c49","quote":"Art. 35. Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar."},{"id":"e4","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e15","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e16","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e19","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e20","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e21","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e22","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Transport undertakings","evidenceIds":["e1"]},"action":{"text":"Keep record sheets, and printouts under Article 35 where there are any, in chronological order and legible form for at least one year after use; give the driver concerned a copy on request; and show or hand over the sheets, printouts and downloaded data at the request of control officers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e4"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e17","e21","e19","e18"]}],"timing":[{"text":"Record sheets and Article 35 printouts: at least one year after use.","evidenceIds":["e1"]},{"text":"Not for downloaded data: in Belgium the company keeps data downloaded from the vehicle unit and the driver card for at least five years (Royal Decree of 17 October 2016, Art. 35).","evidenceIds":["e3"]}],"limitations":["The Belgian period for downloaded data is recorded in lk-2c5849d9-6478-4c8d-ba22-aadb9ee3113a, the driver's right to a copy of driver-card data in lk-f9011f22-d116-4de8-b33a-c13dc73441b7. Longer retention periods for the same documents under other laws were not checked.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope, exemptions, production on request and the difference with downloaded data added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e6","e22","e20"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 33(2) is original text and applied from 2 March 2016 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011

- inputSha256: `a2f12094be3ac74c38896b8a8eb677abb647cc814fd6268db5fe23edd30104e0`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-88d6af229c06efae5dd03e33 (context), eu-tachograph-regulation-165-2014/p-93c49f6942fd4bcef9ac5fa6 (cited), eu-tachograph-regulation-165-2014/p-37ce49504010cb6081c1cbc4 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011","kind":"definition","title":"Ordinary residence for driver card","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-93c49f6942fd4bcef9ac5fa6","quote":"De gewone verblijfplaats van een natuurlijke persoon die beroepsmatig verbonden is met een andere plaats dan die waar hij in persoonlijk opzicht mee verbonden is en die dientengevolge afwisselend in twee of meer lidstaten verblijft, wordt geacht de plaats te zijn waarmee hij in persoonlijk opzicht verbonden is, op voorwaarde dat hij er regelmatig terugkeert. Deze laatste voorwaarde vervalt ingeval de betrokkene in een lidstaat verblijft om een opdracht van bepaalde duur te vervullen."},{"id":"e3","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Natural person applying for a driver card","evidenceIds":["e1"]},"action":{"text":"Ordinary residence means the place where a person usually lives, that is at least 185 days per calendar year, because of personal and occupational ties or, for a person without occupational ties there, because of clearly close personal ties.","evidenceIds":["e1"]},"exceptions":[{"text":"A person whose occupational ties are in a different place from their personal ties, and who therefore lives alternately in two or more Member States, is deemed to reside at the place of the personal ties, provided that they return there regularly. That last condition falls away if the person stays in a Member State to carry out an assignment of fixed duration.","evidenceIds":["e2"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Art. 26(2) gives this meaning for Article 26 (issue of the card). Arts. 28 and 29 use the same term without their own definition. Art. 26(4), on a temporary card for a driver without ordinary residence in a Member State or AETR state, is not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: special rule for people with ties in different Member States added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-02","evidenceIds":["e3"],"note":"Art. 48 of Regulation (EU) No 165/2014 makes the Regulation apply from 2 March 2016, subject to the transitional measures of Art. 46. The consolidation marks Art. 26(2) as original text (▼B). An earlier regulation, (EEC) No 3821/85, may have held a similar rule before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018

- inputSha256: `393f3b7390c4b86254c2872cfb1c39c334d88df984a71456e7fac248c703f6aa`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-81ea1865bb480c5a06a73166 (context), eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (cited), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018","kind":"obligation","title":"Correct operation of tachographs","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b2a2f8c2de38ff3dea5fe30b","quote":"Vervoersondernemingen en bestuurders zorgen ervoor dat digitale tachografen en bestuurderskaarten correct werken en correct worden gebruikt. Vervoersondernemingen en bestuurders die gebruikmaken van analoge tachografen, zorgen ervoor dat deze correct werken en dat de registratiebladen correct wordt gebruikt."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e19","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e20","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Transport undertakings and drivers","evidenceIds":["e1"]},"action":{"text":"Ensure digital tachographs and driver cards operate correctly and are used correctly; for analogue equipment ensure correct operation and use of record sheets.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e2"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e15","e19","e17","e16"]}],"limitations":["Which generation of tachograph a vehicle needs is not stated here.","Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e20","e18"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 32(1) is original text and applied from 2 March 2016 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019

- inputSha256: `323dee3c1cb046c8c87e52a01e14a2dafba12e15f258f65988ffe0193389392d`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019","kind":"obligation","title":"Supply approved analogue record sheets","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Vervoersondernemingen voorzien dat de bestuurder van een voertuig uitgerust met analoge tachografen met voldoende registratiebladen, rekening houdend met het persoonlijke karakter van deze bladen, de duur van de dienst en de mogelijkheid om eventueel beschadigde of door een bevoegde controleambtenaar in beslag genomen registratiebladen te vervangen. Vervoersondernemingen verstrekken de bestuurders slechts de registratiebladen van een goedgekeurd model, die geschikt zijn voor gebruik in het in het voertuig geïnstalleerde apparaat."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e19","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e20","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Transport undertakings operating vehicles with analogue tachographs","evidenceIds":["e1"]},"action":{"text":"Supply enough record sheets, taking account of their personal character, the length of the service and the possible need to replace sheets that are damaged or seized by a control officer; supply only sheets of an approved model that suit the equipment installed in the vehicle.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e2"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e15","e19","e17","e16"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e20","e18"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 33(1), second subparagraph is original text and applied from 2 March 2016 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a

- inputSha256: `9d322ea47b5383980cedcf157db9e90bf9c0ca10e89d0c1949db6f54ab5c11e9`
- dependencyDigests: `{}`
- passages: eu-tachograph-regulation-165-2014/p-b2a2f8c2de38ff3dea5fe30b (context), eu-tachograph-regulation-165-2014/p-5dd9dcbd9d05f24e844b3013 (cited), eu-tachograph-regulation-165-2014/p-d381903e3d2e080597308407 (context), eu-tachograph-regulation-165-2014/p-506532382832644847f0cab1 (context), eu-tachograph-regulation-165-2014/p-b980b2e0a5d6cbeb78ffe389 (cited), eu-tachograph-regulation-165-2014/p-a926786f8325bec131cafe8b (context), eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), tachograph-royal-decree-2016/p-9707d77d8f34b88c93edfeff (context), tachograph-royal-decree-2016/p-d0077e18884318120fe35c05 (cited), tachograph-royal-decree-2016/p-b005550f4c13ca90ae565374 (context), tachograph-royal-decree-2016/p-6316fc95ea0abb21d980d630 (context), tachograph-royal-decree-2016/p-75afb259de943532efa038d0 (cited), tachograph-royal-decree-2016/p-c229ad25139764327c724ff8 (cited), tachograph-royal-decree-2016/p-3d3da42ac9bc06e3f5ed5c40 (context), eu-tachograph-regulation-165-2014/p-ead12ac5d76b15863689d31b (context), eu-tachograph-regulation-165-2014/p-667c3011a2b3a46e4605904e (cited), eu-tachograph-regulation-165-2014/p-6aabadef603f58ecdcb8b14c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a","kind":"obligation","title":"Digital tachograph printout readiness","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-5dd9dcbd9d05f24e844b3013","quote":"Indien een voertuig is uitgerust met een digitale tachograaf zien de vervoersonderneming en de bestuurder erop toe dat, rekening houdend met de duur van de dienst, de afdruk van gegevens van de tachograaf op verzoek van een controlerend ambtenaar in geval van controle correct kan worden gemaakt."},{"id":"e2","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De tachografen worden geïnstalleerd en gebruikt in voertuigen, bestemd voor het vervoer van personen of goederen over de weg, die in een lidstaat zijn ingeschreven en waarop Verordening (EG) nr. 561/2006 van toepassing is."},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of"},{"id":"e5","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd."},{"id":"e6","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"uitsluitend binnen de Gemeenschap; of"},{"id":"e7","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte."},{"id":"e8","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"Deze verordening is niet van toepassing op wegvervoer door:"},{"id":"e9","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e10","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e11","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e12","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"},{"id":"e13","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e14","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"},{"id":"e15","sourceId":"tachograph-royal-decree-2016","passageId":"p-d0077e18884318120fe35c05","quote":"Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :\n- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 3 van Verordening 561/2006;\n- voertuigen bedoeld in artikel 40;\n- voertuigen bedoeld in artikel 2, lid 2 van de AETR."},{"id":"e16","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"f) voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, het onderhoud van en het toezicht op wegen, de huis-aan-huisophaling en verwijdering van huishoudelijk afval, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;"},{"id":"e17","sourceId":"tachograph-royal-decree-2016","passageId":"p-75afb259de943532efa038d0","quote":"Art. 40.De artikelen 5 tot 9 van Verordening 561/2006 [1 en de artikelen 3 tot en met 6 van bijlage Road-1, deel B, afdeling 2 van de Handels- en Samenwerkingsovereenkomst tussen de Europese Unie en de Europese Gemeenschap voor Atoomenergie, enerzijds, en het Verenigd Koninkrijk van Groot-Brittannië en Noord-Ierland, anderzijds, gedaan te Brussel en Londen op 30 december 2020]1 zijn niet van toepassing op het vervoer dat wordt verricht met :"},{"id":"e18","sourceId":"tachograph-royal-decree-2016","passageId":"p-c229ad25139764327c724ff8","quote":"(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>"},{"id":"e19","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-b980b2e0a5d6cbeb78ffe389","quote":"De lidstaten mogen de in artikel 13, leden 1 en 3, van Verordening (EG) nr. 561/2006 bedoelde voertuigen van de toepassing van deze verordening vrijstellen."},{"id":"e20","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-667c3011a2b3a46e4605904e","quote":"Zij is, onder voorbehoud van de in artikel 46 bedoelde overgangsmaatregelen, van toepassing met ingang van 2 maart 2016."}],"actor":{"text":"Transport undertaking and driver","evidenceIds":["e1"]},"action":{"text":"Ensure a digital tachograph printout can be correctly produced on a control officer's request, taking account of service duration.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Art. 3(1)): the vehicle is registered in a Member State, is intended for road transport of persons or goods, and Regulation (EC) No 561/2006 applies. That is the case (its Art. 2) for goods transport where the maximum permissible mass of the vehicles, including any trailer or semi-trailer, is more than 3.5 tonnes; from 1 July 2026 also for goods in international transport or cabotage above 2.5 tonnes; and for passenger transport by vehicles built or permanently fitted to carry more than nine persons including the driver, and intended for that. The transport takes place only within the EU, or between the EU, Switzerland and the EEA countries.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Regulation (EC) No 561/2006, and so the tachograph duty, does not apply to the transport listed in its Art. 3. Examples: point (aa), vehicles or combinations of not more than 7.5 tonnes used to carry materials, equipment or machinery that the driver needs for their work, or to deliver goods produced on a craft basis, only within a radius of 100 km from the base of the undertaking, if driving is not the driver's main activity and the transport is not for third parties; point (h), non-commercial goods transport with vehicles or combinations of not more than 7.5 tonnes; point (ha), own-account goods transport above 2.5 but not above 3.5 tonnes, trailers included, if driving is not the main activity of the person who drives. The other points are not restated.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e2"]},{"text":"Belgium (Royal Decree of 17 October 2016, Art. 3): a tachograph need not be installed or, if installed, need not be used in vehicles that do no road transport within Art. 2 of Regulation 561/2006, in vehicles of its Art. 3, in vehicles listed in Art. 40 of the decree, and in vehicles of Art. 2(2) of the AETR. Art. 40 has its own limits per point; point (f), for example, covers vehicles used for sewerage, flood protection, water, gas or electricity services and road maintenance and inspection.","evidenceIds":["e15","e19","e17","e16"]}],"limitations":["Read in the archived Dutch consolidation of Regulation (EU) No 165/2014 of 31 December 2024, which is not the authentic text; later amendments are not archived and were not read. The English wording is a translation.","Transport partly outside the EU, Switzerland and the EEA can fall under the AETR instead, and goods journeys between the EU and the United Kingdom under Annex 31 of the EU-UK Trade and Cooperation Agreement; see lk-d1b3c72e-e17b-4a6c-9d32-f8b2a1c90003 and lk-776769e8-ddec-4564-8eed-fd960f1ef36c. Their tachograph rules are not stated here.","Research proposition, not validated. Empty arrays do not establish absence of other conditions or exceptions.","LR7 improvement 2026-12-26: scope and exemptions added; dated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e4","e20","e18"],"note":"Latest start among the parts of the record: Art. 2(1)(aa) of Regulation (EC) No 561/2006 adds goods vehicles above 2.5 tonnes in international transport or cabotage from 1 July 2026. For the other transport the rule applied earlier: Art. 33(1), third subparagraph is original text and applied from 2 March 2016 (Art. 48). Art. 40 of the Belgian decree was last amended from 19 March 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after the consolidation of 31 December 2024 not checked."},"verifiedOn":"2026-12-26"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-tachograph-regulation-165-2014 p-b2a2f8c2de38ff3dea5fe30b (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-5dd9dcbd9d05f24e844b3013 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-d381903e3d2e080597308407 (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-506532382832644847f0cab1 (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-b980b2e0a5d6cbeb78ffe389 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-a926786f8325bec131cafe8b (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
4 bis.
Uiterlijk vier jaar na de inwerkingtreding van de in artikel 11, tweede alinea, genoemde gedetailleerde bepalingen, worden voertuigen uitgerust met een slimme tachograaf die voldoet aan bijlage I C bij Uitvoeringsverordening (EU) 2016/799 van de Commissie ( 10 ), die in een andere lidstaat dan de lidstaat van inschrijving worden gebruikt, voorzien van een slimme tachograaf zoals bepaald in de artikelen 8, 9 en 10 van deze verordening.
▼B
5.
De lidstaten kunnen met betrekking tot binnenlands vervoer de installatie en het gebruik van tachografen in overeenstemming met deze verordening verplicht stellen in alle voertuigen waarvoor hun installatie en het gebruik daarvan niet op een andere wijze op grond van lid 1 verplicht is.
```

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### tachograph-royal-decree-2016 p-9707d77d8f34b88c93edfeff (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### tachograph-royal-decree-2016 p-d0077e18884318120fe35c05 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
Art. 3. De tachograaf moet niet geïnstalleerd zijn of moet, wanneer deze geïnstalleerd is, niet gebruikt worden in :
- voertuigen die geen wegvervoer verrichten in de zin van artikel 2 van Verordening 561/2006;
- voertuigen bedoeld in artikel 3 van Verordening 561/2006;
- voertuigen bedoeld in artikel 40;
- voertuigen bedoeld in artikel 2, lid 2 van de AETR.
HOOFDSTUK 2. - Bepalingen inzake de tachograaf
Afdeling 1. - Productie en typegoedkeuringen van tachografen en hun accessoires
```

### tachograph-royal-decree-2016 p-b005550f4c13ca90ae565374 (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### tachograph-royal-decree-2016 p-6316fc95ea0abb21d980d630 (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
Art. 39. Voor nationaal vervoer verricht binnen een straal van 50 kilometer rond de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen die straal ligt, wordt de minimumleeftijd van de bijrijders teruggebracht tot 16 jaar, op voorwaarde dat zulks geschiedt met het oog op de beroepsopleiding en binnen de grenzen van de nationale arbeidswetgeving.
```

### tachograph-royal-decree-2016 p-75afb259de943532efa038d0 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### tachograph-royal-decree-2016 p-c229ad25139764327c724ff8 (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
(2)<KB 2025-03-07/02, art. 1, 005; Inwerkingtreding : 19-03-2025>
```

### tachograph-royal-decree-2016 p-3d3da42ac9bc06e3f5ed5c40 (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
Art. 41. Het is niet verplicht om de verkorting van wekelijkse rusttijd te compenseren zoals voorzien in artikel 8, lid 6, tweede streepje van Verordening 561/2006, bij gebruik van voertuigen voor truckruns : parades met filantropisch en niet-commercieel karakter, waarbij vrachtwagenchauffeurs onbetaald en op trage snelheid een stad of meerdere dorpen in België met gehandicapte kinderen aan boord doorkruisen.
De bestuurders kunnen slechts eenmaal per jaar, op vrijwillige wijze, deelnemen aan deze truckruns, die zich enkel kunnen afspelen in het weekend.
Deze niet-commerciële verplaatsingen mogen noch een concurrentievoordeel opleveren voor de ondernemingen die eraan deelnemen, noch een negatieve invloed hebben op de verkeersveiligheid.
Zowel het ingevulde deelnemersformulier als een afschrift van het besluit van de Europese Commissie van 22 juni 2011 waarbij België wordt gemachtigd een uitzondering toe te staan op de toepassing van artikel 8 van Verordening 561/2006, dienen zich in het voertuig te bevinden. Beide documenten zijn beschikbaar op de website van de Federale Overheidsdienst Mobiliteit en Vervoer.
HOOFDSTUK 4. - Arbeidstijd van de zelfstandige bestuurders
```

### eu-tachograph-regulation-165-2014 p-ead12ac5d76b15863689d31b (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

```text
Artikel 47
Intrekking
Verordening (EEG) nr. 3821/85 wordt ingetrokken. Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de onderhavige verordening.
```

### eu-tachograph-regulation-165-2014 p-667c3011a2b3a46e4605904e (cited by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-6aabadef603f58ecdcb8b14c (context by lk-4e72a1b6-9c30-4d58-bf64-821e5ad907c3, lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01, lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0019, lk-b7ab3df9-84d2-48a5-b79d-0a1934cc001a)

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

### eu-tachograph-regulation-165-2014 p-da71c7dfde916c5deccfc776 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 45
Wijziging van Verordening (EG) nr. 561/2006
Verordening (EG) nr. 561/2006 wordt als volgt gewijzigd:
1)
In artikel 3 wordt het volgende punt ingevoegd na punt a):
„a bis)
voertuigen of combinaties van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden gebruikt en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is.”.
2)
```

### eu-tachograph-regulation-165-2014 p-405db8705bb88fbe72bb0fce (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 13, lid 1, wordt als volgt gewijzigd:
a)
in de punten d), f) en p) worden de woorden „50 km” of „50 km” vervangen door de woorden „100 km”;
b)
de eerste alinea van punt d) wordt vervangen door:
„d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( *1 ) voor het bezorgen van goederen in het kader van de universele dienst.
```

### eu-tachograph-regulation-165-2014 p-46e1c27b037befa23a7c573e (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 46
Overgangsmaatregelen
Zolang de in deze verordening genoemde uitvoeringshandelingen niet zijn vastgesteld en zij niet voor de uitvoering van deze verordening kunnen worden toegepast, blijven de bepalingen van Verordening (EEG) nr. 3821/85 en in bijlage IB daarvan, als overgangsmaatregel van toepassing, tot de datum waarop de in deze verordening genoemde uitvoeringshandelingen van toepassing worden.
```

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 12
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
▼M3
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
▼B
```

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 13
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw‐, tuinbouw‐, bosbouw‐, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land‐ en bosbouwtrekkers die worden gebruikt voor land‐ of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat deze voertuigen bezit, huurt of least;
▼M2
d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst.
▼B
Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
▼M3
e)
voertuigen die uitsluitend worden gebruikt op eilanden of regio’s die geïsoleerd zijn van de rest van het nationale grondgebied met een oppervlakte van maximaal 2 300 km2 en die niet met de rest van het nationale grondgebied zijn verbonden door een brug, een wad of een tunnel, geschikt voor het verkeer van motorvoertuigen, en die niet grenzen aan een andere lidstaat;
▼B
f)
voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;
```

### eu-driving-times-regulation-561-2006 p-57ee29088d55ec48907a3ce9 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
g)
voertuigen die worden gebruikt voor autorijlessen en ‐examens met het oog op het verkrijgen van een rijbewijs of een getuigschrift van vakbekwaamheid, op voorwaarde dat deze voertuigen niet worden gebruikt voor het commerciële vervoer van goederen of personen;
▼C1
h)
voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, onderhoud van en toezicht op wegen, de deur-aan-deurophaaldienst voor huishoudelijk afval en de verwijdering ervan, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
▼B
i)
voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
j)
speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
k)
speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
▼C2
l)
voertuigen voor het ophalen van melk op boerderijen en/of voor het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar boerderijen;
▼B
m)
speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
n)
voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafvallen;
```

### eu-driving-times-regulation-561-2006 p-97ac278373b7685ed5c1a7d8 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
o)
voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslagcentra en spoorwegterminals;
p)
voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;
▼M3
q)
voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;
r)
voertuigen die worden gebruikt voor de levering van stortklaar beton.
▼B
2.
De lidstaten stellen de Commissie in kennis van de uitzonderingen die zij uit hoofde van lid 1 hebben toegestaan en de Commissie brengt deze ter kennis van de andere lidstaten.
3.
Op voorwaarde dat geen afbreuk wordt gedaan aan de doelstellingen van artikel 1 en de bestuurders voldoende worden beschermd, kan een lidstaat na goedkeuring door de Commissie voor voertuigen die worden gebruikt in van tevoren afgebakende gebieden met een bevolkingsdichtheid van minder dan vijf inwoners per vierkante kilometer op zijn grondgebied in de volgende gevallen beperkte uitzonderingen op deze verordening toestaan:
—
voor nationale geregelde diensten van personenvervoer waarvan de dienstregelingen door de autoriteiten zijn bevestigd, uitzonderingen wat betreft de onderbrekingen, en
—
voor binnenlandse goederenvervoersactiviteiten over de weg voor eigen rekening of voor rekening van derden die geen gevolgen hebben voor de interne markt en die nodig zijn om bepaalde sectoren van de industrie op het grondgebied in stand te houden en waarvoor de uitzonderingsbepalingen van deze verordening een straal van maximaal 100 km voorschrijven.
Het wegvervoer waarop deze uitzonderingen van toepassing zijn, kan, uitsluitend om de rit te beginnen of te beëindigen, een rit omvatten naar een gebied met een bevolkingsdichtheid van vijf of meer inwoners per vierkante kilometer. De aard en omvang van dergelijke maatregelen dienen proportioneel te zijn.
```

### eu-driving-times-regulation-561-2006 p-71b967d8dfaff042ea5d87b4 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a90003)

```text
Artikel 14
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten.
▼M3
2.
In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht. De Commissie maakt deze informatie onmiddellijk bekend op een openbare website.
▼B
3.
De Commissie brengt elke krachtens dit artikel verleende uitzondering ter kennis van de andere lidstaten.
▼M3
```

### eu-tachograph-regulation-165-2014 p-566c3ddd1951db5170d8a415 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
1.
De controleapparaten moeten zodanig in de voertuigen worden geïnstalleerd dat enerzijds de bestuurder gemakkelijk vanaf zijn zitplaats de aanwijsinrichting voor de snelheid, de totaalteller en het uurwerk kan controleren en anderzijds alle elementen ervan, met inbegrip van de overbrengingsorganen, zijn beschermd tegen toevallige beschadiging.
2.
De constante van het controleapparaat moet kunnen worden aangepast aan de kenmerkende coëfficiënt van het voertuig door middel van een daartoe geschikte inrichting, de adapter.
Voertuigen met verschillende brugoverbrenging moeten zijn voorzien van een schakelorgaan om deze verschillende overbrengingen automatisch terug te brengen tot de overbrenging waarop het toestel door de adapter op het voertuig is ingesteld.
3.
Na de eerste ijking moet op het voertuig, in de nabijheid van of op het apparaat, een goed zichtbaar installatieplaatje worden bevestigd. Na elke door een erkende installateur of erkende werkplaats verrichte werkzaamheid, waarbij de regeling van de installatie als zodanig moet worden gewijzigd, dient een nieuw installatieplaatje te worden aangebracht, dat het oude vervangt.
Op het installatieplaatje moeten ten minste de volgende gegevens zijn aangebracht:
—
naam, adres of handelsnaam van de erkende installateur, werkplaats of voertuigfabrikant,
—
kenmerkende coëfficiënt van het voertuig in de vorm „w = … omw/km” of „w = … imp/km”,
—
de effectieve omtrek der wielbanden, in de vorm „1 = … mm”,
—
datum waarop de kenmerkende coëfficiënt van het voertuig is vastgesteld en de effectieve cirkelomtrek van de wielbanden is gemeten.
4.
Verzegeling
De volgende onderdelen moeten worden verzegeld:
a)
```

### eu-tachograph-regulation-165-2014 p-3d8d67315d948140dcccb9e4 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
het installatieplaatje, tenzij het zodanig is aangebracht dat het niet kan worden verwijderd zonder de daarop aangebrachte aanduidingen te vernietigen;
b)
de uiteinden van de verbinding tussen het eigenlijke controleapparaat en het voertuig;
c)
de adapter zelf en de aansluiting ervan op het circuit;
d)
het schakelorgaan voor voertuigen met verschillende brugoverbrengingen;
e)
de verbindingen van de adapter en het schakelorgaan met de overige delen van de installatie;
f)
de in deel III, onder a), punt 7.2, genoemde omhulsels;
g)
ieder omhulsel dat toegang verschaft tot de middelen om de constante van het controleapparaat aan de kenmerkende coëfficiënt van het voertuig aan te passen.
In bijzondere gevallen kunnen andere verzegelingen worden geëist bij de goedkeuring van het model van het apparaat en de plaats van deze verzegelingen moet op het goedkeuringscertificaat worden vermeld.
De onder b), c) en e) van de eerste alinea genoemde verzegelingen mogen worden verwijderd:
—
in noodgevallen;
—
voor het plaatsen, afstellen of repareren van een snelheidsbegrenzer of om het even welke andere tot de verkeersveiligheid bijdragende inrichting;
op voorwaarde dat het controleapparaat op betrouwbare en juiste wijze blijft functioneren en door een erkende installateur of werkplaats onmiddellijk na het plaatsen van de snelheidsbegrenzer dan wel om het even welke andere tot de verkeersveiligheid bijdragende inrichting of in andere gevallen binnen zeven dagen opnieuw wordt verzegeld. Iedere verbreking van deze zegels moet schriftelijk worden gemotiveerd; deze motivering dient ter beschikking van het bevoegde gezag te worden gehouden.
```

### eu-tachograph-regulation-165-2014 p-5969262064311f44eb63fdb0 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
5.
De kabels waarmee de impulsoverbrenger op het controleapparaat wordt aangesloten, moeten worden beschermd met een naadloos met kunststof bekleed roestvrij stalen omhulsel met krimpverbindingen, tenzij een zelfde mate van bescherming tegen manipulatie wordt verkregen met een andere methode (zoals elektronische beveiliging van de kabels door bijvoorbeeld signaalencryptie), waarmee de aanwezigheid kan worden gedetecteerd van elke inrichting die niet noodzakelijk is voor de goede werking van het controleapparaat en die tot doel heeft de juiste werking van het controleapparaat te verhinderen door kortsluiting, onderbreking of wijziging van de elektronische signalen afkomstig van de snelheids- en afstandsopnemer. Een uit verzegelde verbindingen bestaande aansluiting wordt als naadloos in de zin van deze verordening beschouwd.
Bovengenoemde elektronische beveiliging mag worden vervangen door een elektronische voorziening die ervoor zorgt dat het controleapparaat alle bewegingen van het voertuig, onafhankelijk van het signaal van de snelheids- en afstandsopnemer kan vastleggen.
Voor de toepassing van dit punt zijn voertuigen van de categorieën M1- en N1-voertuigen in de zin van bijlage II, deel A, bij Richtlijn 2007/46/EG van het Europees Parlement en de Raad ( 12 ). Voor dergelijke voertuigen die overeenkomstig deze verordening zijn uitgerust met tachografen en niet zijn ontworpen op de installatie van een gepantserde kabel tussen de afstands- en snelheidssensoren en het controleapparaat, wordt een adapter zo dicht mogelijk bij de afstands- en snelheidssensoren gemonteerd.
De gepantserde kabel wordt gemonteerd tussen de adapter en het controleapparaat.
VI. IJKINGEN EN CONTROLES
De lidstaten wijzen de autoriteiten aan die de ijkingen en controles moeten verrichten.
1. Waarmerking van nieuwe of gerepareerde apparaten
De goede werking en de nauwkeurigheid van de aanwijzingen en registraties, binnen de in deel III, onder f), punt 1, vastgestelde toleranties, moeten voor elk nieuw of gerepareerd apparaat afzonderlijk worden gewaarmerkt met de in deel V, punt 4, eerste paragraaf, onder f), voorgeschreven verzegeling.
De lidstaten kunnen daartoe de eerste ijk invoeren, die de controle en de vaststelling van de overeenstemming van een nieuw of vernieuwd apparaat met het goedgekeurde model en/of met de eisen van deze verordening omvat, of het waarmerken delegeren aan de fabrikanten of hun gemachtigden.
2. Installatie
Bij de installatie in een voertuig moeten het apparaat en de installatie in haar geheel voldoen aan de voorschriften betreffende de maximaal toelaatbare fouten vastgesteld in deel III, onder f), punt 2.
De desbetreffende controleproeven worden door de erkende installateur of werkplaats op hun eigen verantwoordelijkheid uitgevoerd.
3. Periodieke controles
a) Periodieke controles van de in de voertuigen geïnstalleerde apparaten dienen minstens om de twee jaar te geschieden en kunnen onder andere worden uitgevoerd in het kader van de technische inspecties van auto’s.
Deze inspectie omvatten de volgende controles:
—
de goede werking van het apparaat,
—
de aanwezigheid van het goedkeuringsteken op het apparaat,
```

### eu-tachograph-regulation-165-2014 p-bc3c3ecdbbd73986fa61c972 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
Artikel 21
Praktijktests
1.
De lidstaten kunnen praktijktesten toestaan met betrekking tot tachografen waarvoor nog geen typegoedkeuring is verleend. De lidstaten moeten de door hen toegestane praktijktesten wederzijds erkennen.
2.
Bestuurders en vervoersondernemingen die aan een praktijktest deelnemen, moeten aan de eisen van Verordening (EG) nr. 561/2006 voldoen. Om aan te tonen dat zij aan deze eisen voldoen, volgen de bestuurders de in artikel 35, lid 2, van deze verordening bepaalde procedure.
3.
De Commissie kan door middel van uitvoeringshandelingen bepalen welke procedures bij het uitvoeren van die praktijktesten moeten worden gevolgd en welke formulieren voor het toezicht op deze testen moeten worden gebruikt. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK IV
INSTALLATIE EN CONTROLE
```

### eu-tachograph-regulation-165-2014 p-e96bd0cece09bd59ea0d9a0e (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b)

```text
Artikel 22
Installatie en herstelling
1.
De tachograaf mag uitsluitend worden geïnstalleerd of hersteld door een installateur, werkplaats of voertuigfabrikant die overeenkomstig artikel 24 daartoe door de bevoegde autoriteiten van de lidstaten is erkend.
2.
Erkende installateurs, werkplaatsen of voertuigfabrikanten verzegelen de tachograaf in overeenstemming met de specificaties van het typegoedkeuringscertificaat, bedoeld in artikel 15, na te hebben gecontroleerd of deze correct werkt en, in het bijzonder, op een zodanige wijze dat de geregistreerde gegevens niet door manipulatie kunnen worden vervalst of gewijzigd.
3.
De erkende installateur, werkplaats of voertuigfabrikant brengt een speciaal merkteken aan op de verzegeling en voert, in het geval van digitale tachografen, de elektronische beveiligingsgegevens in waarmee echtheidscontrole kan worden verricht. De bevoegde autoriteiten van elke lidstaat zenden de Commissie een register van gebruikte merken en van elektronische veiligheidsgegevens alsmede de noodzakelijke elementen met betrekking tot de gebruikte elektronische veiligheidsgegevens. De Commissie geeft de lidstaten op verzoek toegang tot die informatie.
4.
Het bewijs dat de tachograaf in overeenstemming met de voorschriften van deze verordening is geïnstalleerd, wordt geleverd door een installatieplaatje op een zichtbare en gemakkelijk toegankelijke wijze aan te brengen.
5.
Tachograafonderdelen worden verzegeld zoals aangegeven in het typegoedkeuringscertificaat. Aansluitingen aan de tachograaf waarmee kan worden geknoeid, zoals de aansluiting van de bewegingssensor op de versnellingsbak en, waar van toepassing, het installatieplaatje, worden verzegeld.
Een verzegeling wordt alleen verwijderd of verbroken:
—
door installateurs of werkplaatsen die door de bevoegde instanties, overeenkomstig artikel 24, zijn erkend voor herstelling, onderhoud of ijking van de tachograaf of door controleambtenaren die goed zijn opgeleid en, indien nodig, gemachtigd voor controledoeleinden;
—
voor herstel of wijziging van het voertuig waardoor de verzegeling wordt aangetast. In dergelijke gevallen wordt in het voertuig een verklaring bewaard met vermelding van de datum en het tijdstip waarop de verzegeling is verbroken en van de redenen voor de verwijdering van de verzegeling. De Commissie ontwikkelt via uitvoeringshandelingen een standaardformulier voor een dergelijke verklaring.
▼M1
De verwijderde of verbroken verzegelingen worden door een erkende installateur of werkplaats zonder onnodige vertraging en binnen zeven dagen vanaf de verwijdering of verbreking ervan, vervangen. Wanneer de zegels voor controledoeleinden zijn verwijderd of verbroken, kunnen zij zonder onnodige vertraging worden vervangen door een controlerend ambtenaar die is uitgerust met verzegelingsapparatuur en een uniek speciaal merkteken.
Wanneer een controlerend ambtenaar een verzegeling verwijdert, wordt de controlekaart in de tachograaf ingebracht vanaf de verwijdering van de verzegeling tot de voltooiing van de inspectie, ook wanneer een nieuwe verzegeling wordt aangebracht. De controlerend ambtenaar verschaft een schriftelijke verklaring die minstens de volgende informatie bevat:
```

### eu-tachograph-regulation-165-2014 p-0d1c0a0b76202e357906dffe (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
—
het voertuigidentificatienummer;
—
de naam van de ambtenaar;
—
de controleautoriteit en de lidstaat;
—
het nummer van de controlekaart;
—
het nummer van de verwijderde verzegeling;
—
de datum en het tijdstip waarop de verzegeling is verwijderd;
—
het nummer van de nieuwe verzegeling, indien de controlerend ambtenaar een nieuwe verzegeling heeft aangebracht.
Voordat de verzegelingen worden vervangen, wordt de tachograaf door een erkende werkplaats gecontroleerd en geijkt, behalve wanneer een verzegeling voor controledoeleinden is verwijderd of verbroken en door een controlerend ambtenaar is vervangen.
▼B
```

### eu-tachograph-regulation-165-2014 p-ee7f2c6c4a41ff368f9c2f45 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Artikel 23
Inspectie van tachografen
1.
Tachografen worden regelmatig door een erkende werkplaats geïnspecteerd. Ten minste om de twee jaar wordt een routine-inspectie uitgevoerd.
2.
De inspecties als bedoeld in lid 1 omvatten minstens het volgende:
—
of de tachograaf correct is geïnstalleerd en geschikt is voor het voertuig;
—
of de tachograaf correct werkt;
—
of de tachograaf het typegoedkeuringsmerk draagt;
—
of er een installatieplaatje aanwezig is;
—
of alle verzegelingen intact en effectief zijn;
—
of er manipulatieapparaten aan de tachograaf zijn bevestigd en of er sporen zijn van het gebruik van dergelijke apparaten;
—
de bandenmaat en de effectieve omtrek van de banden.
```

### eu-tachograph-regulation-165-2014 p-25f7eafceac9b6d7f8e22de2 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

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

### eu-tachograph-regulation-165-2014 p-6eb37227a242840f9c76421a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000b, lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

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

### eu-tachograph-regulation-165-2014 p-3fea6d344a7b6b25847aa1f6 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
—
de aanwezigheid van het installatieplaatje,
—
de ongeschonden staat van de zegels van het apparaat en van de andere installatieonderdelen,
—
de effectieve omtrek van de banden.
b) Een controle op de naleving van de voorschriften van deel III, onder f), punt 3, betreffende de maximaal toelaatbare fouten in gebruik moet ten minste eens in de zes jaar worden uitgevoerd; iedere lidstaat kan echter voor de op zijn grondgebied ingeschreven voertuigen een kortere controle termijn voorschrijven. Bij deze controle moet het installatieplaatje worden vervangen.
4. Vaststelling van afwijkingen
De vaststelling van de afwijkingen bij installatie en gebruik geschiedt onder de volgende omstandigheden, die beschouwd moeten worden als normale beproevingsvoorwaarden:
—
onbelast voertuig, in normale rij-omstandigheden,
—
bandenspanning overeenkomstig de door de fabrikant verstrekte gegevens,
—
slijtage van de banden binnen de door de geldende voorschriften toegestane grenzen,
—
voortbeweging van het voertuig: het voertuig moet zich, aangedreven door zijn eigen motor, in rechte lijn over een plat vlak bewegen met een snelheid van 50 ± 5 km/h; de controle kan ook plaatsvinden op een daartoe geschikte proefbank, op voorwaarde dat de uitslag ervan een vergelijkbare nauwkeurigheid bezit.
BIJLAGE II
GOEDKEURINGSMERK EN GOEDKEURINGSCERTIFICAAT
I. GOEDKEURINGSMERK
```

### eu-tachograph-regulation-165-2014 p-eb6124a18e25189f0849321a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
1. Het goedkeuringsmerk bestaat uit:
a)
een rechthoek waarbinnen een kleine letter „e” is aangebracht, gevolgd door een onderscheidingsnummer of een onderscheidingsletter van het land waar de goedkeuring werd afgegeven:
België
6,
Bulgarije
34,
Tsjechië
8,
Denemarken
18,
Duitsland
1,
Estland
29,
Ierland
24,
Griekenland
23,
Spanje
```

### tachograph-royal-decree-2016 p-0bf7275bd85a717ca26b12ab (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 26. De hiertoe gemachtigde ambtenaren van de Federale Overheidsdienst Mobiliteit en Vervoer kunnen te allen tijde en overal de erkende werkplaatsen controleren.
De Minister kan, onder de voorwaarden vastgesteld in bijlage III, bevoegde instellingen erkennen om de in het eerste lid bedoelde controles uit te voeren. Deze instellingen zijn niet betrokken bij de fabricatie, de invoer of het in de handel brengen van tachografen.
Onderafdeling 5. - Inspectie van de tachograafplichtige voertuigen
```

### tachograph-royal-decree-2016 p-a1c2915dedc51478770a7482 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 27. De voertuigen, onderworpen aan het in artikel 2 van Verordening 561/2006 bedoelde toepassingsgebied, ondergaan minstens om de twee jaar een inspectie van de tachograaf en van zijn installatie in haar geheel, overeenkomstig artikel 23 van Verordening 165/2014. Deze inspectie gebeurt met inbegrip van een ijking. Bij deze inspectie moet de installateur het installatieplaatje vernieuwen.
De in het eerste lid bedoelde inspectie vindt eveneens plaats :
- bij het in verkeer brengen of bij het opnieuw in verkeer brengen van het voertuig;
- na elke herstelling, na elke wijziging van de karakteristieke coëfficiënt van het voertuig of van de effectieve bandenomtrek of wanneer het UTC uurwerk een afwijking vertoont van meer dan twintig minuten;
- telkens wanneer een in artikel 47, § 1, bedoelde controleambtenaar het eist. Wanneer de tachograaf conform bevonden wordt met de bepalingen van de Verordening 165/2014, zijn de inspectiekosten ten laste van de Staat.
```

### tachograph-royal-decree-2016 p-8214c45d4c3c50dd5cddc3aa (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 28.[1 § 1. Op het installatieplaatje van de digitale en analoge tachografen staan de volgende vermeldingen :
- naam, adres en erkenningsnummer van de installateur;
- de bandenmaat van de aangedreven wielen;
- de gemiddelde effectieve bandenomtrek van de aangedreven wielen in de vorm van "l = ... mm";
- de kenmerkende coëfficiënt van het voertuig in de vorm van "w = ... omw/km" of "w = ... imp/km";
- de constante van de tachograaf, in de vorm van "k = ... omw/km" of "k = ... imp/km";
- het chassisnummer van het voertuig;
- het serienummer van de tachograaf;
- de datum waarop de kenmerkende coëfficiënt van het voertuig en van de effectieve bandenomtrek van de aangedreven wielen opgemeten is.
Het model van het installatieplaatje wordt bepaald door de administratie.
§ 2. Op het installatieplaatje van de slimme tachograaf staan minstens de volgende vermeldingen :
- naam, adres of handelsnaam van de erkende installateur of werkplaats;
- kenmerkende coëfficiënt van het voertuig in de vorm "w = ... imp/km";
- constante van het controleapparaat in de vorm "k = ... imp/km";
- effectieve omtrek van de wielbanden, in de vorm "l = ... mm";
- bandenmaat;
- de datum waarop de kenmerkende coëfficiënt van het voertuig is vastgesteld en waarop de effectieve omtrek van de wielbanden is gemeten;
- VIN van het voertuig;
- de aanwezigheid (of afwezigheid) van een externe GNSS-module;
- het serienummer van de externe GNSS-module;
```

### eu-tachograph-regulation-165-2014 p-4b98d25b4a6a092ebf6d8ce8 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
3.
De werkplaats stelt een inspectierapport op ingeval onregelmatigheden in de werking van de tachograaf moesten worden verholpen, onafhankelijk of dit plaatsvond als gevolg van een periodieke inspectie of van een inspectie op specifiek verzoek van de bevoegde nationale autoriteit. Zij houden een lijst van alle inspectierapporten bij.
4.
Inspectierapporten worden minstens twee jaar nadat ze zijn opgesteld, bewaard. De lidstaten besluiten of tijdens die periode inspectierapporten moeten worden bewaard of aan de bevoegde autoriteit worden gestuurd. In het eerste geval worden de rapporten van de gedurende de bewaartermijn uitgevoerde inspecties en ijkingen op verzoek ter inzage gegeven aan de bevoegde instantie.
```

### tachograph-royal-decree-2016 p-64735617c1edbc874a04bc0b (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 51. Opgeheven worden :
- het koninklijk besluit van 14 juli 2005 houdende uitvoering van de verordening (EEG) nr. 3821/85 van 20 december 1985 betreffende het controleapparaat in het wegvervoer, met uitzondering van artikel 14, § 3;
- het koninklijk besluit van 9 april 2007 houdende uitvoering van verordening (EG) nr. 561/2006 van het Europees Parlement en de Raad van 15 maart 2006 tot harmonisatie van bepaalde voorschriften van sociale aard voor het wegvervoer, tot wijziging van verordeningen (EEG) nr. 3821/85 en (EG) nr. 2135/98 van de Raad en tot intrekking van verordening (EEG) nr. 3820/85 van de Raad en houdende gedeeltelijke omzetting van de Richtlijn 2002/15/EG van het Europees Parlement en de Raad van 11 maart 2002 betreffende de organisatie van de arbeidstijd van personen die mobiele werkzaamheden in het wegvervoer uitoefenen.
Verwijzingen naar de ingetrokken koninklijke besluiten gelden als verwijzingen naar dit besluit.
```

### tachograph-royal-decree-2016 p-ba357a391e519886a851a695 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 52. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### tachograph-royal-decree-2016 p-bbac625ca0ac1e0cdd6c0a5d (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Art. 53. De minister bevoegd voor het Vervoer over de weg, de minister bevoegd voor Economie, de minister bevoegd voor Binnenlandse Zaken, de minister bevoegd voor Justitie, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Financiën en de minister bevoegd voor de Bestrijding van sociale fraude, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - VOORWAARDEN OM DE ERKENNING ALS INSTALLATEUR OF HERSTELLER VAN TACHOGRAFEN TE BEKOMEN
A. SPECIFIEKE BEPALINGEN BETREFFENDE DE ERKENNING ALS INSTALLATEUR VAN ANALOGE TACHOGRAFEN
De erkenning in de hoedanigheid van installateur is onderworpen aan het bezit, op het tijdstip van de indiening van het verzoek, van de volgende uitrusting:
I. Ten aanzien van de controle van de tachografen vóór de opstelling in de voertuigen :
a)een snelheidssimulator die het gehele meetbereik van de op te stellen tachografen kan doorlopen. De meetresultaten in omwentelingen per km moeten op één omwenteling na en de snelheden in 0,1 km/h afleesbaar zijn;
b) een geschikte gelijkspanningsbron;
c) een afleesinrichting voor de registratiebladen (schijven) met een ingebouwd vergrootglas;
d) een voorraad geschikte registratiebladen voor de te installeren tachografen.
[1 Het in de punten a) en b) genoemd materiaal is niet vereist wanneer de installateur geen mechanische tachografen behandelt.]1
Deze uitrusting bevindt zich in een lokaal dat bestemd is voor de bedoelde werkzaamheden, metingen en controles.
II. Ten aanzien van de opstelling in de voertuigen :
a) een meetbaan van min. 20 m nuttige lengte op een horizontale en vlakke grond, steeds beschikbaar binnen het bedrijf voor de bepaling van de coëfficiënt " w " met een nauwkeurigheid van 0,25 %. In geval van overmacht behoorlijk vastgesteld is een meetbaan in de onmiddellijke nabijheid van het bedrijf toegestaan.
De begin- en eindmerken worden op een zichtbare, onuitwisbare en onverplaatsbare wijze aangebracht;
b) een richtspriet;
c) een stalen lint, dubbele decameter waarvoor een kalibreringsattest werd afgeleverd of die in de nauwkeurigheidsklasse II, werd geijkt, schaaldeel 0,5 cm of minder;
d) een manometer voor het nazicht van de bandendruk en een oppompsysteem waarmede de door de fabrikanten van banden en voertuigen voorgeschreven druk kan bereikt worden. Deze manometer, met geschikt meetbereik, mag geen schaaldeelwaarde vertonen van meer dan 0,25 bar en de miswijzing mag niet meer bedragen dan 2 % van de bovengrenswaarde van de meetschaal;
e) een drievoet met een aftekeningsas voor het aanbrengen van de merktekens op de banden, en op de grond, of een schietlood;
f) een impulsenteller met een schaaldeel van 1 impuls of minder;
```

### tachograph-royal-decree-2016 p-3b68d62c5b7367d0dc4ddbc6 (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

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
Dossiernummer : 2016101701
Naar boven
Naar boven
```

### tachograph-royal-decree-2016 p-89ae1917e284d286842f1ca1 (cited by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Titel
2016014165
17 OKTOBER 2016. - Koninklijk besluit inzake de tachograaf en de rij- en rusttijden(NOTA : Raadpleging van vroegere versies vanaf 24-10-2016 en tekstbijwerking tot 19-03-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 24 oktober 2016
Nummer: 2016014165
bladzijde: 71461
Dossiernummer: 2016-10-17/01
Inwerkingtreding : 24 oktober 2016
Deze tekst heeft de volgende teksten gewijzigd:
2007014122 2005014115 2000014182
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### tachograph-royal-decree-2016 p-b197c262e73e54f83239b17a (context by lk-52d7f63b-13ac-49e2-b1e4-8cf053a9000d)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### eu-tachograph-regulation-165-2014 p-ec7c391134630582e6f1f026 (context by lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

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

### eu-tachograph-regulation-165-2014 p-74dceaf0e2e68304a6702714 (cited by lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

```text
Artikel 36
Documenten waarvan de bestuurder in het bezit moet zijn
1.
Een bestuurder die rijdt met een voertuig dat is uitgerust met een analoge tachograaf, moet op verzoek van de voor controle bevoegde ambtenaar het volgende kunnen overleggen:
▼M1
i)
de registratiebladen van de lopende dag en van de voorgaande 56 dagen;
▼B
ii)
de bestuurderskaart, indien hij houder is van een dergelijke kaart, en
▼M1
iii)
alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen.
▼B
2.
De bestuurder die rijdt met een voertuig dat is uitgerust met een digitale tachograaf, legt op verzoek van de erkende controleambtenaar het volgende over:
i)
de bestuurderskaart;
▼M1
ii)
```

### eu-tachograph-regulation-165-2014 p-b8f412735317ded89dea9fb2 (context by lk-71d05cb8-fba3-4e96-a614-935b2f7c8e01)

```text
alle handmatig opgetekende gegevens en alle afdrukken van de lopende dag en van de voorgaande 56 dagen;
▼B
iii)
de registratiebladen voor de in punt ii) genoemde periode waarin hij heeft gereden met een voertuig dat is uitgerust met een analoge tachograaf.
3.
Een erkende controleambtenaar kan de naleving van Verordening (EG) nr. 561/2006 controleren door onderzoek van de registratiebladen, de getoonde, afgedrukte of gedownloade gegevens die door de tachograaf of de bestuurderskaart zijn geregistreerd of, bij gebreke daarvan, door onderzoek van elk ander document waarmee kan worden aangetoond dat bepalingen zoals artikel 29, lid 2, en artikel 37, lid 2, van die verordening niet in acht zijn genomen.
```

### tachograph-royal-decree-2016 p-a47c1ac003ea0cf438b398c5 (context by lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64)

```text
Art. 34. § 1. De in het geheugen van de voertuigunit opgeslagen gegevens worden door het bedrijf overgebracht naar een beveiligd extern opslagmedium ten minste om de twee maanden te rekenen vanaf de laatste overbrenging.
§ 2. Indien het voertuig uit het verkeer wordt genomen of ter beschikking wordt gesteld van een ander bedrijf in welke vorm dan ook, worden de in het geheugen van de voertuigunit opgeslagen gegevens overgebracht voor de lopende periode sinds de laatste overbrenging.
§ 3. De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht naar een beveiligd extern opslagmedium ten minste om de eenentwintig dagen, te rekenen vanaf de laatste overbrenging.
§ 4. De in het geheugen van de bestuurderskaart opgeslagen gegevens worden overgebracht voor de lopende periode sinds de laatste overbrenging, wanneer de bestuurder zijn activiteiten binnen het bedrijf stopzet of vóór de kaart voor vervanging of vernieuwing naar de bevoegde instantie teruggestuurd wordt.
Een overbrenging van de gegevens over een bepaalde periode kan door de in artikel 47, §§ 1 en 2 bedoelde controleambtenaren geëist worden.
```

### tachograph-royal-decree-2016 p-f3b3169eb370d36b814d4c49 (cited by lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64)

```text
Art. 35. Het bedrijf bewaart de overgebrachte gegevens ten minste vijf jaar.
De overgebrachte gegevens uit het geheugen van de voertuigunit van alle voertuigen van een zelfde bedrijf en uit het geheugen van de bestuurderskaart van alle door dit bedrijf tewerkgestelde bestuurders, worden bewaard op een zelfde beveiligde plek, waartoe slechts gerechtigde personen toegang hebben.
```

### tachograph-royal-decree-2016 p-ab8017909d3288dca35a4973 (context by lk-9b1e6f4a-3c72-46d8-8ba5-01d2f7c39e64)

```text
Art. 36. Noch de overbrenging, noch de bewaring van de gegevens mag deze wijzigen of aantasten.
```

### eu-tachograph-regulation-165-2014 p-88d6af229c06efae5dd03e33 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011)

```text
Artikel 25
Werkplaatskaarten
1.
De geldigheidsduur van de werkplaatskaart is ten hoogste één jaar. In geval van verlenging ziet de bevoegde autoriteit erop toe dat de installateur, werkplaats of voertuigfabrikant voldoet aan de in artikel 24, lid 2, bepaalde criteria.
2.
De bevoegde autoriteit vernieuwt de werkplaatskaart binnen 15 werkdagen na ontvangst van een geldig verzoek daartoe en van alle noodzakelijke documentatie. In geval van beschadiging, defect, verlies of diefstal van de werkplaatskaart wordt door de bevoegde autoriteit, binnen vijf werkdagen na ontvangst van een gemotiveerd verzoek, een nieuwe kaart verstrekt. De bevoegde autoriteiten die de kaart uitreiken, houden een register bij van de verloren, gestolen of defecte kaarten.
3.
Indien een lidstaat de in artikel 24 bedoelde erkenning van een installateur, werkplaats of voertuigfabrikant intrekt, trekt hij tevens de daarna uitgegeven werkplaatskaarten in.
4.
De lidstaten nemen alle noodzakelijke maatregelen om te voorkomen dat de aan de erkende installateur, werkplaats en voertuigfabrikanten verstrekte werkplaatskaarten worden vervalst.
HOOFDSTUK V
BESTUURDERSKAART
```

### eu-tachograph-regulation-165-2014 p-93c49f6942fd4bcef9ac5fa6 (cited by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011)

```text
Artikel 26
Afgifte van de bestuurderskaart
1.
De bestuurderskaart wordt op verzoek van de bestuurder afgegeven door de bevoegde autoriteit van de lidstaat waar de bestuurder zijn gewone verblijfplaats heeft. Zij wordt binnen één maand na ontvangst van het verzoek en mits alle nodige documenten binnengekomen zijn, door de bevoegde autoriteit afgegeven.
2.
In dit artikel wordt onder „gewone verblijfplaats” verstaan, de plaats waar een natuurlijke persoon gewoonlijk, dat wil zeggen ten minste 185 dagen per kalenderjaar, verblijft omdat hij daar persoonlijk en beroepsmatig mee verbonden is, of omdat hij er niet beroepsmatig mee verbonden is, doch wel in persoonlijk opzicht kennelijk sterke banden mee heeft.
De gewone verblijfplaats van een natuurlijke persoon die beroepsmatig verbonden is met een andere plaats dan die waar hij in persoonlijk opzicht mee verbonden is en die dientengevolge afwisselend in twee of meer lidstaten verblijft, wordt geacht de plaats te zijn waarmee hij in persoonlijk opzicht verbonden is, op voorwaarde dat hij er regelmatig terugkeert. Deze laatste voorwaarde vervalt ingeval de betrokkene in een lidstaat verblijft om een opdracht van bepaalde duur te vervullen.
3.
De gewone verblijfplaats van de bestuurder wordt aangetoond met passende middelen, met name zijn identiteitskaart of een andere legitimatie. De bevoegde autoriteiten van de lidstaat waar de bestuurderskaart is afgegeven, kunnen, in geval van twijfel aangaande de juistheid van een verklaring inzake de gewone verblijfplaats, of met het oog op specifieke controles, om aanvullende inlichtingen of bewijsstukken verzoeken.
4.
De lidstaten kunnen op goede gronden en in uitzonderlijke gevallen een tijdelijke, niet-vernieuwbare bestuurderskaart afgeven voor een termijn van ten hoogste 185 dagen aan een bestuurder die niet zijn gewone verblijfplaats heeft in een lidstaat of een staat die partij is bij AETR-overeenkomst, op voorwaarde dat tussen de bestuurder en een in de lidstaat van afgifte gevestigde vervoersonderneming een arbeidsrechtelijke verhouding bestaat, en, voor zover Verordening (EG) nr. 1072/2009 van het Europees Parlement en de Raad ( 11 ) van toepassing is, over een bestuurdersattest in de zin van die verordening voorlegt.
Op basis van door de lidstaten verstrekte gegevens ziet de Commissie nauwlettend toe op de toepassing van dit lid. De Commissie doet iedere twee jaar verslag van haar bevindingen aan het Europees Parlement en de Raad en gaat met name na of de tijdelijke bestuurderskaarten negatieve effecten hebben op de arbeidsmarkt en of de tijdelijke kaarten gewoonlijk worden uitgegeven aan genoemde bestuurders bij meer dan één gelegenheid. De Commissie kan een passend wetgevingsvoorstel maken om dit lid te herzien.
5.
De bevoegde autoriteiten van de lidstaat van afgifte nemen passende maatregelen om zich ervan te vergewissen dat een aanvrager niet reeds houder is van een geldige bestuurderskaart en personaliseren de bestuurderskaart en zorgen ervoor dat de gegevens zichtbaar en nauwkeurig zijn.
6.
De bestuurderskaart is ten hoogste vijf jaar geldig.
7.
Een geldige bestuurderskaart wordt uitsluitend ingetrokken of geschorst als de bevoegde autoriteiten van een lidstaat vaststellen dat de kaart is vervalst of de bestuurder een kaart gebruikt waarvan hij niet de houder is, of dat de kaart is verkregen aan de hand van valse verklaringen en/of vervalste documenten. Indien de kaart door een andere lidstaat dan de lidstaat van afgifte wordt geschorst of ingetrokken, zendt de lidstaat die de kaart schorst of intrekt deze met opgave van redenen zo spoedig mogelijk terug naar de autoriteiten van de lidstaat van afgifte. Indien terugzending van de kaart vermoedelijk meer dan twee weken in beslag neemt, deelt de lidstaat die de kaart schorst of intrekt de lidstaat van afgifte binnen die termijn de redenen voor de schorsing of de intrekking mee.
▼M1
7 bis.
```

### eu-tachograph-regulation-165-2014 p-37ce49504010cb6081c1cbc4 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0011)

```text
De bevoegde autoriteiten van de lidstaat van afgifte kunnen een bestuurder ertoe verplichten de bestuurderskaart door een nieuwe te vervangen indien dit noodzakelijk is om aan de toepasselijke technische specificaties te voldoen.
▼B
8.
De lidstaten nemen alle nodige maatregelen om te voorkomen dat bestuurderskaarten worden vervalst.
9.
Dit artikel staat er niet aan in de weg dat een lidstaat een bestuurderskaart afgeeft aan een bestuurder die zijn gewone verblijfplaats heeft in een deel van het grondgebied van die lidstaat waar het Verdrag betreffende de Europese Unie en het Verdrag betreffende de werking van de Europese Unie niet van toepassing zijn, op voorwaarde dat desbetreffende bepalingen van deze verordening in dergelijke gevallen worden toegepast.
```

### eu-tachograph-regulation-165-2014 p-81ea1865bb480c5a06a73166 (context by lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0018)

```text
5.
De Commissie stelt door middel van uitvoeringshandelingen de gemeenschappelijke procedures en specificaties voor de in lid 2 bedoelde verbinding vast, waaronder het formaat van de uitgewisselde gegevens, de technische procedures voor elektronische raadpleging van de nationale elektronische registers, de toegangsprocedures en de beveiligingsmechanismen. De uitvoeringshandelingen worden volgens de in artikel 42, lid 3, bedoelde onderzoeksprocedure vastgesteld.
HOOFDSTUK VI
GEBRUIK VAN APPARATUUR
```

