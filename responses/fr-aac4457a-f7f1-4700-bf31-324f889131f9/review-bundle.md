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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 87711119d5b3e6f78cd2331af0c441a4a5d1b7d1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 87711119d5b3e6f78cd2331af0c441a4a5d1b7d1"
 }
]
```

## lk-496dd14b-c212-4673-bf55-097430b2bf25

- inputSha256: `feaec94543ac8e6f25ee5c61b5f3add35d21d4f6184979b2ebbed3c4b6ecb4c8`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-241683d68744746965522f25 (context), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (cited), eu-machinery-directive-2006-42/p-682550577e12b75390a5819a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496dd14b-c212-4673-bf55-097430b2bf25","kind":"obligation","title":"Directive: incorporation declaration authority undertaking","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-4d4234b5a2521172750695ef","quote":"een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;"}],"actor":{"text":"Manufacturer of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Include an undertaking to provide relevant information to national authorities on reasoned request, specifying transmission method without prejudice to intellectual property rights.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006

- inputSha256: `4570e6ccfa8ded97c78ae1c93fcb6841fbb2c5ba0bce002459ad40abc94d17a3`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-925b58c9a4f5ec55f4490f7b (context), eu-machinery-directive-2006-42/p-61f2a2abc637af9fc2439721 (cited), eu-machinery-directive-2006-42/p-5285050b25db7f94cdeaee0d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006","kind":"definition","title":"Machinery delegated act objection period","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-61f2a2abc637af9fc2439721","quote":"Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-61f2a2abc637af9fc2439721","quote":"Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd."}],"actor":{"text":"European Parliament and Council","evidenceIds":["e1","e2"]},"action":{"text":"Article 8(1) delegated act enters into force only in absence of objection within three months after notification or earlier agreement by both institutions not to object; period extends by two months on initiative of either.","evidenceIds":["e1","e2"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009

- inputSha256: `36c6c6edccda4121939af2d915a6ca453c0d33e12c274371df590e22c1864aee`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-81ea19ccfca3ef74e62f5196 (context), eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (cited), eu-machinery-directive-2006-42/p-ee33387469d7f72d6af84ebe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009","kind":"prohibition","title":"Machinery crisis authorisation CE marking restriction","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e4a803bdc0a3ba67567fef3e","quote":"In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing."}],"actor":{"text":"Manufacturer using Article 21 quinquies(1) authorisation","evidenceIds":["e1"]},"action":{"text":"Do not affix CE marking to machinery authorised under paragraph 1; Article 6 does not apply to that machinery.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b186acee-3c83-4a14-9cee-704d07be2b28

- inputSha256: `dbcba515fa6412e13210ef285f68a93fb2fcbbc4469d83a2ca1a348f0aa358ce`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-165a0960e5787b5dfc9dbb52 (context), eu-machinery-directive-2006-42/p-d072b41dd7eb81ac3a8e47cf (cited), eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b186acee-3c83-4a14-9cee-704d07be2b28","kind":"obligation","title":"Directive: testing partly completed machinery for safe assembly","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-d072b41dd7eb81ac3a8e47cf","quote":"De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen."}],"actor":{"text":"Manufacturer of partly completed machinery","evidenceIds":["e1"]},"action":{"text":"Perform necessary research and tests on components, accessories or the partly completed machine to determine whether design and construction allow safe assembly and use, and include reports and results in technical documentation.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a

- inputSha256: `18c1d29339f1c011ec3227afb4f67ddaab155b6abd8e2f65e445e0b50e3a4336`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-e4a803bdc0a3ba67567fef3e (context), eu-machinery-directive-2006-42/p-ee33387469d7f72d6af84ebe (cited), eu-machinery-directive-2006-42/p-c0f1c0b18d7e0fccc0a93353 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a","kind":"exception","title":"Machinery crisis alternative standards presumption of conformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ee33387469d7f72d6af84ebe","quote":"Onverminderd artikel 7 worden machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-ee33387469d7f72d6af84ebe","quote":"Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien."}],"actor":{"text":"Manufacturer of machinery covered by Article 21 sexies implementing act","evidenceIds":["e1","e2"]},"action":{"text":"Machinery complying with designated alternative standards or common specifications or parts thereof is presumed compliant with covered Annex I requirements; manufacturers cannot rely on that presumption from day after emergency phase expires or is deactivated.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Separate paragraph 6 preservation for machinery already placed on market or put into service.","evidenceIds":["e1","e2"]}],"limitations":["Verify Belgian implementation, transition to Regulation 2023/1230 and actual activation of crisis procedures under Regulation 2024/2747.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c6c171d3-4f4a-4748-bb6d-32369566c409

- inputSha256: `b3e3ee88786d1c0704c5d1e0bd51fc0d5eaac1ac1a48931c537fbb6636cd6416`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-ab43fd43555fe8f7b0e3a9bf (context), eu-machinery-directive-2006-42/p-6e01967bb1a7c01ea9cb11ff (cited), eu-machinery-directive-2006-42/p-02d6bc769327c8c4a8ac2767 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6c171d3-4f4a-4748-bb6d-32369566c409","kind":"deadline","title":"Directive: EC type-examination document retention","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-6e01967bb1a7c01ea9cb11ff","quote":"De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten."}],"actor":{"text":"Manufacturer and notified body","evidenceIds":["e1"]},"action":{"text":"Manufacturer and notified body retain copy of EC type-examination certificate, technical file and related documents for fifteen years from certificate issuance.","evidenceIds":["e1"]},"conditions":[{"text":"EC type-examination certificate issued.","evidenceIds":["e1"]}],"timing":[{"text":"15 years from issuance.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007

- inputSha256: `dc9fa15056ada9c3867c8c4c9acf4e0251409e2d69866c7364e0e7ec0de52147`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-375855448035a9765232865d (context), eu-machinery-directive-2006-42/p-7fe620f9391f7db728309a22 (cited), eu-machinery-directive-2006-42/p-64850fc8a99dccfefedcfcde (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007","kind":"obligation","title":"Machinery directive confidentiality","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen."},{"id":"e3","sourceId":"eu-machinery-directive-2006-42","passageId":"p-7fe620f9391f7db728309a22","quote":"Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet."}],"actor":{"text":"Member State and persons involved in applying directive","evidenceIds":["e1","e2","e3"]},"action":{"text":"Protect confidential information obtained during duties, including industrial, professional and business secrets, except disclosure necessary to protect health and safety; preserve required information exchanges and warnings.","evidenceIds":["e1","e2","e3"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e34af287-c91e-49db-8572-e6e8d1b72bc8

- inputSha256: `fb4964cca802d83c4a3f12da7d70ed20af216facc91323f3f1c4bdd0d89d1436`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-59600590ae86543e3ea22cbb (cited), eu-machinery-directive-2006-42/p-a27051d422b400d1e9eb18f8 (cited), eu-machinery-directive-2006-42/p-bffae9e99e94336ffb6b10ff (context), eu-machinery-directive-2006-42/p-e3a40ed350dc690956c1f770 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e34af287-c91e-49db-8572-e6e8d1b72bc8","kind":"obligation","title":"Directive: return hazardous controls to neutral","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-a27051d422b400d1e9eb18f8","quote":"Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico's kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat."},{"id":"e2","sourceId":"eu-machinery-directive-2006-42","passageId":"p-59600590ae86543e3ea22cbb","quote":"Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen"}],"actor":{"text":"Manufacturer or authorised representative within the scope of the cited machinery directive provision","evidenceIds":["e1"]},"action":{"text":"Ensure controls that can create risks, particularly dangerous movements, return to neutral upon release, except controls with fixed positions.","evidenceIds":["e1"]},"conditions":[{"text":"Operation of control can create risks.","evidenceIds":["e1"]},{"text":"The provision is in Annex I part 3, which applies to machinery presenting hazards due to mobility.","evidenceIds":["e2"]}],"exceptions":[{"text":"Controls with fixed positions excluded.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Directive 2006/42/EC must be read with applicable national transposition and transition to Regulation (EU) 2023/1230. Manufacturer design and documentation duties are not automatically site employer duties. No executable rule."]}
```

## lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b

- inputSha256: `10f4acc64b888a6cee04355727a16408d0c9ee6768190ff88907a77d02381b16`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-70d911b07c1b2c4e88260444 (context), eu-machinery-directive-2006-42/p-241683d68744746965522f25 (cited), eu-machinery-directive-2006-42/p-4d4234b5a2521172750695ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b","kind":"obligation","title":"Directive: EC declaration identifies technical file compiler","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-241683d68744746965522f25","quote":"naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;"}],"actor":{"text":"Manufacturer preparing EC declaration of conformity","evidenceIds":["e1"]},"action":{"text":"Include name and address of person authorised to compile technical file; that person must be established in the Community.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006

- inputSha256: `511b08cd9667cbd9244747f8766613d0d4f7aeacc2190561fb695dd8869f955c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-c916cc9bf09ef413d5277737 (context), eu-machinery-directive-2006-42/p-b74e077bb31d691715595e41 (cited), eu-machinery-directive-2006-42/p-9ae7cf83d1d3ed6af6cb6683 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006","kind":"obligation","title":"Machinery notified body certificate restriction on nonconformity","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-b74e077bb31d691715595e41","quote":"Indien een aangemelde instantie constateert dat de fabrikant niet of niet langer aan de toepasselijke eisen van deze richtlijn voldoet of dat geen verklaring van EG-typeonderzoek of geen goedkeuring van het kwaliteitsborgingssysteem verleend had mogen worden, schort zij de verleende verklaring of goedkeuring op, dan wel trekt zij deze in of verbindt zij daar beperkingen aan, met inachtneming van het evenredigheidsbeginsel en met uitvoerige opgaaf van redenen, tenzij de naleving van deze eisen gewaarborgd is door de toepassing van passende corrigerende maatregelen door de fabrikant."}],"actor":{"text":"Notified body","evidenceIds":["e1"]},"action":{"text":"Suspend, withdraw or restrict certificate or approval with proportionate and detailed reasons where manufacturer fails applicable requirements or approval should not have been granted, unless appropriate manufacturer corrective measures ensure compliance.","evidenceIds":["e1"]},"limitations":["Verify Belgian implementation and transition to Regulation 2023/1230. Product-design duties are not automatically employer inspection duties.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801

- inputSha256: `807ceefcdc3167e25842dafae45b4582d6dc9ddd7c122dc64176858d8f38a16c`
- dependencyDigests: `{}`
- passages: eu-machinery-directive-2006-42/p-8d72dc514ad8421b5ebc8f12 (context), eu-machinery-directive-2006-42/p-755e353b8734af93a09a6378 (cited), eu-machinery-directive-2006-42/p-cbc1b5ad6526b973ee4cc019 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801","kind":"obligation","title":"Directive: safe assembly instructions for partly completed machinery","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-755e353b8734af93a09a6378","quote":"De montagehandleiding voor een niet voltooide machine moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om een correcte assemblage met de uiteindelijke machine mogelijk te maken zonder dat de veiligheid en gezondheid in gevaar worden gebracht."}],"actor":{"text":"Manufacturer of partly completed machinery.","evidenceIds":["e1"]},"action":{"text":"Include the conditions for correct assembly into the final machine without compromising health and safety.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-machinery-directive-2006-42 p-241683d68744746965522f25 (cited by lk-496dd14b-c212-4673-bf55-097430b2bf25, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
Deze verklaring betreft uitsluitend de machine in de toestand waarin zij in de handel is gebracht, met uitsluiting van de later door de eindgebruiker toegevoegde componenten en/of verrichte bewerkingen.
De EG-verklaring van overeenstemming moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is het technisch dossier samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de machine, waaronder de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin waarbij uitdrukkelijk wordt verklaard dat de machine voldoet aan alle toepasselijke bepalingen van deze richtlijn en in voorkomend geval een soortgelijke zin om te verklaren dat de machine in overeenstemming is met andere richtlijnen van de Gemeenschap en/of toepasselijke bepalingen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het EG-type-onderzoek als bedoeld in bijlage IX heeft uitgevoerd en het nummer van de verklaring van EG-type-onderzoek;
6.
in voorkomend geval naam, adres en identificatienummer van de aangemelde instantie die het in bijlage X bedoelde systeem van volledige kwaliteitsborging heeft goedgekeurd;
7.
in voorkomend geval een verwijzing naar de gehanteerde geharmoniseerde normen als bedoeld in artikel 7, lid 2;
8.
in voorkomend geval de verwijzing naar andere gehanteerde technische normen en specificaties;
9.
plaats en datum van opstelling van de verklaring;
```

### eu-machinery-directive-2006-42 p-4d4234b5a2521172750695ef (cited by lk-496dd14b-c212-4673-bf55-097430b2bf25, lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
10.
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
B. INBOUWVERKLARING BETREFFENDE NIET VOLTOOIDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters
De inbouwverklaring moet de volgende gegevens bevatten:
1.
firmanaam en volledig adres van de fabrikant van de niet voltooide machine en, in voorkomend geval, diens gemachtigde;
2.
naam en adres van degene die gemachtigd is de relevante technische documenten samen te stellen; deze persoon moet in de Gemeenschap gevestigd zijn;
3.
beschrijving en identificatie van de niet voltooide machine, waaronder: de generieke benaming, de functie, het model, het type, het serienummer en de handelsbenaming;
4.
een zin om te verklaren welke essentiële eisen van deze richtlijn toegepast en vervuld zijn, waarin wordt vermeld dat de relevante technische documenten overeenkomstig bijlage VII, onder B, zijn opgesteld, alsmede in voorkomend geval een verklaring van overeenstemming van de niet voltooide machine met andere toepasselijke Europese richtlijnen. Verwezen moet worden naar de in het Publicatieblad van de Europese Unie bekendgemaakte teksten;
5.
een verbintenis om op met redenen omkleed verzoek van de nationale autoriteiten de relevante informatie over deze niet voltooide machine door te geven. Deze verbintenis bevat ook een vermelding van de wijze van doorgifte en laat de intellectuele-eigendomsrechten van de fabrikant van de niet voltooide machine onverlet;
6.
in voorkomend geval een verklaring dat de niet voltooide machine niet in bedrijf mag worden genomen voordat voor de afgewerkte machine waarin zij zal worden ingebouwd, een verklaring van overeenstemming met de bepalingen van deze richtlijn voorhanden is;
7.
plaats en datum van opstelling van de verklaring;
8.
```

### eu-machinery-directive-2006-42 p-682550577e12b75390a5819a (context by lk-496dd14b-c212-4673-bf55-097430b2bf25)

```text
identiteit en handtekening van degene die gemachtigd is om namens de fabrikant of diens gemachtigde de verklaring op te stellen.
2. BEWARING
De fabrikant van de machine of diens gemachtigde bewaart de originele EG-verklaring van overeenstemming tot ten minste tien jaar na de laatste fabricagedatum van de machine.
De fabrikant van de niet voltooide machine of diens gemachtigde bewaart de originele EG-inbouwverklaring tot ten minste tien jaar na de laatste fabricagedatum van de niet voltooide machine.
BIJLAGE III
CE-markering
De CE-markering van overeenstemming bestaat uit de letters „CE” in de volgende grafische vorm:
Bij vergroting of verkleining van de CE-markering moeten de verhoudingen van de bovenstaande afbeelding behouden blijven.
De onderdelen van de CE-markering moeten ongeveer dezelfde hoogte hebben, namelijk minimaal 5 mm. Bij machines van geringe grootte mag van deze minimumafmeting worden afgeweken.
De CE-markering moet worden aangebracht in de onmiddellijke nabijheid van de naam van de fabrikant of diens gemachtigde, met gebruikmaking van dezelfde techniek.
Wanneer de volledige kwaliteitsborgingsprocedure als bedoeld in artikel 12, lid 3, onder c), en lid 4, onder b), is toegepast, wordt de CE-markering gevolgd door het identificatienummer van de aangemelde instantie.
BIJLAGE IV
Categorieën machines waarvoor een van de in artikel 12, leden 3 en 4, bedoelde procedures moet worden gevolgd
1. Cirkelzagen (eenbladig en meerbladig), voor de bewerking van hout en materialen met gelijkaardige fysieke eigenschappen of voor de bewerking van vlees en materiaal met gelijkaardige fysieke eigenschappen:
1.1.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een vast tafelblad of vaste werkstukdrager en met manuele toevoer van het werkstuk of met verwijderbare meenemer;
1.2.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden), voorzien van een tafelzaagbok of een heen en weer gaande slede die met de hand wordt verplaatst;
1.3.
zaagmachines waarvan het zaagblad (de zaagbladen) zich tijdens het zagen in een vaste stand bevindt (bevinden) en die bij de constructie zijn uitgerust met een geïntegreerde voedingsinrichting voor de te zagen werkstukken, waarbij het materiaal met de hand wordt toegevoerd en/of afgevoerd;
```

### eu-machinery-directive-2006-42 p-925b58c9a4f5ec55f4490f7b (context by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21
Verspreiding van informatie
De Commissie treft de nodige maatregelen om de nuttige gegevens die op de uitvoering van deze richtlijn betrekking hebben, beschikbaar te stellen.
▼M5
```

### eu-machinery-directive-2006-42 p-61f2a2abc637af9fc2439721 (cited by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21 bis
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
2.
De in artikel 8, lid 1, bedoelde bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend voor een termijn van vijf jaar met ingang van 26 juli 2019. De Commissie stelt uiterlijk negen maanden voor het einde van de termijn van vijf jaar een verslag op over de bevoegdheidsdelegatie. De bevoegdheidsdelegatie wordt stilzwijgend met termijnen van dezelfde duur verlengd, tenzij het Europees Parlement of de Raad zich uiterlijk drie maanden voor het einde van elke termijn tegen deze verlenging verzet.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 1, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven ( 6 ).
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
6.
Een overeenkomstig artikel 8, lid 1, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van drie maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Deze termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼M6
```

### eu-machinery-directive-2006-42 p-5285050b25db7f94cdeaee0d (context by lk-7b9d1e4c-e8d2-4c71-9a3b-f1e7a9c20006)

```text
Artikel 21 ter
Toepassing van noodprocedures
1.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn wanneer de Commissie op grond van artikel 28 van Verordening (EU) 2024/2747 een uitvoeringshandeling met betrekking tot onder deze richtlijn vallende machines heeft vastgesteld.
2.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn op machines die op grond van artikel 18, lid 4, van Verordening (EU) 2024/2747 als crisisrelevante goederen zijn aangemerkt.
3.
De lidstaten zorgen ervoor dat de maatregelen ter omzetting van de artikelen 21 quater tot en met 21 septies van deze richtlijn alleen van toepassing zijn tijdens de noodfase voor de interne markt die overeenkomstig artikel 18 van Verordening (EU) 2024/2747 is geactiveerd.
```

### eu-machinery-directive-2006-42 p-81ea19ccfca3ef74e62f5196 (context by lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009)

```text
Artikel 21 quinquies
Afwijking van de conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen
1.
In afwijking van artikel 12 kan een lidstaat op grond van een naar behoren gemotiveerd verzoek van een marktdeelnemer toestemming verlenen voor het in de handel brengen of het in bedrijf stellen op het grondgebied van die lidstaat van specifieke machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling en waarvoor de in artikel 12 bedoelde conformiteitsbeoordelingsprocedures die de betrokkenheid van een aangemelde instantie vereisen, niet zijn uitgevoerd, maar waarvoor is aangetoond dat aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van deze richtlijn is voldaan in overeenstemming met de in die vergunning bedoelde procedures.
2.
De lidstaat stelt de Commissie en de andere lidstaten onmiddellijk in kennis van een eventuele vergunning die is afgegeven overeenkomstig lid 1 van dit artikel. Mits de eisen in de vergunning garanderen dat wordt voldaan aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I, stelt de Commissie onverwijld een uitvoeringshandeling vast waarbij de geldigheid van de door een lidstaat overeenkomstig lid 1 van dit artikel verleende vergunning tot het grondgebied van de hele Unie wordt uitgebreid, en bepaalt zij de voorwaarden waaronder de specifieke machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Bij het opstellen van de ontwerpuitvoeringshandeling kan de Commissie nationale markttoezichtautoriteiten verzoeken relevante informatie of opmerkingen te verstrekken over de technische beoordeling die als basis heeft gediend voor de in lid 1 van dit artikel bedoelde vergunning. Die uitvoeringshandeling wordt vastgesteld volgens de in artikel 22, lid 3, bedoelde onderzoeksprocedure.
Op de machines waarop de in de eerste alinea bedoelde uitbreiding van de geldigheid van toepassing is, wordt vermeld dat ze als „crisisrelevante goederen” in de handel worden gebracht of in bedrijf worden gesteld. In de in de eerste alinea bedoelde uitvoeringshandeling worden de inhoud en de presentatie van die informatie gespecificeerd. Die informatie en eventuele etikettering zijn duidelijk, verstaanbaar en begrijpelijk en worden, indien relevant, verwoord in een door de betrokken lidstaat bepaalde taal die de consumenten en andere eindgebruikers gemakkelijk kunnen begrijpen.
3.
Om naar behoren gemotiveerde dwingende redenen van urgentie die verband houden met de noodzaak om de gezondheid en veiligheid van personen te beschermen, stelt de Commissie volgens de in artikel 22, lid 4, bedoelde procedure onmiddellijk toepasselijke uitvoeringshandelingen vast.
4.
Zolang een in lid 2 of 3 bedoelde uitvoeringshandeling niet is vastgesteld, is de door een bevoegde nationale autoriteit in één lidstaat verleende vergunning alleen geldig op het grondgebied van die lidstaat en op het grondgebied van alle andere lidstaten waarvan de bevoegde nationale autoriteiten de geldigheid van die vergunning hebben erkend vóór de vaststelling van een dergelijke uitvoeringshandeling. De lidstaten stellen de Commissie en de andere lidstaten in kennis van elk besluit waarbij de geldigheid van die vergunning wordt erkend.
5.
Fabrikanten van machines waarop de in lid 1 bedoelde vergunningsprocedure van toepassing is, verklaren op eigen verantwoordelijkheid dat de machines in kwestie voldoen aan alle toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I en zijn verantwoordelijk voor de naleving van alle door de bevoegde nationale autoriteit aangegeven conformiteitsbeoordelingsprocedures.
6.
In elke op grond van lid 1 afgegeven vergunning worden de voorwaarden en eisen vermeld waaronder de machines in de handel mogen worden gebracht of in bedrijf mogen worden gesteld. Dergelijke vergunningen bevatten ten minste het volgende:
a)
een beschrijving van de procedures waarmee met succes is aangetoond dat aan de toepasselijke essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn is voldaan;
b)
eventuele specifieke eisen met betrekking tot de traceerbaarheid van de machines in kwestie;
c)
```

### eu-machinery-directive-2006-42 p-e4a803bdc0a3ba67567fef3e (cited by lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009, lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a)

```text
een einddatum van de geldigheid van de vergunning, die niet later mag vallen dan de laatste dag van de periode waarvoor de noodfase voor de interne markt is geactiveerd in overeenstemming met artikel 18 van Verordening (EU) 2024/2747;
d)
eventuele specifieke eisen met betrekking tot de noodzaak om een permanente conformiteitsbeoordeling van de machines in kwestie te waarborgen;
e)
maatregelen die na het verstrijken of deactiveren van de noodfase voor de interne markt moeten worden genomen met betrekking tot de machines in kwestie die in de handel zijn gebracht of in bedrijf zijn gesteld.
7.
In afwijking van de artikelen 6 en 16 worden machines waarvoor overeenkomstig lid 1 van dit artikel een vergunning is verleend, niet voorzien van een CE-markering en is artikel 6 daarop niet van toepassing.
8.
De markttoezichtautoriteiten van een lidstaat waar een vergunning op grond van de leden 1, 2 en 4 van dit artikel geldig is, hebben het recht om met betrekking tot dergelijke machines op nationaal niveau alle corrigerende en beperkende maatregelen te nemen waarin uit hoofde van Verordening (EU) 2019/1020 van het Europees Parlement en de Raad ( 7 ) en deze richtlijn is voorzien. Zij stellen de Commissie en de markttoezichtautoriteiten van alle andere lidstaten onmiddellijk van die maatregelen in kennis.
9.
Het gebruik van de in de leden 1 tot en met 4 van dit artikel beschreven vergunningsprocedure laat de toepassing van de relevante conformiteitsbeoordelingsprocedures van artikel 12 op het grondgebied van de betrokken lidstaat onverlet.
```

### eu-machinery-directive-2006-42 p-ee33387469d7f72d6af84ebe (cited by lk-a1c9b7e4-e8d2-4c71-9a3b-f1e7a9c20009, lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a)

```text
Artikel 21 sexies
Vermoeden van conformiteit op grond van normen en gemeenschappelijke specificaties
1.
Wanneer machines als crisisrelevante goederen zijn aangemerkt, is de Commissie in de volgende gevallen bevoegd om uitvoeringshandelingen vast te stellen waarin passende normen worden opgenomen of gemeenschappelijke specificaties worden bepaald voor dergelijke machines teneinde de relevante essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn te bestrijken:
a)
wanneer er geen referentie van geharmoniseerde normen overeenkomstig Verordening (EU) nr. 1025/2012 van het Europees Parlement en de Raad ( 8 ) bekendgemaakt is in het Publicatieblad van de Europese Unie voor de relevante gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn, en een dergelijke referentie naar verwachting niet binnen een redelijke termijn zal worden bekendgemaakt, of
b)
wanneer ernstige verstoringen van de werking van de interne markt, die hebben geleid tot de activering van de noodfase voor de interne markt overeenkomstig artikel 18 van Verordening (EU) 2024/2747, de fabrikanten aanzienlijk beperken in hun mogelijkheden om gebruik te maken van de geharmoniseerde normen die de relevante essentiële gezondheids- en veiligheidseisen van bijlage I bij deze richtlijn bestrijken en waarvan de referenties reeds zijn bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012.
2.
In de in lid 1 bedoelde uitvoeringshandelingen wordt de meest geschikte alternatieve technische oplossing vastgelegd voor het vestigen van een vermoeden van conformiteit overeenkomstig lid 5. Daartoe kunnen referenties van Europese normen of referenties van relevante toepasselijke nationale of internationale normen in die uitvoeringshandelingen worden bekendgemaakt of, indien er geen Europese norm of relevante toepasselijke nationale of internationale norm bestaat, kunnen in die uitvoeringshandelingen gemeenschappelijke specificaties worden vastgesteld.
3.
De in lid 1 van dit artikel bedoelde uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 22, lid 3, bedoelde onderzoeksprocedure en zijn van toepassing tot de laatste dag van de periode waarin de noodfase voor de interne markt geactiveerd is, tenzij die uitvoeringshandelingen worden gewijzigd of ingetrokken overeenkomstig lid 7 van dit artikel.
4.
Alvorens de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan. Bij het opstellen van die ontwerpuitvoeringshandeling neemt de Commissie de standpunten van relevante instanties of deskundigengroepen die zijn opgezet uit hoofde van deze richtlijn in aanmerking en raadpleegt zij alle belanghebbenden naar behoren.
5.
Onverminderd artikel 7 worden machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties of delen daarvan, geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I die door die normen, gemeenschappelijke specificaties of delen daarvan worden bestreken. Vanaf de dag na het verstrijken of deactiveren van de noodfase voor de interne markt kunnen fabrikanten niet langer uitgaan van het vermoeden van conformiteit waarin de normen of de gemeenschappelijke specificaties als bedoeld in de in lid 1 van dit artikel bedoelde uitvoeringshandelingen voorzien.
6.
In afwijking van artikel 21 ter, lid 3, eerste alinea worden de in de handel gebrachte of in bedrijf gestelde machines die in overeenstemming zijn met de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties geacht in overeenstemming te zijn met de relevante essentiële gezondheids- en veiligheidseisen van bijlage I na het verstrijken of intrekken van een op grond van lid 3 van dit artikel vastgestelde uitvoeringshandeling en na het verstrijken of deactiveren van de noodfase voor de interne markt, tenzij er voldoende redenen zijn om aan te nemen dat de onder de in lid 1 van dit artikel bedoelde normen of gemeenschappelijke specificaties vallende machines een risico vormen voor de gezondheid of veiligheid van personen.
7.
Wanneer een lidstaat van oordeel is dat een in lid 1 bedoelde norm of gemeenschappelijke specificatie niet volledig voldoet aan de relevante essentiële gezondheids- en veiligheidseisen die in bijlage I zijn opgenomen, stelt hij de Commissie daarvan in kennis door een gedetailleerde toelichting in te dienen. De Commissie beoordeelt die gedetailleerde toelichting en kan zo nodig de uitvoeringshandeling waarin de desbetreffende norm is opgenomen of waarbij de desbetreffende gemeenschappelijke specificatie is vastgesteld, wijzigen of intrekken.
```

### eu-machinery-directive-2006-42 p-165a0960e5787b5dfc9dbb52 (context by lk-b186acee-3c83-4a14-9cee-704d07be2b28)

```text
in voorkomend geval, afschriften van de EG-verklaring van overeenstemming van de machine of van overige in de machine ingebouwde producten;
—
een afschrift van de EG-verklaring van overeenstemming;
b)
in geval van serieproductie, de interne bepalingen die zullen worden toegepast ter waarborging dat de machines in overeenstemming blijven met de bepalingen van deze richtlijn.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de gehele machine om vast te stellen of deze qua ontwerp en bouw veilig gemonteerd en in bedrijf gesteld kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
2. Het in punt 1 bedoelde technische dossier moet ten minste tot tien jaar na de bouwdatum van de machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan, ter beschikking blijven van de bevoegde autoriteiten van de lidstaten.
Het technische dossier hoeft zich niet op het grondgebied van de Gemeenschap te bevinden en hoeft ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de onderdelen van het dossier door de in de EG-verklaring van overeenstemming aangewezen persoon binnen een tijd die met de complexiteit ervan overeenkomt, kunnen worden bijeengebracht en beschikbaar gesteld.
Het technische dossier behoeft geen gedetailleerde tekeningen of andere specifieke informatie over de voor de fabricage van de machines gebruikte onderdelen te bevatten, behalve indien kennis daarvan voor de controle van de overeenstemming met de essentiële gezondheids- en veiligheidseisen onontbeerlijk is.
3. Het niet-overleggen van het technische dossier na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de overeenstemming van de in dit technische dossier bedoelde machine met de essentiële gezondheids- en veiligheidseisen van deze richtlijn.
B. Relevante technische documenten voor niet voltooide machines
Dit deel beschrijft de procedure voor het samenstellen van de relevante technische documenten. Deze documenten moeten aantonen welke eisen van de richtlijn zijn toegepast en vervuld. Deze documenten moeten inzicht verschaffen in het ontwerp, de fabricage en de werking van de niet voltooide machine, voorzover dat nodig is voor de beoordeling van de overeenstemming met de toepasselijke essentiële gezondheids- en veiligheidseisen. Deze documenten moeten worden opgesteld in één van de officiële Gemeenschapstalen.
Het dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
het overzichtsplan van de niet voltooide machine, alsmede de tekeningen van de besturingsschakelingen,
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, certificaten enz., aan de hand waarvan kan worden nagegaan of de niet voltooide machine aan de toegepaste essentiële gezondheids- en veiligheidseisen voldoet,
—
```

### eu-machinery-directive-2006-42 p-d072b41dd7eb81ac3a8e47cf (cited by lk-b186acee-3c83-4a14-9cee-704d07be2b28)

```text
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
de essentiële gezondheids- en veiligheidseisen van deze richtlijn die van toepassing en vervuld zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's,
iii)
de normen en overige toegepaste technische specificaties die zijn toegepast, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen,
iv)
technische verslagen met de resultaten van de proeven die door de fabrikant dan wel een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht,
v)
kopie van de montagehandleiding van de niet voltooide machine;
b)
in geval van serieproductie, de interne bepalingen die worden toegepast om de overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen te handhaven.
De fabrikant moet het nodige onderzoek verrichten en de nodige proeven uitvoeren met betrekking tot de componenten, de accessoires of de niet voltooide machine om vast te stellen of deze op grond van haar ontwerp en bouw veilig gemonteerd en gebruikt kan worden. De ter zake dienende verslagen en resultaten worden in het technische dossier opgenomen.
De betrokken technische informatie moet ten minste tot tien jaar na de bouwdatum van de niet voltooide machine of, bij serieproductie, van de laatst geproduceerde eenheid daarvan beschikbaar zijn en desgevraagd aan de bevoegde autoriteiten van de lidstaten worden voorgelegd. Deze documenten hoeven zich niet op het grondgebied van de Gemeenschap te bevinden en hoeven ook niet permanent in materiële vorm voorhanden te zijn. Wel moeten de documenten door de in de inbouwverklaring aangewezen persoon bijeengebracht en aan de bevoegde autoriteit overgelegd kunnen worden.
Het niet-overleggen van de betrokken technische documenten na een naar behoren met redenen omkleed verzoek van de bevoegde nationale autoriteiten kan voldoende reden zijn voor twijfel omtrent de verklaarde overeenstemming van de niet voltooide machine met de toepasselijke essentiële gezondheids- en veiligheidseisen.
BIJLAGE VIII
Beoordeling van de overeenstemming met interne controle van de bouw van een machine
1. Deze bijlage beschrijft de procedure volgens welke de fabrikant of diens gemachtigde die de in de punten 2 en 3 bedoelde verplichtingen moet nakomen, garandeert en verklaart dat de betrokken machine aan de desbetreffende eisen van deze richtlijn voldoet.
2. Voor ieder van de serie in kwestie representatief type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder a samen.
```

### eu-machinery-directive-2006-42 p-ab43fd43555fe8f7b0e3a9bf (context by lk-b186acee-3c83-4a14-9cee-704d07be2b28, lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
3. De fabrikant moet alle nodige maatregelen nemen opdat het fabricageproces waarborgt dat de gebouwde machines in overeenstemming zijn met het technische dossier als bedoeld in bijlage VII, onder a en met de eisen van deze richtlijn.
BIJLAGE IX
EG-typeonderzoek
EG-typeonderzoek: de handeling waarbij een aangemelde instantie vaststelt en verklaart dat een representatief model van de in bijlage IV bedoelde machine (hierna „het type” genoemd) aan de bepalingen van deze richtlijn voldoet.
1. Voor ieder type stelt de fabrikant of diens gemachtigde een technisch dossier als bedoeld in bijlage VII, onder A, samen.
2. Voor ieder type vraagt de fabrikant of diens gemachtigde bij een aangemelde instantie van zijn keuze een EG-typeonderzoek aan.
De aanvraag omvat:
—
naam en adres van de fabrikant en, in voorkomend geval, van diens gemachtigde,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend,
—
het technische dossier.
Bovendien stelt de aanvrager een exemplaar van het type ter beschikking van de aangemelde instantie. De aangemelde instantie kan om meer exemplaren verzoeken indien dit nodig is voor het keuringsprogramma.
3. De aangemelde instantie verricht de volgende handelingen:
3.1.
onderzoekt het technische dossier, controleert of het type in overeenstemming hiermee is vervaardigd en identificeert de onderdelen die zijn ontworpen overeenkomstig de toepasselijke bepalingen van de in artikel 7, lid 2, bedoelde normen, alsook de onderdelen die zijn ontworpen zonder dat de desbetreffende bepalingen van die normen in acht werden genomen;
3.2.
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om na te gaan of de door de fabrikant gekozen oplossingen aan de essentiële gezondheids- en veiligheidseisen van de richtlijn voldoen ingeval de in artikel 7, lid 2, bedoelde normen niet zijn toegepast;
3.3.
```

### eu-machinery-directive-2006-42 p-c0f1c0b18d7e0fccc0a93353 (context by lk-b7f2e8a1-e8d2-4c71-9a3b-f1e7a9c2000a)

```text
Artikel 21 septies
Prioritering van markttoezichtactiviteiten en wederzijdse bijstand tussen autoriteiten
1.
De lidstaten geven voorrang aan markttoezichtactiviteiten voor machines die zijn opgenomen in de in artikel 21 ter, lid 1, van deze richtlijn bedoelde uitvoeringshandeling. De Commissie faciliteert de coördinatie van die prioriteringsinspanningen via het uit hoofde van artikel 29 van Verordening (EU) 2019/1020 ingestelde Unienetwerk voor productconformiteit.
2.
De markttoezichtautoriteiten van de lidstaten zorgen ervoor dat alles in het werk wordt gesteld om bijstand te verlenen aan andere markttoezichtautoriteiten tijdens een noodsituatie op de interne markt, onder meer door deskundigenteams in te zetten en uit te zenden om het personeel van markttoezichtautoriteiten die om bijstand verzoeken tijdelijk te versterken, of door logistieke steun te verlenen, zoals versterking van de testcapaciteit voor machines die zijn opgenomen in de in artikel 21 ter, lid 1, bedoelde uitvoeringshandeling.
▼B
```

### eu-machinery-directive-2006-42 p-6e01967bb1a7c01ea9cb11ff (cited by lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
verricht of geeft opdracht tot het verrichten van passende controles, metingen en proeven om, indien de in artikel 7, lid 2, bedoelde geharmoniseerde normen zijn gehanteerd, na te gaan of deze ook daadwerkelijk zijn toegepast;
3.4.
stelt in overleg met de aanvrager de plaats vast waar wordt gecontroleerd of het type gebouwd is in overeenstemming met het betrokken technische dossier en waar de noodzakelijke onderzoeken, metingen en proeven zullen worden verricht.
4. Indien het type aan de bepalingen van deze richtlijn voldoet, verstrekt de aangemelde instantie een verklaring van EG-typeonderzoek aan de aanvrager. Op de verklaring staan de naam en het adres van de fabrikant en diens gemachtigde, de nodige gegevens ter identificatie van het goedgekeurde type, de controlebevindingen en de eventuele voorwaarden waaronder de verklaring geldig is.
De fabrikant en de aangemelde instantie bewaren gedurende 15 jaar, te rekenen vanaf de datum van afgifte van de verklaring, een afschrift van deze verklaring, het technische dossier, alsmede alle hierop betrekking hebbende documenten.
5. Indien het type niet aan de bepalingen van deze richtlijn voldoet, weigert de aangemelde instantie de aanvrager een verklaring van EG-typeonderzoek te verstrekken en motiveert zij de weigering uitvoerig. Zij stelt de aanvrager, de overige aangemelde instanties en de lidstaat die haar heeft aangemeld in kennis. Er moet in een beroepsprocedure worden voorzien.
6. De aanvrager stelt de aangemelde instantie die het technische dossier betreffende de verklaring van EG-typeonderzoek in bezit heeft, in kennis van alle aan het goedgekeurde type aangebrachte wijzigingen. De aangemelde instantie onderzoekt deze wijzigingen en bevestigt dan de geldigheid van de bestaande verklaring van EG-typeonderzoek, of stelt een nieuwe verklaring op indien de overeenstemming met de essentiële gezondheids- en veiligheidseisen of met de bedoelde gebruiksvoorwaarden van het type door deze wijzigingen in het geding kan komen.
7. De Commissie, de lidstaten en de overige aangemelde instanties kunnen desgewenst een afschrift van de verklaringen van EG-typeonderzoek krijgen. Als zij hiertoe een met redenen omkleed verzoek indienen, kunnen de Commissie en de lidstaten ook een afschrift van het technische dossier en van de resultaten van door de aangemelde instantie uitgevoerde onderzoeken krijgen.
8. De dossiers en de briefwisseling betreffende de EG-typeonderzoeksprocedures worden opgesteld in de officiële Gemeenschapstaal/talen van de lidstaat waar de aangemelde instantie gevestigd is, dan wel in een door deze instantie geaccepteerde officiële Gemeenschapstaal.
9. Geldigheid van de verklaring van EG-typeonderzoek
9.1. De aangemelde instantie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de verklaring van EG-typeonderzoek geldig blijft. Zij brengt de fabrikant op de hoogte van elke belangrijke wijziging die gevolgen kan hebben voor de geldigheid van de verklaring. De aangemelde instantie trekt verklaringen die niet meer geldig zijn in.
9.2. De fabrikant van de machine in kwestie draagt de permanente verantwoordelijkheid om ervoor te zorgen dat de betrokken machine aan de desbetreffende stand van de techniek voldoet.
9.3. De fabrikant verzoekt de aangemelde instantie om de geldigheid van de verklaring van EG-typeonderzoek elke vijf jaar te evalueren.
Indien de aangemelde instantie oordeelt dat, rekening houdend met de stand van de techniek, de verklaring geldig blijft, verlengt zij de geldigheidsduur van de verklaring voor een nieuwe periode van vijf jaar.
De fabrikant en de aangemelde instantie bewaren een afschrift van deze verklaring, van het technische dossier en van alle desbetreffende documenten voor een periode van 15 jaar na de datum waarop de verklaring is afgegeven.
9.4. Indien de geldigheid van een verklaring van EG-typeonderzoek niet wordt verlengd, stopt de fabrikant het in de handel brengen van de betrokken machine.
BIJLAGE X
Volledige kwaliteitsborging
Deze bijlage beschrijft de beoordeling van de overeenstemming van de in bijlage IV bedoelde machines door middel van een systeem voor volledige kwaliteitsborging. Het beschrijft de procedure op grond waarvan een aangemelde instantie het kwaliteitssysteem evalueert en goedkeurt, en toeziet op de toepassing ervan.
1. De fabrikant hanteert een goedgekeurd kwaliteitssysteem voor ontwerp, fabricage, eindcontrole en testen als omschreven in punt 2 en is onderworpen aan het in punt 3 omschreven toezicht.
```

### eu-machinery-directive-2006-42 p-02d6bc769327c8c4a8ac2767 (context by lk-c6c171d3-4f4a-4748-bb6d-32369566c409)

```text
2. Kwaliteitssysteem
2.1. De fabrikant of zijn gemachtigde vraagt bij een aangemelde instantie van zijn keuze een evaluatie van zijn kwaliteitssysteem aan.
Deze aanvraag bevat de volgende gegevens:
—
naam en adres van de fabrikant en, in voorkomend geval, diens gemachtigde,
—
de plaatsen van ontwerp, fabricage, inspectie, testen en opslag van de machines,
—
het in bijlage VII, onder A, beschreven technisch dossier voor één model van elke van de in bijlage IV opgesomde categorieën machines die hij wil gaan fabriceren,
—
de documentatie over het kwaliteitssysteem,
—
een schriftelijke verklaring dat er geen gelijkluidende aanvraag bij een andere aangemelde instantie is ingediend.
2.2. Het kwaliteitssysteem moet waarborgen dat de machines in overeenstemming zijn met de bepalingen van deze richtlijn. Alle door de fabrikant gevolgde beginselen, eisen en bepalingen moeten systematisch en ordelijk worden aangegeven in een documentatie van schriftelijk vastgelegde maatregelen, procedures en instructies. De documentatie over het kwaliteitssysteem moet ervoor zorgen dat de kwaliteits- en proceduremaatregelen, zoals kwaliteitsprogramma's, -plannen, -handleidingen en -rapporten, door iedereen op dezelfde manier kunnen worden geïnterpreteerd.
De documentatie bevat met name een deugdelijke beschrijving van:
—
de kwaliteitsdoelstellingen, het organisatieschema en de verantwoordelijkheden en bevoegdheden van de bedrijfsleiding met betrekking tot het ontwerp en de kwaliteit van de machines,
—
de technische specificaties van het ontwerp, met inbegrip van de normen die zullen worden toegepast en, indien de in artikel 7, lid 2, bedoelde normen niet volledig worden toegepast, de middelen die worden aangewend om te waarborgen dat aan de essentiële gezondheids- en veiligheidseisen van deze richtlijn wordt voldaan,
—
```

### eu-machinery-directive-2006-42 p-375855448035a9765232865d (context by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 17
Niet-conforme markering
1.
De lidstaten beschouwen als een niet-conforme markering:
a)
het aanbrengen van de CE-markering uit hoofde van deze richtlijn op producten waarop deze richtlijn geen betrekking heeft,
b)
het ontbreken van de CE-markering en/of het ontbreken van de EG-verklaring van overeenstemming bij een machine,
c)
het aanbrengen op een machine van een ander merkteken dan de CE-markering dat krachtens artikel 16, lid 3, verboden is.
2.
Wanneer een lidstaat een niet-conforme markering vaststelt, is de fabrikant of diens gemachtigde verplicht het product weer met de betreffende bepalingen van deze richtlijn in overeenstemming te brengen en de inbreuk overeenkomstig de door de lidstaat vastgestelde voorwaarden te doen beëindigen.
3.
Indien het gebrek aan overeenstemming blijft bestaan, treft de lidstaat de nodige maatregelen om het in de handel brengen van het betrokken product te beperken of te verbieden dan wel zeker te stellen dat dit uit de handel wordt genomen, volgens de procedure van artikel 11.
```

### eu-machinery-directive-2006-42 p-7fe620f9391f7db728309a22 (cited by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 18
Vertrouwelijkheid
1.
Onverminderd de bestaande nationale bepalingen en gebruiken op het gebied van geheimhouding, waarborgen de lidstaten dat alle bij de toepassing van deze richtlijn betrokken partijen en personen verplicht worden het vertrouwelijke karakter in acht te nemen van de bij de uitvoering van hun taak verkregen informatie. Met name industriële, beroeps- en bedrijfsgeheimen worden vertrouwelijk behandeld, behalve indien de bekendmaking ervan noodzakelijk is om de veiligheid en gezondheid van personen te beschermen.
2.
Het in de eerste alinea bepaalde laat de verplichtingen van de lidstaten en de aangemelde instanties ten aanzien van de onderlinge uitwisseling van informatie en de verspreiding van waarschuwingen onverlet.
3.
De beslissingen die de lidstaten en de Commissie overeenkomstig de artikelen 9 en 11 nemen, moeten openbaar worden gemaakt.
```

### eu-machinery-directive-2006-42 p-64850fc8a99dccfefedcfcde (context by lk-d1b3c7e9-e5a1-4bd7-9c32-a9c7d1b20007)

```text
Artikel 19
Samenwerking tussen de lidstaten
1.
De lidstaten nemen passende maatregelen om te waarborgen dat de in artikel 4, lid 3, bedoelde bevoegde autoriteiten met elkaar en met de Commissie samenwerken en de informatie uitwisselen die nodig is voor de eenvormige toepassing van deze richtlijn.
2.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de bevoegde instanties die verantwoordelijk zijn voor het markttoezicht teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (cited by lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```

### eu-machinery-directive-2006-42 p-a27051d422b400d1e9eb18f8 (cited by lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
De machine waarop de bestuurder wordt meegevoerd, moet zo zijn ontworpen en gebouwd dat er vanaf de bestuurdersplaats geen risico bestaat voor de bestuurder door onopzettelijk contact met de wielen of rupsbanden.
Indien de afmetingen dit toelaten en dit de risico's niet vergroot, moet de bestuurdersplaats van een met de machine meegevoerde bestuurder zodanig zijn ontworpen en gebouwd dat zij met een cabine kan worden uitgerust. De cabine moet een ruimte bevatten waar de voor de bestuurder nodige instructies kunnen worden opgeborgen.
3.2.2. Zitplaatsen
Als het risico bestaat dat door de machine meegevoerde bedieners of andere personen bij kanteling of omslaan kunnen worden geplet tussen de delen van de machine en de grond, met name in geval van machines die zijn uitgerust met een beschermende structuur als bedoeld in punt 3.4.3 of punt 3.4.4, moeten hun zitplaatsen voorzien zijn van of uitgerust worden met een vasthoudsysteem dat de personen op hun zitplaats houdt zonder de noodzakelijke handelingen bij het werk of de bewegingen ten opzichte van de structuur als gevolg van de vering van de zitplaats te belemmeren. Dergelijke beveiligingssystemen moeten niet worden geplaatst indien daardoor risico wordt vergroot.
3.2.3. Plaatsen voor andere personen
Indien in verband met de gebruiksomstandigheden voorzien wordt dat af en toe of regelmatig ook andere personen dan de bestuurder op de machine meegevoerd zullen worden of ermee werken, moeten daarvoor passende plaatsen worden voorzien die het vervoer of het werk zonder risico mogelijk maken.
De tweede en derde alinea van punt 3.2.1 zijn ook van toepassing op plaatsen voorzien voor andere personen dan de bestuurder.
3.3. BESTURINGSSYSTEMEN
Zo nodig moeten maatregelen worden genomen om niet toegelaten gebruik van de bedieningen te verhinderen.
Bij bediening op afstand moet op iedere bedieningsdoos duidelijk zijn aangegeven welke machine(s) vanaf die post worden bediend.
Het systeem voor besturing op afstand moet zo zijn ontworpen en gebouwd dat het alleen uitwerking heeft op:
—
de machine in kwestie,
—
de functies in kwestie.
De op afstand bestuurde machine moet zo zijn ontworpen en gebouwd dat zij uitsluitend reageert op signalen van de desbetreffende besturingsinrichting.
3.3.1. Bedieningsorganen
Vanaf de bestuurdersplaats moet de bestuurder alle bedieningsorganen kunnen bedienen die nodig zijn voor de werking van de machine, behalve voor functies die slechts met behulp van elders gesitueerde bedieningsorganen veilig in werking kunnen worden gesteld. Het gaat dan met name om functies waarvoor andere bedieners dan de bestuurder verantwoordelijk zijn, of om gevallen waarin de bestuurder de bestuurdersplaats moet verlaten om deze veilig te kunnen bedienen.
Eventuele pedalen moeten zo zijn ontworpen, gebouwd en geplaatst dat zij door de bestuurder veilig en met een zo gering mogelijk risico voor verkeerde bediening kunnen worden bediend. Zij moeten van een antisliplaag zijn voorzien en gemakkelijk schoon te maken zijn.
Wanneer de bediening van de bedieningsorganen, met uitzondering van de organen met vaste standen, risico's kan veroorzaken, met name voor gevaarlijke bewegingen, moeten zij in de neutrale stand terugkeren zodra de bediener deze loslaat.
```

### eu-machinery-directive-2006-42 p-bffae9e99e94336ffb6b10ff (context by lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
Bij machines op wielen moet de stuurinrichting zodanig zijn ontworpen en gebouwd dat deze de kracht van plotselinge bewegingen van het stuurwiel of de stuurhendel als gevolg van schokken op de gestuurde wielen afzwakt.
Ieder bedieningsorgaan waarmee het differentieel wordt geblokkeerd, moet zodanig zijn ontworpen en aangebracht dat het blokkering van het differentieel mogelijk maakt wanneer de machine in beweging is.
De zesde alinea van punt 1.2.2, betreffende geluids- en/of lichtsignalen, is uitsluitend van toepassing als achteruit wordt gereden.
3.3.2. In werking stellen/verplaatsen
Elke gewilde en ongewilde verplaatsing van een machine met eigen aandrijving met een daarop meegevoerde bestuurder mag uitsluitend mogelijk zijn indien de bestuurder zich op de bedieningspost bevindt.
Wanneer een machine voor het uit te voeren werk is uitgerust met inrichtingen die uitsteken buiten haar gabarit (bijvoorbeeld stabilisatoren, giek enz.), moet de bestuurder vóór het verplaatsen van de machine gemakkelijk kunnen nagaan of die inrichtingen in een bepaalde stand zijn die een veilige verplaatsing mogelijk maken.
Hetzelfde geldt voor alle andere delen die voor een veilige verplaatsing in een bepaalde, zo nodig vergrendelde stand moeten staan.
Indien dit niet tot andere gevaren of hogere risico's leidt, mag de verplaatsing van de machine alleen mogelijk zijn bij een veilige stand van bovengenoemde delen.
Een ongewilde verplaatsing van de machine mag niet mogelijk zijn tijdens het in werking stellen van de motor.
3.3.3. Verplaatsingsfunctie
Onverminderd de reglementering inzake het wegverkeer, moeten machines met eigen aandrijving en de aanhangers daarvan voldoen aan de eisen betreffende snelheidsvermindering, stoppen, remmen, en in parkeerstand zetten waarbij de veiligheid onder alle voorziene bedrijfsomstandigheden, belasting, snelheid, bodemtoestand en helling, verzekerd wordt.
De bestuurder moet snelheidsvermindering en het tot stilstand brengen van een machine met eigen aandrijving door middel van een hoofdremmechanisme kunnen bewerkstelligen. Voorzover dat in verband met de veiligheid nodig is, moet, indien het hoofdremmechanisme defect raakt of als niet de benodigde energie is om dit mechanisme in werking te stellen, het afremmen en stoppen van de machine met behulp van een noodinrichting met een volledig onafhankelijk gemakkelijk bereikbaar bedieningsorgaan mogelijk zijn.
Voorzover nodig in verband met de veiligheid, moet de stilstand van de machine met behulp van een parkeerrem worden voorzien. Deze inrichting mag gecombineerd worden met een van de in de tweede alinea bedoelde inrichtingen op voorwaarde dat zij louter mechanisch werkt.
Een machine met afstandsbesturing moet zijn voorzien van de nodige middelen om de machine automatisch en onmiddellijk tot stilstand te brengen en om een potentieel gevaarlijk gebruik te voorkomen in de volgende situaties:
—
wanneer de bestuurder er de macht over heeft verloren,
—
wanneer een stopsignaal wordt ontvangen,
—
wanneer een defect in een met de veiligheid verband houdend deel van het systeem wordt ontdekt,
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (context by lk-e34af287-c91e-49db-8572-e6e8d1b72bc8)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-70d911b07c1b2c4e88260444 (context by lk-e6d123af-b0a2-42de-9a65-c52e7c89d51b)

```text
De remvertraging bij het stoppen mag geen gevaar opleveren voor de personen die zich in of op de drager bevinden, ongeacht de belasting van de drager.
6.4.2. Besturingssysteem bij de stopplaatsen
De bedieningsorganen bij stopplaatsen, met uitzondering van de noodinrichtingen, mogen geen bewegingen van de drager teweegbrengen wanneer:
—
de bedieningsorganen in of op de drager worden bediend,
—
de drager niet bij een stopplaats is.
6.4.3. Toegang tot de drager
De afschermingen bij de stopplaatsen en op de drager moeten zodanig zijn ontworpen en gebouwd dat een veilige overgang naar en van de drager wordt gewaarborgd, rekening houdend met het voorzienbare scala van goederen en personen die moeten worden gehesen of geheven.
6.5. MERKTEKENS
Op de drager moeten de noodzakelijke merktekens met het oog de veiligheid zijn aangebracht, met inbegrip van:
—
het maximumaantal personen dat in of op de drager is toegestaan,
—
de maximale werklast.
BIJLAGE II
Verklaringen
1. INHOUD
A. EG-VERKLARING VAN OVEREENSTEMMING BETREFFENDE MACHINES
Deze verklaring en de vertalingen daarvan moeten worden opgesteld volgens dezelfde voorwaarden als de gebruiksaanwijzing (zie bijlage I, punt 1.7.4.1, onder a) en b)); zij moeten beschikbaar zijn in machineschrift of in handgeschreven hoofdletters.
```

### eu-machinery-directive-2006-42 p-c916cc9bf09ef413d5277737 (context by lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006)

```text
Artikel 13
Procedure voor niet voltooide machines
1.
De fabrikant of diens gemachtigde moet, alvorens een niet voltooide machine in de handel te brengen, zich ervan vergewissen dat:
a)
de relevante technische documenten zoals beschreven in bijlage VII, deel B, worden opgesteld;
b)
de montagehandleiding zoals beschreven in bijlage VI wordt opgesteld;
c)
een inbouwverklaring zoals beschreven in bijlage II, deel 1, onder B, is opgesteld.
2.
De montagehandleiding en de inbouwverklaring moeten bij de niet voltooide machine zijn gevoegd totdat de inbouw is geschied, en vervolgens deel uitmaken van het technische dossier van de afgewerkte machine.
```

### eu-machinery-directive-2006-42 p-b74e077bb31d691715595e41 (cited by lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006)

```text
Artikel 14
Aangemelde instanties
1.
De lidstaten delen de Commissie en de andere lidstaten mee welke instanties zij hebben belast met de in artikel 12, leden 3 en 4, bedoelde beoordeling van de overeenstemming met het oog op het in de handel brengen, voor welke specifieke overeenstemmingsbeoordelingsprocedures en categorieën machines deze instanties zijn aangewezen en welk identificatienummer de Commissie vooraf aan deze instanties heeft toegekend. De lidstaten stellen de Commissie en de overige lidstaten in kennis van eventuele latere wijzigingen.
2.
De lidstaten zorgen ervoor dat de aangemelde instanties regelmatig worden gecontroleerd om te zien of zij te allen tijde voldoen aan de criteria van bijlage XI. De aangemelde instanties verstrekken desgevraagd alle relevante informatie, inclusief begrotingsdocumenten, zodat de lidstaten ervoor kunnen zorgen dat de voorschriften van bijlage XI worden nageleefd.
3.
De lidstaten moeten bij de beoordeling van de aan te melden en de reeds aangemelde instanties de in bijlage XI opgenomen criteria hanteren.
4.
De Commissie maakt een lijst van aangemelde instanties met hun identificatienummer en de taken waarvoor zij zijn aangemeld ter informatie in het Publicatieblad van de Europese Unie bekend. Zij zorgt voor de bijwerking van deze lijst.
5.
De instanties die voldoen aan de in de toepasselijke geharmoniseerde normen opgenomen beoordelingscriteria, waarvan de referenties in het Publicatieblad van de Europese Unie worden bekendgemaakt, worden geacht aan de toepasselijke criteria te voldoen.
6.
Indien een aangemelde instantie constateert dat de fabrikant niet of niet langer aan de toepasselijke eisen van deze richtlijn voldoet of dat geen verklaring van EG-typeonderzoek of geen goedkeuring van het kwaliteitsborgingssysteem verleend had mogen worden, schort zij de verleende verklaring of goedkeuring op, dan wel trekt zij deze in of verbindt zij daar beperkingen aan, met inachtneming van het evenredigheidsbeginsel en met uitvoerige opgaaf van redenen, tenzij de naleving van deze eisen gewaarborgd is door de toepassing van passende corrigerende maatregelen door de fabrikant. Indien de verklaring of goedkeuring wordt opgeschort of ingetrokken of beperkt, of indien de bevoegde autoriteit moet optreden, stelt de aangemelde instantie de bevoegde autoriteit daarvan overeenkomstig artikel 4 in kennis. De lidstaat verwittigt vervolgens onmiddellijk de overige lidstaten en de Commissie. Er moet in een beroepsprocedure worden voorzien.
7.
De Commissie draagt zorg voor het organiseren van uitwisseling van ervaringen tussen de autoriteiten die verantwoordelijk zijn voor het aanstellen, aanmelden en controleren van de aangemelde instanties in de lidstaten, en de aangemelde instanties, teneinde ervoor te zorgen dat deze richtlijn op uniforme wijze wordt toegepast.
8.
Een lidstaat die een instantie heeft aangemeld, maakt de aanmelding onmiddellijk ongedaan, indien hij vaststelt:
a)
hetzij dat de instantie niet meer aan de in bijlage XI bedoelde criteria beantwoordt,
```

### eu-machinery-directive-2006-42 p-9ae7cf83d1d3ed6af6cb6683 (context by lk-ea91b3c7-e5a1-4bd7-9c32-a9c7d1b20006)

```text
b)
hetzij dat de instantie ernstig tekortschiet bij de uitvoering van haar taken.
Hij stelt de Commissie en de andere lidstaten daarvan onmiddellijk in kennis.
```

### eu-machinery-directive-2006-42 p-8d72dc514ad8421b5ebc8f12 (context by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
7. Afschermingen en beveiligingsinrichtingen ter bescherming van personen blootgesteld aan bewegende delen die zijn betrokken bij het werk met de machine.
8. Bewakingsvoorzieningen voor belastingsbegrenzing en beheersing van de bewegingen bij hijs- en hefmachines.
9. Veiligheidsmiddelen om personen op hun zitplaatsen te houden.
10. Noodstopvoorzieningen.
11. Ontladingssystemen om accumulatie van potentieel gevaarlijke elektrostatische lading te voorkomen.
12. Energiebeperkingsvoorzieningen en voorzieningen voor drukontlasting als bedoeld in de punten 1.5.7, 3.4.7 en 4.1.2.6 van bijlage I.
13. Systemen en voorzieningen om geluidsemissies en trillingen te beperken.
14. Kantelbeveiligingsinrichtingen (ROPS).
15. Constructies ter bescherming tegen vallende voorwerpen (FOPS).
16. Met twee handen te bedienen bedieningsorganen.
17. In de volgende lijst opgenomen componenten voor machines voor het heffen en/of laten dalen van personen tussen verschillende stopplaatsen:
a)
grendelinrichtingen van schachtdeuren;
b)
vanginrichtingen die de vrije val van de drager of ongecontroleerde opwaartse bewegingen moeten verhinderen;
c)
snelheidsbegrenzers;
d)
energieopnemende buffers met
—
```

### eu-machinery-directive-2006-42 p-755e353b8734af93a09a6378 (cited by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
hetzij niet-lineaire karakteristiek,
—
hetzij terugslagdemping;
e)
energieafvoerende buffers;
f)
veiligheidsinrichtingen op vijzels van de hydraulische circuits wanneer deze als vanginrichtingen worden gebruikt;
g)
elektrische veiligheidsinrichtingen in de vorm van veiligheidsschakelaars met elektronische componenten.
BIJLAGE VI
Montagehandleiding voor niet voltooide machines
De montagehandleiding voor een niet voltooide machine moet een beschrijving bevatten van de voorwaarden waaraan moet worden voldaan om een correcte assemblage met de uiteindelijke machine mogelijk te maken zonder dat de veiligheid en gezondheid in gevaar worden gebracht.
De handleiding moet worden opgesteld in een officiële taal van de Gemeenschap die aanvaardbaar is voor de fabrikant van de machine waarin de niet voltooide machine wordt ingebouwd of diens gemachtigde.
BIJLAGE VII
A. Technisch dossier voor machines
Deel A beschrijft de procedure voor het samenstellen van het technische dossier. Het technische dossier moet aantonen dat de machine in overeenstemming is met de eisen van de richtlijn. Voorzover dat voor deze beoordeling nodig is, moet het technische dossier ook inzicht verschaffen in het ontwerp, de fabricage en de werking van de machine. Dit technische dossier moet worden opgesteld in één of meer van de officiële Gemeenschapstalen, met uitzondering van de gebruiksaanwijzing van de machine, waarvoor de bijzondere bepalingen van bijlage I, punt 1.7.4.1, gelden.
1. Het technische dossier bevat de volgende elementen:
a)
een constructiedossier bestaande uit:
—
```

### eu-machinery-directive-2006-42 p-cbc1b5ad6526b973ee4cc019 (context by lk-ec121e96-ec45-4df8-92c7-aa9e2ca53801)

```text
een algemene beschrijving van de machine;
—
het overzichtsplan van de machine, en de tekeningen van de besturingsschakelingen alsmede ter zake dienende beschrijvingen en toelichtingen om de werking van de machine te kunnen begrijpen;
—
gedetailleerde en volledige tekeningen, eventueel aangevuld met berekeningen, testresultaten, verklaringen enz., aan de hand waarvan kan worden nagegaan of de machine aan de essentiële gezondheids- en veiligheidseisen voldoet;
—
de documentatie over de risicobeoordeling waaruit de gevolgde procedure blijkt, met inbegrip van de volgende gegevens:
i)
een lijst van de essentiële gezondheids- en veiligheidseisen die op de betrokken machine van toepassing zijn,
ii)
de beschrijving van de beschermende maatregelen die zijn toegepast om vastgestelde gevaren weg te nemen of onderkende risico's te verminderen en, in voorkomend geval, informatie over de restrisico's in verband met de machine;
—
normen en overige toegepaste technische specificaties, met opgave van de essentiële gezondheids- en veiligheidseisen die daaronder vallen;
—
technische verslagen waarin de uitkomsten van de proeven zijn opgenomen die door de fabrikant dan wel door een door hem of zijn gemachtigde gekozen bevoegde instantie zijn verricht;
—
een exemplaar van de gebruiksaanwijzing van de machine;
—
in voorkomend geval, de inbouwverklaring en de instructies voor inbouw betreffende zo ingebouwde niet voltooide machines;
—
```

