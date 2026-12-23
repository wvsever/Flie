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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at e89ac8b43572e521f22434ac7658e7ec19df8146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at e89ac8b43572e521f22434ac7658e7ec19df8146"
 }
]
```

## lk-06319986-d9d2-478e-9801-56031a7073cc

- inputSha256: `8990891a3a176e88cbe18bffdfe08e3fbf257361a2877b05ff902ea08391436b`
- dependencyDigests: `{}`
- passages: brussels-phytolicence-training-decree-2017-03-31/p-874708e72f4ec2427d98fd3a (context), brussels-phytolicence-training-decree-2017-03-31/p-c69e80e0b357dccf5427faa9 (cited), brussels-phytolicence-training-decree-2017-03-31/p-88df21327b582f3c6df7a416 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06319986-d9d2-478e-9801-56031a7073cc","kind":"obligation","title":"Brussels government decree of 31 March 2017 (phytolicence examination and training), art. 3: the Institute holds the basic examination at least once a year for each phytolicence type, as a written test in a suitable facility; admitted are natural persons who take it for the first time without the matching initial training, or who hold a valid initial-training certificate for the same type","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"§ 2. Het Instituut richt het basisexamen voor elk type fytolicentie in als volgt :"},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"1° het gaat door in een aangepaste voorziening;"},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"2° het omvat een schriftelijke proef die alle stof bestrijkt die aan bod komt in de basisopleiding"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"door de vragen betreffende de beroepspraktijk sterker te laten doorwegen;"},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"3° het vindt minstens een keer per jaar plaats voor elk type fytolicentie."},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"§ 1. De volgende natuurlijke personen worden toegelaten tot het basisexamen :"},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"1° zij die het voor de eerste maal afleggen zonder de bijhorende basisopleiding te hebben gevolgd; of"},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"2° zij die in het bezit zijn van een geldig attest van basisopleiding voor hetzelfde type fytolicentie."},{"id":"e9","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"The Institute (Brussels environment administration), which organises the basic examination.","evidenceIds":["e1"]},"action":{"text":"Organise the basic examination for each phytolicence type in a suitable facility, as a written test on all the matter of the initial training in proportion to the training programme, with more weight on questions about professional practice, at least once a year for each type.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Admission (art. 3, § 1), alternatives: the natural person takes the examination for the first time without having followed the matching initial training; or holds a valid initial-training certificate for the same phytolicence type.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"At least once a year for each phytolicence type.","evidenceIds":["e5"]},{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e9"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified.","Who needs a phytolicence, its types, validity and renewal are in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d); the Brussels knowledge requirement is in the ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed). This record does not settle whether a worker needs one.","Registration certificate: lk-548d6bf0-d7a2-4387-b677-1254587288a7. Certificate of success: lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17. The validity of the initial-training certificate and the two attempts it allows are in lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a.","LR5 improvement 2026-12-23: split from lk-12a93317-035f-45da-97e2-b21706992adc. Organisation of the examination and admission to it (art. 3).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12a93317-035f-45da-97e2-b21706992adc","evidenceIds":["e1"],"note":"Organisation of the examination and admission to it (art. 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e9"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0bbbee60-3d35-464b-b883-64106c39d2f8

- inputSha256: `73027347b33bd99eeab8b44530703ca5e5156d96f650d1b554b06a74133e2caa`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (context), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bbbee60-3d35-464b-b883-64106c39d2f8","kind":"exception","title":"Brussels environmental permits, art. 13ter, §§ 2 to 4 (inserted by CoBrACE): excess parking spaces may be kept through an extension, or a new permit when the old one expires, against payment of the yearly charge of art. 2.3.55","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°,"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen."},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon"},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"� 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, � 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."}],"actor":{"text":"The holder of an environmental permit that was running on the day arts. 2.3.53 and 2.3.54 of the Code entered into force and that allows excess parking spaces, and the authority that decides on the permit.","evidenceIds":["e7","e8"]},"action":{"text":"As long as the holder has not given up the excess spaces, the holder may ask for an extension that keeps all allowed or excess spaces. When the permit expires, the authority may, at the operator's request, issue a new permit for existing excess spaces that were granted before.","evidenceIds":["e7","e8"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Both routes require payment of the charge of art. 2.3.55 of the Code.","evidenceIds":["e7","e8"]},{"text":"Without prejudice to art. 13ter, § 2, the authority partly refuses the extension for the part of the permit that concerns excess spaces (art. 62, § 6).","evidenceIds":["e17"]},{"text":"With the extension or new-permit application the holder may ask for the derogation of art. 2.3.54, § 4, and then states how many spaces will be used again for the functions of art. 2.3.52, § 3, 3°. The derogation needs sufficient justification. For more than ten additional spaces the application contains an independent assessment of the environmental impact by a registered or recognised person.","evidenceIds":["e10","e11","e14","e15","e16"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Spaces allowed by the derogation of art. 2.3.54, § 4, are not excess spaces, and the duration of the new permit is not limited under § 3 for them.","evidenceIds":["e13","e12"]}],"timing":[{"text":"New permit: when the running permit expires. For excess spaces the Government may limit its duration.","evidenceIds":["e8","e9"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e18"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e19"]}],"quantities":[{"text":"More than ten additional spaces: impact assessment required for the derogation.","evidenceIds":["e15"]}],"limitations":["Archived Justel consolidation of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch text, updated to 28 March 2025. Later amendments were not checked.","Art. 13ter is quoted from the provision of the Code (art. 4.1.1) that inserts it into the ordinance of 5 June 1997 on environmental permits. The consolidated ordinance is not archived, so whether the inserted text still stands unchanged was not verified.","The French wording of art. 13ter, § 3, may describe the moment differently from the Dutch wording quoted here. The French text is not archived; the difference stays unresolved and no reading is chosen.","The grounds that can justify a derogation are listed in art. 2.3.54, § 4, and are not repeated here.","Giving up the spaces: lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6. The yearly charge: lk-478cb13e-325a-4d0c-8934-898d5b272530.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e18"],"note":"Entry into force of the parking chapter of the Code as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4)."}]}
```

## lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17

- inputSha256: `2a5865b6e5aff1d610a2bc32af679d8805dcf5a4506190f4bd4e143957f300e5`
- dependencyDigests: `{}`
- passages: brussels-phytolicence-training-decree-2017-03-31/p-c69e80e0b357dccf5427faa9 (context), brussels-phytolicence-training-decree-2017-03-31/p-88df21327b582f3c6df7a416 (cited), brussels-phytolicence-training-decree-2017-03-31/p-eed7438cc9a2dff968acef61 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17","kind":"deadline","title":"Brussels government decree of 31 March 2017 (phytolicence examination and training), art. 4: the Institute issues the certificate of success for the phytolicence type within 20 working days after the basic examination to a candidate who scored at least 70 %","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-88df21327b582f3c6df7a416","quote":"Wanneer de kandidaat een resultaat van minstens 70% behaalt op het basisexamen, dan levert het Instituut een geldig attest van welslagen af voor het betreffende type fytolicentie, en dit binnen de 20 werkdagen na afloop van het examen."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-88df21327b582f3c6df7a416","quote":"De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"The Institute (Brussels environment administration).","evidenceIds":["e1"]},"action":{"text":"Issue a valid certificate of success for the phytolicence type concerned; the Minister for the environment sets its form and minimum content.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The candidate scored at least 70 % in the basic examination.","evidenceIds":["e1"]}],"timing":[{"text":"Within 20 working days after the end of the examination.","evidenceIds":["e1"]},{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e3"]}],"quantities":[{"text":"Pass mark: at least 70 %.","evidenceIds":["e1"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified.","The certificate of success is not the phytolicence itself; the conditions for the licence are in the royal decree of 19 March 2013 (lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d).","The decree does not define 'working day' in the articles read here; do not compute a date from this record.","Organisation of and admission to the examination: lk-06319986-d9d2-478e-9801-56031a7073cc.","LR5 improvement 2026-12-23: split from lk-12a93317-035f-45da-97e2-b21706992adc. Certificate of success, triggered by the examination result (art. 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12a93317-035f-45da-97e2-b21706992adc","evidenceIds":["e1"],"note":"Certificate of success, triggered by the examination result (art. 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e3"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-478cb13e-325a-4d0c-8934-898d5b272530

- inputSha256: `6ab1f3106354be0107ae603f813d7e1ed0e9374ee4da8e92649fc36f8e824f39`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (cited), brussels-air-climate-energy-code-2013/p-4f38ddc269d0f31c37a106d9 (cited), brussels-air-climate-energy-code-2013/p-0adc82dcd5a69454e34f92e1 (context), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-2959f57087e412cacb45f3bd (context), brussels-air-climate-energy-code-2013/p-7815f896f8bb96b4612a6ecf (cited), brussels-air-climate-energy-code-2013/p-4ae5c5c91d5582b8be0be9b8 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-478cb13e-325a-4d0c-8934-898d5b272530","kind":"financial","title":"CoBrACE arts. 2.3.55, 2.3.56 and 2.3.59: yearly environmental charge per excess parking space, base EUR 450, 350 or 250 by zone, indexed and raised by 10 % a year, doubled or tripled for unlawful spaces","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"Er bestaat een jaarlijkse belasting, \" milieubelasting \" genoemd, verschuldigd door de houders van de milieuvergunningen die,"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"ervoor gekozen hebben één of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"De schuldenaars van de milieubelasting zijn de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° en 2°, en vanaf 1 januari 2022 die bedoeld in artikel 2.3.54, § 1, 3°."},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Indien meerdere personen samen houder zijn van een milieuvergunning, zal de milieubelasting hoofdelijk en ondeelbaar aan elk van hen opgelegd worden."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"a) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° ;"},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"b) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 2° ;"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"c) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 3°."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Die basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar."},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"De milieubelasting voor het eerste volledige jaar waarin één of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Voor de volgende jaren, wordt het basisbedrag jaarlijks met 10 % vermeerderd tijdens de geldigheidsduur van de milieuvergunning waarin de parkeerplaatsen worden toegestaan. Die verhoging wordt van jaar tot jaar gecumuleerd en dat gedurende een periode van 15 jaar."},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"1° voor de gebouwen gelegen in zone A :"},{"id":"e20","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"2° voor de gebouwen gelegen in zone B :"},{"id":"e21","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"3° voor de gebouwen gelegen in zone C :"},{"id":"e22","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"In dat geval, wordt het bedrag ervan verdubbeld."},{"id":"e23","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"alsook voor de vijf verstreken jaren sedert de inwerkingtreding van de taks waarvoor die dienst over bewijselementen beschikt"},{"id":"e24","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"De betaling van de milieubelasting door de overtreder geeft hem niet het recht om de onwettige plaatsen te behouden."},{"id":"e25","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"Indien die plaatsen behouden worden of een nieuwe inbreuk tijdens een daaropvolgend jaar gepleegd wordt, wordt het bedrag van de milieubelasting verdrievoudigd."},{"id":"e26","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e27","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."}],"actor":{"text":"Permit holders who, on an extension or a new permit under art. 13ter, § 2 or § 3, chose to keep one or more excess spaces; and persons who keep or laid out such spaces without a permit or against its conditions.","evidenceIds":["e7","e8"]},"action":{"text":"Owe the yearly charge called 'milieubelasting' for the excess spaces.","evidenceIds":["e7","e8"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Debtors are holders of permits for buildings in zones A and B, and from 1 January 2022 also in zone C. Joint holders are each liable for the whole charge.","evidenceIds":["e11","e12","e19","e20","e21"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Due on 1 January of the year after the decision to extend or renew the permit, and then on 1 January of the year after each anniversary of the extension or new permit.","evidenceIds":["e9","e10"]},{"text":"Unlawful spaces: the charge is entered for the year in which the breach is found and for the five past years since the charge started for which the inspecting service has evidence.","evidenceIds":["e23"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e26"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e27"]}],"quantities":[{"text":"Base amount per excess space: EUR 450 (zone A), EUR 350 (zone B), EUR 250 (zone C), adjusted every 1 January to the consumer price index of the preceding December.","evidenceIds":["e13","e14","e15","e19","e20","e21","e16"]},{"text":"First full year: base amount times the number of excess spaces. In later years the base amount rises by 10 % a year, cumulatively, for 15 years while the permit that allows the spaces is valid.","evidenceIds":["e17","e18"]},{"text":"Unlawful spaces: the amount is doubled, and tripled if the spaces are kept or a new breach occurs in a later year. Paying does not give a right to keep them.","evidenceIds":["e22","e24","e25"]}],"limitations":["Archived Justel consolidation of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch text, updated to 28 March 2025. Later amendments were not checked.","Only the base amounts are given. The indexed amounts for a given year were not looked up, and the text does not show a worked example of how the yearly 10 % and the index are combined; no amount may be computed from this record.","Collection, objections and reductions (arts. 2.3.57, 2.3.58, 2.3.60 and 2.3.61) are not covered, except that giving up spaces reduces the charge (lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6). Keeping spaces: lk-0bbbee60-3d35-464b-b883-64106c39d2f8.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. The yearly charge on excess parking spaces (arts. 2.3.55, 2.3.56 and 2.3.59 of the Code).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e26"],"note":"Entry into force of arts. 2.3.51 to 2.3.61 as shown by Justel; zone C holders owe the charge only from 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"The yearly charge on excess parking spaces (arts. 2.3.55, 2.3.56 and 2.3.59 of the Code)."}]}
```

## lk-548d6bf0-d7a2-4387-b677-1254587288a7

- inputSha256: `20bb14de5ca36fda107a3eac946c20fdcf1700a2bdeb56effaae285dac97b542`
- dependencyDigests: `{}`
- passages: brussels-phytolicence-training-decree-2017-03-31/p-874708e72f4ec2427d98fd3a (context), brussels-phytolicence-training-decree-2017-03-31/p-c69e80e0b357dccf5427faa9 (cited), brussels-phytolicence-training-decree-2017-03-31/p-88df21327b582f3c6df7a416 (context), flemish-lez-annex-gazette-2017-05-09/p-b8cdc3ef80e723c1b20dc955 (context), flemish-lez-annex-gazette-2017-05-09/p-ac447c49f46d5cd9ecf1655d (cited), flemish-lez-annex-gazette-2017-05-09/p-f6c5c56b5ad0e87c27fb7992 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-548d6bf0-d7a2-4387-b677-1254587288a7","kind":"deadline","title":"Brussels government decree of 31 March 2017 (phytolicence examination and training), art. 3, § 2, second paragraph: within 10 working days of receiving the application the Institute issues a registration certificate to each person who wants to take part in a session of the basic examination","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"Binnen de 10 werkdagen na het ontvangen van de aanvraag levert het Instituut een inschrijvingsattest aan elke persoon die wil deelnemen aan een editie van het basisexamen."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"De minister bevoegd voor leefmilieu bepaalt de inhoud en de vorm van dit attest."},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"dans les 10 jours ouvrables suivant la réception de"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"§ 1. De volgende natuurlijke personen worden toegelaten tot het basisexamen :"},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"The Institute (Brussels environment administration).","evidenceIds":["e1"]},"action":{"text":"Issue a registration certificate to each person who wants to take part in a session of the basic examination; the Minister for the environment sets its content and form.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The Institute has received the person's application.","evidenceIds":["e1"]},{"text":"Admission to the examination is a separate rule: art. 3, § 1 lists which natural persons are admitted.","evidenceIds":["e4"]}],"timing":[{"text":"Within 10 working days of receiving the application (Dutch 'werkdagen', French 'jours ouvrables').","evidenceIds":["e1","e3"]},{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e5"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified.","The paragraph says 'each person who wants to take part'. Who is admitted to the examination is set by art. 3, § 1 (lk-06319986-d9d2-478e-9801-56031a7073cc); the text does not say that the registration certificate replaces that admission test. The certificate is neither a certificate of success nor a phytolicence.","The decree does not define 'working day' in the articles read here; do not compute a date from this record.","Who needs a phytolicence, its types, validity and renewal are in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d); the Brussels knowledge requirement is in the ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed). This record does not settle whether a worker needs one.","LR5 improvement 2026-12-23: split from lk-12a93317-035f-45da-97e2-b21706992adc. Registration certificate, triggered by the application (art. 3, § 2, second paragraph).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12a93317-035f-45da-97e2-b21706992adc","evidenceIds":["e1"],"note":"Registration certificate, triggered by the application (art. 3, § 2, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e5"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7

- inputSha256: `ba9047bf5dc54f1a38d2a61b479625a896546d81f09bd84c65a2d5918b9e0329`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-14927676543e80804e3e7051 (context), vat-royal-decree-1-1992/p-6737430bf320608acbe5bc5b (cited), vat-royal-decree-1-1992/p-fcf29c92ca91b2f2e2b0fe6c (cited), vat-royal-decree-1-1992/p-8e340f117f31188450091c88 (context), vat-royal-decree-1-1992/p-e01e5c7df24997a8d99795fe (cited), vat-royal-decree-1-1992/p-399ff3d2e901e953c78d07f0 (cited), vat-royal-decree-2025-12-17/p-fd84332dfad42fd30e11b317 (context), vat-royal-decree-2025-12-17/p-35f808d90113ec6067d56a1d (cited), vat-royal-decree-2025-12-17/p-224d83d3a509d91fbc955463 (context), vat-royal-decree-1-1992/p-0a7f7a2563a5a89ec905d164 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7","kind":"obligation","title":"Royal decree no. 1 on VAT, art. 15, § 4: in the daily receipts book the total receipts are entered day by day per business seat and per rate; receipts from goods priced above EUR 500 per usual unit including VAT (EUR 250 until 9 January 2026) need a separate entry stating the nature of the goods, which a daily global entry may replace if the supporting documents state that nature precisely","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, § 2, 3°, derde lid"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan ([2 500 euro]2), belasting over de toegevoegde waarde inbegrepen."},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"lid bedoelde afzonderlijke inschrijving mag worden vervangen door een dagelijkse globale inschrijving wanneer de verantwoordingsstukken die moeten worden opgesteld, benevens de ontvangst, de aard van de verkochte goederen nauwkeurig vermelden."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"Wanneer de ontvangsten onderworpen zijn aan verschillende tarieven, worden ze per tarief ingeschreven."},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"de Minister van Financiën nochtans van dit voorschrift worden afgeweken door toe te staan dat de ontvangsten worden ingeschreven zonder onderscheid te maken naargelang het belastingtarief"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"Bovendien worden op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de maatstaf van heffing en van de overeenkomstige belasting met betrekking tot de periode"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een dagboek per bedrijfszetel waarin zij de ontvangsten inschrijven met betrekking tot de handelingen waarvoor zij niet verplicht zijn een factuur"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"In afwijking van paragraaf 2, 3°, zijn de belastingplichtigen die genieten van de forfaitaire regeling van artikel 56 van het Wetboek ervan ontheven het bedoelde dagboek te houden."},{"id":"e10","sourceId":"vat-royal-decree-2025-12-17","passageId":"p-35f808d90113ec6067d56a1d","quote":"worden de woorden \"250 EUR\" vervangen door de woorden \"500 euro\"."},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-fcf29c92ca91b2f2e2b0fe6c","quote":"(2)<KB 2025-12-17/06, art. 2, 055; Inwerkingtreding : 10-01-2026>"}],"actor":{"text":"Taxable persons keeping a daily receipts book per business seat for transactions for which no invoice is required and none was issued (art. 14, § 2, 3°).","evidenceIds":["e8"]},"action":{"text":"Enter the total daily receipts day by day per business seat, or register them daily with the electronic cash register of art. 14, § 2, 3°, third paragraph; enter receipts per rate where several rates apply; enter separately, stating the nature of the goods sold, the receipts from goods above the price threshold; at the end of each return period enter per rate the total taxable amount and VAT of the period.","evidenceIds":["e1","e2","e3","e5","e7"]},"conditions":[{"text":"Separate entry: the price of the goods per usual commercial unit, VAT included, is more than EUR 500.","evidenceIds":["e3"]}],"exceptions":[{"text":"The separate entry may be replaced by a daily global entry when the supporting documents that must be drawn up state, besides the receipt, the precise nature of the goods sold (third paragraph).","evidenceIds":["e4"]},{"text":"The Minister of Finance may, in the cases and on the conditions the Minister sets, allow receipts to be entered without distinguishing by rate.","evidenceIds":["e6"]},{"text":"Taxable persons under the flat-rate scheme of art. 56 of the VAT Code need not keep the daily receipts book (art. 14, § 3).","evidenceIds":["e9"]}],"timing":[{"text":"Day by day; period totals at the end of each return period.","evidenceIds":["e1","e7"]},{"text":"The EUR 500 threshold applies from 10 January 2026 (Justel footnote to art. 15); before that date it was EUR 250.","evidenceIds":["e11","e10"]}],"quantities":[{"text":"More than EUR 500 per usual commercial unit, VAT included. A price of exactly EUR 500 is not above the threshold.","evidenceIds":["e3","e10"]}],"limitations":["Source: royal decree no. 1 of 29 December 1992, Justel consolidated Dutch text marked as updated to 31 December 2025. Amendments after that date were not checked, and the French text was not compared.","The royal decree of 17 December 2025 has no separate commencement rule for its art. 2; Justel shows 10 January 2026. The guidance record lk-687789ed-2829-454a-8fe8-2083193b1790 gives the same date.","Supporting documents and form of paper books: lk-fe0bb588-3d85-4855-8405-cecc7ad414fc. Invoice books: lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7.","For Flie: no product rule. Flie's timeline is not a VAT book.","LR5 improvement 2026-12-23: split from lk-3286fe95-48b3-4249-875d-1d57c923554d. Daily receipts book (art. 15, § 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3286fe95-48b3-4249-875d-1d57c923554d","evidenceIds":["e1"],"note":"Daily receipts book (art. 15, § 4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-10","evidenceIds":["e11"],"note":"Start of the EUR 500 threshold (royal decree of 17 December 2025, art. 2) as shown by Justel. Until 9 January 2026 the threshold was EUR 250; the rest of § 4 is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation (updated to 31 December 2025); later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-846e5e0e-67fc-4a53-9eba-8320ae359c37

- inputSha256: `b90e5660e211cc98c9d0faaeca7d878e05d322fbd50722e80be68598f2f35277`
- dependencyDigests: `{}`
- passages: brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (context), brussels-phytolicence-training-decree-2017-03-31/p-7b942d8ef2f499bf175b2c02 (cited), brussels-phytolicence-training-decree-2017-03-31/p-d66bb05626f50432bce7a6c6 (context), brussels-phytolicence-training-decree-2017-03-31/p-a557871ab94d662b4160d69b (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (cited), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-846e5e0e-67fc-4a53-9eba-8320ae359c37","kind":"deadline","title":"Brussels government decree of 31 March 2017 (phytolicence examination and training), art. 9, §§ 1 and 2: a training body with a recognised continuing-training activity issues the continuing-training certificate at the end of the activity, within 20 working days after it, to each participant who attended all of it; no such certificate for persons who followed a doubly recognised module as part of their initial training","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-7b942d8ef2f499bf175b2c02","quote":"§ 1. Elke opleidingsinstelling die een erkende aanvullende opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is gemachtigd om een attest van aanvullende opleiding af te leveren voor hetzelfde type fytolicentie."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-7b942d8ef2f499bf175b2c02","quote":"De opleidingsinstelling levert het genoemde attest af aan het einde van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft bijgewoond, binnen de 20 werkdagen na het einde van de opleidingsactiviteit."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-7b942d8ef2f499bf175b2c02","quote":"§ 2. Indien een module van de basisopleiding ook erkend wordt als aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede lid van voorliggend besluit, dan zal er geen attest van aanvullende opleiding worden afgeleverd aan de personen die de genoemde module gevolgd hebben in het kader van hun basisopleiding."},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"§ 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend"},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut."},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing."},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"A training body that offers a recognised continuing-training activity for a phytolicence type.","evidenceIds":["e1"]},"action":{"text":"Issue the continuing-training certificate for the same phytolicence type at the end of the activity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The activity is recognised for that phytolicence type, and the participant attended the whole activity.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Art. 9, § 2: where a module of the initial training is also recognised as a continuing-training activity (art. 8, § 2, second paragraph), no continuing-training certificate is issued to persons who followed that module as part of their initial training.","evidenceIds":["e3"]},{"text":"Historical exception (art. 19, § 1): a recognition application could, up to and including 31 December 2018, be filed up to 20 working days after the activity. Where it was approved after the activity, the period of art. 9, § 1, second paragraph ran from the Institute's notification of the recognition, not from the end of the activity. This route is closed for applications after 31 December 2018. Activities held between 25 November 2015 and the entry into force of the decree could also be recognised (art. 19, § 2), under the procedure of art. 19, § 1, second paragraph.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Within 20 working days after the end of the activity.","evidenceIds":["e2"]},{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e8"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified.","Art. 19, § 2 refers to the second paragraph of art. 19, § 1 (procedure), not expressly to its third paragraph (later start of the period). Whether the later start also applied to activities held before 19 May 2017 is not settled by the text.","Art. 9, § 3 (read, not claimed here): a training body whose recognised activity treats the Brussels pesticide legislation in depth also issues a certificate of good knowledge of that legislation within 20 working days after the activity.","The decree does not define 'working day' in the articles read here; do not compute a date from this record.","Duration condition for the activity: lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222.","Who needs a phytolicence, its types, validity and renewal are in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d); the Brussels knowledge requirement is in the ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed). This record does not settle whether a worker needs one.","LR5 improvement 2026-12-23: split from lk-95436492-a47d-419d-b285-34ff51bfdea3. Issue of the continuing-training certificate (art. 9, §§ 1 and 2).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-95436492-a47d-419d-b285-34ff51bfdea3","evidenceIds":["e1"],"note":"Issue of the continuing-training certificate (art. 9, §§ 1 and 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e8"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222

- inputSha256: `886869581c7c47cf5a64065cc48817980c954c2d8acc61e8d270fd3e5e591981`
- dependencyDigests: `{}`
- passages: brussels-phytolicence-training-decree-2017-03-31/p-8eb81eccb9cea10ef83fe3c7 (context), brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (cited), brussels-phytolicence-training-decree-2017-03-31/p-7b942d8ef2f499bf175b2c02 (context), flemish-lez-annex-gazette-2017-05-09/p-50006472d4a0b7825e6fbcf0 (context), flemish-lez-annex-gazette-2017-05-09/p-c09771de859b43a1d18bf4c3 (cited), flemish-lez-annex-gazette-2017-05-09/p-905cd498eaf74c25dfce5462 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222","kind":"threshold","title":"Brussels government decree of 31 March 2017 (phytolicence examination and training), art. 8, § 1, 4°: a continuing-training activity lasts at least 3 hours; for an activity of more than one full day it must be examined whether it counts as one activity or as several separate ones","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-75afc7f5ea0733a8392447ae","quote":"Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de volgende voorwaarden beantwoorden :"},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-75afc7f5ea0733a8392447ae","quote":"4° ze duurt minstens 3 duur."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-75afc7f5ea0733a8392447ae","quote":"Een activiteit die langer dan een volledige dag in beslag neemt, zoals een colloquium, een congres of een stage, moet onderzocht worden op de mogelijkheid om ze te beschouwen als een enkele activiteit dan wel als meerdere afzonderlijke activiteiten;"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c09771de859b43a1d18bf4c3","quote":"4° elle dure un minimum de 3 heures."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"The continuing-training activity that a training body organises for a phytolicence type; the text does not name who carries out the examination of longer activities.","evidenceIds":["e1","e3"]},"action":{"text":"The activity must last at least 3 hours. An activity that takes more than one full day, such as a colloquium, congress or traineeship, must be examined on whether it can be regarded as a single activity or as several separate activities.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e5"]}],"quantities":[{"text":"At least 3 hours. The French text reads '3 heures'; the Dutch text reads 'minstens 3 duur', where the unit is evidently missing.","evidenceIds":["e2","e4"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified.","This is one of the eight cumulative conditions of art. 8, § 1. The others (place and art. 16 of the ordinance of 20 June 2013, aim, form, subjects, facilities and teachers, pedagogical coordinator, annex II, part C) were read but are not restated. Recognition itself follows arts. 10 to 12.","Certificate for participants: lk-846e5e0e-67fc-4a53-9eba-8320ae359c37.","LR5 improvement 2026-12-23: split from lk-95436492-a47d-419d-b285-34ff51bfdea3. Duration condition for the activity (art. 8, § 1, 4°).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-95436492-a47d-419d-b285-34ff51bfdea3","evidenceIds":["e1"],"note":"Duration condition for the activity (art. 8, § 1, 4°)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e5"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7

- inputSha256: `b3fc7088031601d76fc9e86c4508769e584c87317a2466888c09f2c153f4821d`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-14927676543e80804e3e7051 (context), vat-royal-decree-1-1992/p-6737430bf320608acbe5bc5b (cited), vat-royal-decree-1-1992/p-fcf29c92ca91b2f2e2b0fe6c (cited), vat-royal-decree-1-1992/p-8e340f117f31188450091c88 (context), vat-royal-decree-1-1992/p-e01e5c7df24997a8d99795fe (cited), vat-royal-decree-1-1992/p-399ff3d2e901e953c78d07f0 (cited), vat-royal-decree-1-1992/p-0a7f7a2563a5a89ec905d164 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7","kind":"obligation","title":"Royal decree no. 1 on VAT, art. 15, § 3: entries in the books of incoming and outgoing invoices (and the book of art. 14, §§ 5 and 6) show at least the number, date, counterparty, taxable amount and VAT, the price where not taxable, and a breakdown for the VAT returns with period totals per return box","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"bedoelde boeken moeten inzonderheid bestaan uit :"},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"a) het volgnummer toegekend aan de factuur of aan het stuk;"},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"b) de datum van de factuur of van het stuk;"},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"c) de naam of de maatschappelijke benaming van de medecontractant;"},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"d) per factuur of per stuk en, indien nodig per tarief, de maatstaf van heffing en het bedrag van de overeenkomstige belasting;"},{"id":"e6","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"e) de prijs van de handeling wanneer deze niet belastbaar is;"},{"id":"e7","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"(f) een uitsplitsing met het oog op het invullen van de"},{"id":"e8","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"evenals op het einde van elke aangifteperiode, per rooster van de aangifte, het totaalbedrag van de periode"},{"id":"e9","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"§ 3. De inschrijvingen in de [1 in het artikel 14, § 2, 1° en 2° en §§ 5 en 6]1"},{"id":"e10","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"1° een boek voor inkomende facturen"},{"id":"e11","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"een boek voor uitgaande facturen"},{"id":"e12","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"een boek houden waarin zij de facturen en de stukken met betrekking tot hun activiteit inschrijven"},{"id":"e13","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"§ 6. De niet-belastingplichtige rechtspersonen moeten het boek bedoeld in § 5 houden."},{"id":"e14","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"De in artikel 56ter van het Wetboek bedoelde belastingplichtigen zijn ervan ontheven de in paragraaf 2, 1° en 2°, bedoelde boeken te houden"},{"id":"e15","sourceId":"vat-royal-decree-1-1992","passageId":"p-fcf29c92ca91b2f2e2b0fe6c","quote":"(1)<KB 2022-12-13/02, art. 2, 050; Inwerkingtreding : 01-01-2023>"},{"id":"e16","sourceId":"vat-royal-decree-1-1992","passageId":"p-399ff3d2e901e953c78d07f0","quote":"bewaren volgens een ononderbroken reeks volgnummers die zij eraan toekennen bij hun ontvangst, hun uitreiking of het opmaken ervan, en wanneer zij het in paragraaf 5 bedoelde boek houden."}],"actor":{"text":"Persons keeping the book of incoming invoices or the book of outgoing invoices (art. 14, § 2, 1° and 2°), or the single book of art. 14, §§ 5 and 6 (certain exempt taxable persons, farmers under the special scheme, and non-taxable legal persons).","evidenceIds":["e9","e10","e11","e12","e13"]},"action":{"text":"Enter in particular: a) the sequence number given to the invoice or document; b) its date; c) the name or company name of the counterparty; d) per invoice or document and, if needed, per rate, the taxable amount and the corresponding VAT; e) the price of the transaction where it is not taxable; f) a breakdown for completing the returns and, at the end of each return period, the period total per box of the return.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"Taxable persons under art. 56ter of the VAT Code need not keep the two invoice books if they keep the invoices and documents in an unbroken numbered series and keep the book of art. 14, § 5.","evidenceIds":["e14","e16"]}],"timing":[{"text":"Period totals: at the end of each return period.","evidenceIds":["e8"]},{"text":"The present wording applies from 1 January 2023.","evidenceIds":["e15"]}],"limitations":["Source: royal decree no. 1 of 29 December 1992, Justel consolidated Dutch text marked as updated to 31 December 2025. Amendments after that date were not checked, and the French text was not compared.","'Inzonderheid' (in particular) introduces the list, so it is a minimum. The exception for art. 56ter has its full conditions in art. 14, § 4.","Supporting documents and form of paper books: lk-fe0bb588-3d85-4855-8405-cecc7ad414fc. Daily receipts book: lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7.","For Flie: no product rule. Flie's timeline is not a VAT book.","LR5 improvement 2026-12-23: split from lk-3286fe95-48b3-4249-875d-1d57c923554d. Content of entries in the invoice books (art. 15, § 3).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3286fe95-48b3-4249-875d-1d57c923554d","evidenceIds":["e1"],"note":"Content of entries in the invoice books (art. 15, § 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e15"],"note":"Start of the present list of books in art. 15, § 3. The items to be entered are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation (updated to 31 December 2025); later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a

- inputSha256: `3b9c43c3475f56286c2b5fe2e402a1a3f10d8a1457cccd51eadb5e41fa3b6788`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-31293cb56a0fcef6f956d237 (context), flemish-lez-annex-gazette-2017-05-09/p-a6ab8d4e1896a9e6a5f322a3 (cited), flemish-lez-annex-gazette-2017-05-09/p-50006472d4a0b7825e6fbcf0 (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, art. 7: a training body with a recognised initial training for a phytolicence type issues the initial-training certificate only to participants who attended all lessons (P1 and NP) or at least 80 % of theory and all practical lessons (P2 and P3); the certificate is issued within 20 days (Dutch text) or 20 working days (French text) after the training, is valid for 3 years from issue and allows two attempts at the basic examination","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Art. 7. Elke opleidingsinstelling met een erkende basisopleiding"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"1° tijdens alle lessen indien het gaat om een basisopleiding"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"2° tijdens minstens 80% van de theorielessen en tijdens alle"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"praktijklessen, indien het gaat om een basisopleiding betref-"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"na voltooiing van de opleiding."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"datum van afgifte en laat de houder toe om twee maal het basisexamen"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"L’attestation de formation initiale est délivrée dans les 20 jours"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"ouvrables de la fin de la formation."},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"A training body with a recognised initial training for a phytolicence type.","evidenceIds":["e1"]},"action":{"text":"Issue the initial-training certificate for the same type to participants who met the attendance requirement.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Attendance of all lessons for an initial training for P1 ('Assistant professional use') or NP ('Advice/distribution of non-professional products'); at least 80 % of theory lessons and all practical lessons for P2 ('Professional use') or P3 ('Advice/distribution').","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Issue period, unresolved language difference: the Dutch text says 'binnen de 20 dagen na voltooiing van de opleiding' (20 days); the French text says 'dans les 20 jours ouvrables de la fin de la formation' (20 working days). Both language versions are official; neither reading is chosen here, and no deadline may be computed from this record.","evidenceIds":["e5","e6","e9","e10"]},{"text":"The certificate is valid for 3 years from the date of issue and allows the holder to take the basic examination twice.","evidenceIds":["e7","e8"]},{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e11"]}],"quantities":[{"text":"80 % attendance of theory lessons for P2 and P3; validity 3 years; two examination attempts.","evidenceIds":["e3","e7","e8"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified. The two-column Gazette text is quoted in Dutch, and in French for the issue period.","Who needs a phytolicence, its types, validity and renewal are in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d); the Brussels knowledge requirement is in the ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed). This record does not settle whether a worker needs one.","The Dutch and French texts differ on the issue period (20 days against 20 working days). No erratum or authoritative reading that resolves this was found in the archived sources. The duty rests on the training body and changes no Flie behaviour; under D-047877e9 both readings are recorded without a default. If Flie ever tracks it, the company's administrator provides the value it applies and both readings stay visible.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the initial-training certificate rules of art. 7."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e11"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"},"authorityType":"LEGISLATION"}
```

## lk-fe0bb588-3d85-4855-8405-cecc7ad414fc

- inputSha256: `b0b7cfd68d1470b5b36caca8fc6f8a873c6b92b86df5fc04550425fe6006f01c`
- dependencyDigests: `{}`
- passages: vat-royal-decree-1-1992/p-14927676543e80804e3e7051 (context), vat-royal-decree-1-1992/p-6737430bf320608acbe5bc5b (cited), vat-royal-decree-1-1992/p-fcf29c92ca91b2f2e2b0fe6c (cited), vat-royal-decree-1-1992/p-8e340f117f31188450091c88 (context), vat-royal-decree-1-1992/p-e01e5c7df24997a8d99795fe (cited), vat-royal-decree-1-1992/p-399ff3d2e901e953c78d07f0 (context), vat-royal-decree-1-1992/p-0a7f7a2563a5a89ec905d164 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe0bb588-3d85-4855-8405-cecc7ad414fc","kind":"obligation","title":"Royal decree no. 1 on VAT, art. 15, § 2: entries in the VAT accounts rest on dated supporting documents of which an original or a duplicate is kept; entries in paper books are made without delay, in date order and without blanks, a corrected entry stays legible, and sheet totals are carried forward","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"De inschrijvingen met betrekking tot de boekhouding moeten zijn gesteund op verantwoording en die gedateerd zijn en waarvan, naargelang het geval, een origineel exemplaar of een dubbel dient te worden bewaard."},{"id":"e2","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"In geval van de toepassing van artikel 14, § 2, 3°, derde lid, zullen de kastickets geregistreerd in het elektronisch kasregister deze verantwoordingsstukken vormen."},{"id":"e3","sourceId":"vat-royal-decree-1-1992","passageId":"p-6737430bf320608acbe5bc5b","quote":"gehouden in papieren vorm]1 worden zonder uitstel, in volgorde van de data, zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven; de totalen van elk blad worden overgedragen bovenaan op het volgend blad."},{"id":"e4","sourceId":"vat-royal-decree-1-1992","passageId":"p-e01e5c7df24997a8d99795fe","quote":"De belastingplichtigen moeten een aan de omvang van hun activiteiten aangepaste boekhouding voeren om de belasting over de toegevoegde waarde te kunnen toepassen en controleren."},{"id":"e5","sourceId":"vat-royal-decree-1-1992","passageId":"p-fcf29c92ca91b2f2e2b0fe6c","quote":"(1)<KB 2022-12-13/02, art. 2, 050; Inwerkingtreding : 01-01-2023>"}],"actor":{"text":"Taxable persons, who must keep accounts suited to the size of their activities (art. 14, § 1).","evidenceIds":["e4"]},"action":{"text":"Base entries in the accounts on dated supporting documents and keep, as the case may be, an original or a duplicate of each.","evidenceIds":["e1"]},"conditions":[{"text":"Books kept on paper: enter without delay, in date order, without any blank space or gap; on correction the original entry must stay legible; carry the totals of each sheet forward to the top of the next one.","evidenceIds":["e3"]},{"text":"Where the taxable person uses the electronic cash register of art. 14, § 2, 3°, third paragraph, the cash tickets registered in it are these supporting documents.","evidenceIds":["e2"]}],"timing":[{"text":"Paper books: without delay and in date order.","evidenceIds":["e3"]},{"text":"The present wording applies from 1 January 2023.","evidenceIds":["e5"]}],"limitations":["Source: royal decree no. 1 of 29 December 1992, Justel consolidated Dutch text marked as updated to 31 December 2025. Amendments after that date were not checked, and the French text was not compared.","The rules on date order, blanks, legible corrections and carrying totals forward are written for books kept on paper. This paragraph does not state them for electronic books. Numbering and identification of books (art. 15, § 1) are not claimed here. How long documents are kept is outside this article.","Content of the invoice books: lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7. Daily receipts book: lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7.","For Flie: no product rule. Flie's timeline is not a VAT book.","LR5 improvement 2026-12-23: split from lk-3286fe95-48b3-4249-875d-1d57c923554d. Supporting documents and the form of paper books (art. 15, § 2).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3286fe95-48b3-4249-875d-1d57c923554d","evidenceIds":["e1"],"note":"Supporting documents and the form of paper books (art. 15, § 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Start of the present wording of art. 15, § 2 (cash-register tickets, books on paper). Earlier versions of the paragraph existed before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation (updated to 31 December 2025); later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-phytolicence-training-decree-2017-03-31 p-874708e72f4ec2427d98fd3a (context by lk-06319986-d9d2-478e-9801-56031a7073cc, lk-548d6bf0-d7a2-4387-b677-1254587288a7)

```text
Art. 2. In de uitoefening van de opdrachten waar voorliggend besluit in voorziet, wordt het Instituut vertegenwoordigd door zijn leidend ambtenaar en adjunct-leidend ambtenaar.
HOOFDSTUK II. - Het basisexamen
```

### brussels-phytolicence-training-decree-2017-03-31 p-c69e80e0b357dccf5427faa9 (cited by lk-06319986-d9d2-478e-9801-56031a7073cc, lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17, lk-548d6bf0-d7a2-4387-b677-1254587288a7)

```text
Art. 3. § 1. De volgende natuurlijke personen worden toegelaten tot het basisexamen :
1° zij die het voor de eerste maal afleggen zonder de bijhorende basisopleiding te hebben gevolgd; of
2° zij die in het bezit zijn van een geldig attest van basisopleiding voor hetzelfde type fytolicentie.
§ 2. Het Instituut richt het basisexamen voor elk type fytolicentie in als volgt :
1° het gaat door in een aangepaste voorziening;
2° het omvat een schriftelijke proef die alle stof bestrijkt die aan bod komt in de basisopleiding, evenredig met het opleidingsprogramma zoals opgenomen in artikel 5, § 2 van voorliggend besluit, door de vragen betreffende de beroepspraktijk sterker te laten doorwegen;
3° het vindt minstens een keer per jaar plaats voor elk type fytolicentie.
Binnen de 10 werkdagen na het ontvangen van de aanvraag levert het Instituut een inschrijvingsattest aan elke persoon die wil deelnemen aan een editie van het basisexamen. De minister bevoegd voor leefmilieu bepaalt de inhoud en de vorm van dit attest.
```

### brussels-phytolicence-training-decree-2017-03-31 p-88df21327b582f3c6df7a416 (cited by lk-06319986-d9d2-478e-9801-56031a7073cc, lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17, lk-548d6bf0-d7a2-4387-b677-1254587288a7)

```text
Art. 4. Wanneer de kandidaat een resultaat van minstens 70% behaalt op het basisexamen, dan levert het Instituut een geldig attest van welslagen af voor het betreffende type fytolicentie, en dit binnen de 20 werkdagen na afloop van het examen.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
HOOFDSTUK III. - Basis- en aanvullende opleidingen
Deel 1. - Het opleidingsprogramma
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-06319986-d9d2-478e-9801-56031a7073cc, lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17, lk-548d6bf0-d7a2-4387-b677-1254587288a7, lk-846e5e0e-67fc-4a53-9eba-8320ae359c37, lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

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
Dossiernummer : 2017033118
Naar boven
Naar boven
```

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-06319986-d9d2-478e-9801-56031a7073cc, lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17, lk-548d6bf0-d7a2-4387-b677-1254587288a7, lk-846e5e0e-67fc-4a53-9eba-8320ae359c37, lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Titel
2017011564
31 MAART 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 9 mei 2017
Nummer: 2017011564
bladzijde: 55593
Dossiernummer: 2017-03-31/18
Inwerkingtreding : 19 mei 2017
Deze tekst wijzigt de volgende tekst:
2013031469
```

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-06319986-d9d2-478e-9801-56031a7073cc, lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17, lk-548d6bf0-d7a2-4387-b677-1254587288a7, lk-846e5e0e-67fc-4a53-9eba-8320ae359c37, lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.51. Met het oog op de toepassing van dit hoofdstuk, verstaat men onder :
1° " Aanvraag " : een aanvraag om milieuvergunning in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, een aanvraag om milieucertificaat in de zin van artikel 8 van dezelfde ordonnantie of een aanvraag tot verlenging van een milieuvergunning in de zin van artikel 62 van dezelfde ordonnantie;
2° " Aanvrager " : elke publieke of privépersoon die een aanvraag indient;
3° " Parkeerplaats " : een plaats buiten de openbare weg voor het stationeren van een autovoertuig op twee tot vier wielen en waarvan de toegang voorbehouden is aan sommige gebruikers, in tegenstelling tot de openbare parking;
4° " Overtollige parkeerplaats " : een parkeerplaats zoals gedefinieerd in punt 3° die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;
5° " Woning " : geheel van lokalen bestemd voor bewoning, die samen een wooneenheid vormen;
6° " Parking " : elke ingedeelde inrichting in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen die parkeerplaatsen of overtollige parkeerplaatsen behelst in de zin van punten 3° en 4° van onderhavig artikel;
7° " Openbare parking " : elke parking die, gratis of tegen betaling, toegankelijk is voor het publiek en die voldoet aan de voorwaarden van de ordonnantie van 22 januari 2009 houdende de organisatie van het parkeerbeleid en de oprichting van het Brussels Hoofdstedelijk Parkeeragentschap, of als dusdanig erkend is in de milieuvergunning waaraan ze onderworpen is, met inbegrip van die welke aan het Gewest of elke andere publiekrechtelijke rechtspersoon toebehoren, met inbegrip van de transitparkings;
8° " Milieuvergunning " of " milieucertificaat " : de vergunning of het certificaat uitgereikt met toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
9° " Vloeroppervlakte " : som van de overdekte vloeren met een vrije hoogte van minstens 2,20 meter in alle lokalen, met uitsluiting van de lokalen gelegen onder het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn;
10° " Dienstvoertuig " : voertuig bestemd voor leveringen of diensten of een ander voertuig nodig voor de technische activiteiten van een onderneming, met uitsluiting van dienstwagens met chauffeur en van de ter beschikking van het personeel gestelde wagens, zoals de bedrijfswagens.
Afdeling 2. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.52.§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°.
§ 2. Het aantal toegestane parkeerplaatsen in een parking wordt bepaald volgens de regels waarin voorzien in de artikelen 2.3.53 en 2.3.54 rekening houdend met :
- enerzijds, de bereikbaarheidszone gedefinieerd in artikel 2.3.53 waarin het gebouw of deel van het gebouw gelegen is dat de inrichting moet bedienen waarvoor een milieuvergunning, een milieucertificaat of een verlenging van milieuvergunning wordt aangevraagd;
- en anderzijds, de vloeroppervlakte van dat gebouw of deel van gebouw.
§ 3. Die bepalingen zijn echter niet van toepassing :
1° op de parkeerplaatsen bestemd voor een woonfunctie;
2° op de parkeerplaatsen die fungeren als publieke parking;
3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen. Al deze begrippen moeten worden verstaan in de zin van het Gewestelijk Bestemmingsplan;
4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1° van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst. In voorkomend geval, zal de aanvrager, in zijn aanvraag, het aantal parkeerplaatsen vermelden die voor deze functies gebruikt moeten worden.
De Regering kan een begeleidingsdienst aanstellen voor aanvragers die al hun parkeerplaatsen of een deel daarvan wensen te herbestemmen als parkeerplaatsen bestemd voor een woonfunctie, openbare parking in de zin van artikel 2.3.51, 7° of andere bestemmingen dan parkeerplaatsen voor voertuigen.
Om de vergunningsaanvrager te garanderen dat hij zich slechts tot één instantie moet richten tijdens de aanvraagprocedure van de milieuvergunning, zal [1 Leefmilieu Brussel]1 de contactinstantie voor de aanvrager zijn voor alles wat die milieuvergunning betreft (van de aanvraag van de vergunning tot de aflevering ervan). Deze opdracht zal worden uitgevoerd met de steun van het Parkeeragentschap voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parking ".
Na de aflevering van de vergunning zal het Parkeeragentschap de taak hebben om voor de milieuvergunningshouder de instantie te worden voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parkings " (eventuele bijstand, controle van de naleving van de voorwaarden verbonden aan de toekenning van het label " openbaar gebouw ", bijwerking van het kadaster, eventuele exploitatie van plaatsen enz.).
Op verzoek van de milieuvergunningshouder zal het Parkeeragentschap het beheer van de overtollige parkeerplaatsen in de zin van artikel 2.3.51,4° met een herbestemming als openbare parking in de zin van artikel 2.3.51, 7° op zich kunnen nemen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
Afdeling 3. - Aantal toegestane parkeerplaatsen
```

### brussels-air-climate-energy-code-2013 p-96c25bc039f1a61bd5adcbd2 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.53. § 1. Met het oog op de toepassing van de bepalingen van onderhavig hoofdstuk, wordt het gewestelijk grondgebied opgedeeld in drie zones op grond van de bereikbaarheid met het openbaar vervoer :
1° zone A, met een zeer goede bediening door het openbaar vervoer;
2° zone B, met een goede bediening door het openbaar vervoer;
3° zone C, met een matige bediening door het openbaar vervoer.
§ 2. Zone A omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 500 meter van een IC/IR-spoorwegstation waar, op weekdagen, beide richtingen samengeteld, minstens tien reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand van minder dan 400 meter :
- van een metrostation waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig metrostellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een premetrostation, vanaf het Zuidstation tot en met het Noordstation, waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig tramstellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag.
§ 3. Zone B omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 400 meter :
- van een spoorwegstation of -halte die niet bedoeld is in § 2 en waar, op weekdagen, beide richtingen samengeteld, minstens zes reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een metrostation dat niet wordt bedoeld in § 2;
- of van een premetrostation dat niet wordt bedoeld in § 2;
- of van een tramhalte voor zover deze op weekdagen bediend wordt, beide richtingen samengeteld, door minstens vijftien tramstellen per uur, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand tussen 500 meter en 800 meter van een spoorwegstation dat wordt bedoeld in § 2, 1° ;
3° op een wandelafstand tussen 400 meter en 700 meter van een metro- of een premetrostation dat wordt bedoeld in § 2, 2°.
§ 4. Zone C omvat de terreinen grenzend aan de wegen of delen van wegen die niet vallen onder de zones bepaald in § 2 en § 3.
§ 5. De volgende regels zijn van toepassing op de bereikbaarheidszones bedoeld in § 1 tot 4 :
1° de afstanden worden berekend vanaf de as van de weg;
```

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.50. § 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest één of meer van de volgende activiteiten uitoefenen :
1° een taxidienst;
2° een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3° een toeristische busdienst.
§ 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens § 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5° " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
§ 2. In artikel 18, § 2, 3° van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
§ 3. In artikel 37, 4° worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
§ 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.
Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, § 3, punt 4°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
De gevolgen van die verzaking zijn definitief en onherroepbaar.
De verzaking wordt betekend overeenkomstig artikel 7bis.
§ 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt.
§ 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in § 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan.
§ 4. De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.
In voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
In zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel. ".
§ 5. Aan artikel 18, § 2, van dezelfde ordonnantie, zoals gewijzigd door de ordonnantie van 7 juni 2007, wordt het volgende punt toegevoegd :
" 5° in voorkomend geval, de vermelding van een afwijkingsaanvraag krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en energiebeheersing alsook van de redenen die tot staving ervan worden ingeroepen; ".
Punten 5°, 6° en 7° van deze bepaling worden respectievelijk punten 6°, 7° en 8°.
§ 6. Aan artikel 26, eerste lid van dezelfde ordonnantie, wordt het volgende punt toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
§ 7. Artikel 37 van dezelfde ordonnantie wordt als volgt gewijzigd.
a) Aan het tweede lid wordt de volgende bepaling toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
b) Er wordt een nieuw derde lid toegevoegd dat als volgt luidt : " Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het in het vorige lid bedoelde effectenrapport worden opgemaakt door een daartoe erkende persoon. ".
```

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Het huidige derde lid wordt het vierde lid.
§ 8. Aan artikel 48, § 1, van dezelfde ordonnantie wordt een nieuw tweede lid toegevoegd dat als volgt luidt :
" Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon. Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het effectenrapport worden opgesteld door een te dien einde geregistreerd of erkend persoon. Dat effectenrapport bevat een gedetailleerde en nauwkeurige beschrijving van de redenen die deze afwijking rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. ".
Het huidige tweede lid wordt het derde lid.
§ 9. Artikel 62 van dezelfde ordonnantie wordt als volgt gewijzigd.
§ 3, eerste lid, wordt als volgt aangevuld :
" 4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon. ".
De tweede zin van § 6, eerste lid, wordt als volgt aangevuld : " en zich, in voorkomend geval, uitspreken over de rechtvaardiging van het aantal parkeerplaatsen toegestaan in toepassing van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing in afwijking van artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van datzelfde Wetboek. ".
§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : " Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. ".
De tweede zin van § 6, tweede lid (nieuw derde lid) wordt als volgt aangevuld :
" In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, § 2. ".
HOOFDSTUK 2. - Wijzigingen van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu
```

### brussels-air-climate-energy-code-2013 p-5ec4ac65c5f1e8d077a3f5cf (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
2° in het bijzondere geval van een ingesloten terrein geldt de regeling van het terrein dat dit ingesloten terrein de voornaamste voetgangerstoegang verschaft tot de openbare weg;
3° de afstanden worden berekend vanaf de as van de weg die het dichtst ligt bij elke toegang tot een spoorweghalte of -station, tot een metro-, premetro- of tramstation zoals bedoeld in § 2 en § 3;
§ 6. In het geval van gebouwen met meerdere ingangen die uitgeven op verschillende wegen, wordt de regeling van de meest restrictieve zone toegepast.
§ 7. De Regering maakt en publiceert om de twee jaar een kaart die door het Ministerie van het Brussels Hoofdstedelijk Gewest wordt bijgewerkt.
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.54. § 1. Onverminderd § 4 van onderhavig artikel, laat een milieucertificaat, een milieuvergunning of een verlenging van milieuvergunning maximum het volgend aantal parkeerplaatsen bij gebouwen of delen van gebouwen toe :
1° voor de gebouwen gelegen in zone A : 2 parkeerplaatsen voor de eerste schijf van 250 m2 vloeroppervlakte plus 1 parkeerplaats per bijkomende schijf van 200 m2 vloeroppervlakte;
2° voor de gebouwen gelegen in zone B : 1 parkeerplaats per schijf van 100 m2 vloeroppervlakte;
3° voor de gebouwen gelegen in zone C : 1 parkeerplaats per schijf van 60 m2 vloeroppervlakte.
§ 2. Het aantal toegestane parkeerplaatsen dat overeenkomstig de vorige paragraaf wordt bepaald, wordt naar de hogere eenheid afgerond.
§ 3. Het aantal toegestane parkeerplaatsen wordt bepaald rekening houdend met het gebied waarin het gebouw of deel van het gebouw zich bevindt op het ogenblik dat de vergunningsaanvraag wordt ingediend. De wijziging van de gebieden in de loop van de daaropvolgende jaren doet geen afbreuk aan de geldigheid van de lopende milieuvergunning.
§ 4. In afwijking van §§ 1 tot 3 van onderhavig artikel, mag de bevoegde overheid, op verzoek van de aanvrager, een milieucertificaat of een milieuvergunning of een verlenging van milieuvergunning uitreiken die een hoger aantal parkeerplaatsen toestaat dan dat wat voortvloeit uit de toepassing van §§ 1 en 3. In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen.
Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is door de noodzaak om over bijkomende plaatsen te beschikken voor de dienstvoertuigen, de bezoekers of de klanten, door de economische of sociale noodwendigheden eigen aan de beoogde activiteit in het gebouw of deel van het gebouw dat door de parking bediend wordt of door zijn beperkte bereikbaarheid gelet op de algemene kenmerken van de zone, gedefinieerd in toepassing van artikel 2.3.53 van onderhavig Wetboek, waarin dat gebouw of deel van gebouw gelegen is.
Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu.
Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon, in overeenstemming met titel 5.
De houders van de erkenning die vereist is om een effectenbeoordeling uit te voeren, worden geacht erkend of geregistreerd te zijn met toepassing van deze bepaling.
De kosten van de effectenbeoordeling vallen ten laste van de aanvrager.
Afdeling 4. - Milieubelasting
```

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.55. § 1. Er bestaat een jaarlijkse belasting, " milieubelasting " genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, § 2 of § 3 van dezelfde ordonnantie, ervoor gekozen hebben één of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben.
§ 2. Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning waarbij de schuldenaar heeft gekozen voor de toepassing van artikel 13ter, § 2 of § 3, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning die aanleiding gaf tot de belasting die in het vorige lid vermeld wordt.
```

### brussels-air-climate-energy-code-2013 p-c0d15aa179e2104c5b1ce900 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1. In artikel 2 van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu worden de volgende wijzigingen aangebracht :
1° punt 4° wordt als volgt vervangen : " 4° het Brussels Wetboek van lucht, klimaat en energiebeheersing ";
2° punt 19° wordt opgeheven;
3° punt 20° wordt opgeheven;
4° punten 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° en 29° worden respectievelijk punten 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° en 27°.
§ 2. In artikel 4 van dezelfde ordonnantie worden de woorden " en van hoofdstuk 1 van titel 2 van boek 2 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing " toegevoegd na de woorden " de wet van 26 maart 1971 op de bescherming van de grondwateren ".
§ 3. In artikel 32, 1°, van dezelfde ordonnantie worden de woorden " de ordonnantie van 25 maart 1999 betreffende de beoordeling en de verbetering van de luchtkwaliteit " vervangen door de woorden " het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing ".
§ 4. Artikel 32, 13°, van dezelfde ordonnantie wordt vervangen als volgt :
" 13° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat de wijziging te betekenen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9 § 2;
b) als architect de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
c) als aangever de verplichtingen opgelegd door artikel 2.2.9, § 4 en artikel 2.2.10, § 6 niet nakomt. ".
§ 5. Artikel 33, 14°, van dezelfde ordonnantie wordt als volgt vervangen :
" 14° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, § 1;
b) als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
c) als architect of aangever respectievelijk het rekenbestand of de EPB-aangifte niet bezorgt in de vormen en binnen de termijnen voorzien in artikel 2.2.11;
d) als de persoon die de verplichtingen volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft;
e) zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
f) zijnde onderworpen aan de verplichting opgelegd in artikel 2.2.14, § 1, 1° deze niet naleeft;
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 4.3.1.§ 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, § 1 zijn niet van toepassing op de aanvragen ingediend vóór de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
§ 2. Artikel 2.2.13, § 2 is van toepassing :
1° op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2° op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
§ 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 § 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
§ 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15° en ingediend vóór de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
§ 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
§ 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, § 1, 2°, § 2, § 4, § 5, § 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, § 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, § 1, 2°, 4.1.2, § 2, 4.1.2, § 4, 4.1.2, § 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1° artikelen 18, §§ 2 tem 5, 25 en 26;
2° artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, § 2 en § 4; 2.2.14, § 1 en § 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, § 3 en 2.2.14, § 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, §§ 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1°)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2°)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene coördinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-eed7438cc9a2dff968acef61 (context by lk-47371b15-8c5c-471f-9bbb-6e3bedd9fb17)

```text
Art. 5. § 1. De opleidingen met betrekking tot de fytolicentie behandelen de stof beschreven in bijlage II van de ordonnantie van 20 juni 2013 en worden opgebouwd in modules, die de volgende onderwerpen behandelen :
1° De wetgeving betreffende het gebruik van pesticiden;
2° De plantkundige, ecologische en fytopathologische elementen;
3° De gevaren en risico's van pesticiden voor de volksgezondheid en voor het leefmilieu;
4° De kennis en het gebruik van pesticiden, inclusief de kennis van de producten, het gebruik van de apparatuur voor de toepassing van pesticiden, de hantering en de opslag van pesticiden alsook het bijhorende afvalbeheer;
5° Het ecologische beheer en de alternatieven voor pesticidegebruik;
6° De geïntegreerde gewasbescherming en bijhorende strategieën.
§ 2. Het opleidingsprogramma voor elk type fytolicentie is opgenomen in bijlage I. Het is gebaseerd op de indeling in themamodules zoals beschreven in paragraaf 1 van dit artikel en bespreekt in detail de materie die behandeld moet worden in elke module, alsook het aantal uren dat eraan gewijd moet worden.
De Regering kan het opleidingsprogramma actualiseren in functie van ontwikkelingen ter zake, in het bijzonder de wetenschappelijke en technische vooruitgang.
§ 3. Voor elk type fytolicentie zal opleidingsmateriaal ontwikkeld worden op basis van het bijhorende opleidingsprogramma. Volgens de bepalingen uit bijlage II, deel A, geldt dat de minister bevoegd voor leefmilieu dat materiaal kan actualiseren.
Deel 2. - De basisopleiding
```

### brussels-air-climate-energy-code-2013 p-4f38ddc269d0f31c37a106d9 (cited by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.56. De schuldenaars van de milieubelasting zijn de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° en 2°, en vanaf 1 januari 2022 die bedoeld in artikel 2.3.54, § 1, 3°. Die houders zijn zowel de natuurlijke als de privaat- of publiekrechtelijke rechtspersonen die de milieuvergunning voor zichzelf gevraagd en verkregen hebben als de overnemers van dergelijke vergunning, voor zover de overname conform artikel 63, § 1, 6°, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen gebeurd is.
Indien meerdere personen samen houder zijn van een milieuvergunning, zal de milieubelasting hoofdelijk en ondeelbaar aan elk van hen opgelegd worden.
Het basisbedrag van de milieubelasting is vastgesteld op :
a) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° ;
b) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 2° ;
c) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 3°.
Die basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar.
De milieubelasting voor het eerste volledige jaar waarin één of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
Voor de volgende jaren, wordt het basisbedrag jaarlijks met 10 % vermeerderd tijdens de geldigheidsduur van de milieuvergunning waarin de parkeerplaatsen worden toegestaan. Die verhoging wordt van jaar tot jaar gecumuleerd en dat gedurende een periode van 15 jaar. De milieubelasting voor deze jaren is gelijk aan het vermeerderde basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
```

### brussels-air-climate-energy-code-2013 p-0adc82dcd5a69454e34f92e1 (context by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.57.De milieubelasting wordt jaarlijks geïnd via een kohier dat op basis van de gegevens van [1 Leefmilieu Brussel]1 opgesteld en uitvoerbaar verklaard wordt.
Deze door [1 Leefmilieu Brussel]1 geleverde gegevens worden ook bezorgd aan het Parkeeragentschap en aan het Ministerie van het Brussels Hoofdstedelijk Gewest.
Het Ministerie van het Brussels Hoofdstedelijk Gewest stuurt elk jaar een aanslagbiljet naar de schuldenaars met vermelding van de indieningstermijn voor de vordering bedoeld in artikel 2.3.60 en de mogelijkheid om een vraag bedoeld in artikel 2.3.61, § 2 in te dienen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-2959f57087e412cacb45f3bd (context by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.58.§ 1. De schuldenaar van de milieubelasting die beslist om de overtollige parkeerplaatsen niet langer te behouden of hun aantal te verminderen overeenkomstig artikel 13ter, § 1, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, deelt dit mee conform artikel 7bis van de vermelde ordonnantie.
[1 Leefmilieu Brussel]1 is gemachtigd om na te gaan of de kennisgeving juist is door bezoeken aan het gebouw of deel van het betrokken gebouw af te leggen.
§ 2. De ingekohierde milieubelasting voor het jaar waarin de kennisgeving bedoeld in § 1 plaatsgevonden heeft, wordt ontheven volgens het aantal nog te verstrijken dagen tussen de kennisgeving en de volgende inkohiering en het aantal geschrapte overtollige parkeerplaatsen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-7815f896f8bb96b4612a6ecf (cited by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.59. § 1. De milieubelasting wordt ook ingekohierd ten laste van hij die parkeerplaatsen behouden of ingericht heeft in overtreding van de voorwaarden van zijn vergunning of zonder vergunning. In dat geval, wordt het bedrag ervan verdubbeld.
De milieubelasting wordt ingekohierd voor het jaar waarin de inbreuk vastgesteld wordt door de bevoegde dienst die toeziet op de naleving van de milieuvergunningen alsook voor de vijf verstreken jaren sedert de inwerkingtreding van de taks waarvoor die dienst over bewijselementen beschikt die aantonen dat de onwettige parkeerplaatsen bestonden. De betaling van de milieubelasting door de overtreder geeft hem niet het recht om de onwettige plaatsen te behouden.
Indien die plaatsen behouden worden of een nieuwe inbreuk tijdens een daaropvolgend jaar gepleegd wordt, wordt het bedrag van de milieubelasting verdrievoudigd.
§ 2. De bevoegde dienst die toeziet op de naleving van de milieuvergunningen verricht de nodige onderzoeken om overtreders van de bepalingen van onderhavig hoofdstuk op te sporen.
De schuldenaars dienen de ambtenaren die daartoe gemandateerd zijn door de Regering toegang te verschaffen tot de gebouwen of delen van gebouwen waarin zich een parking bevindt. Die ambtenaren zijn gemachtigd om processen-verbaal op te maken en aan de schuldenaars mondelinge of schriftelijke uitleg te vragen zonder dat die laatste verplicht kunnen worden om zich te verplaatsen. De Regering regelt de toepassingsregels van onderhavige paragraaf.
```

### brussels-air-climate-energy-code-2013 p-4ae5c5c91d5582b8be0be9b8 (context by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.60. De schuldenaar die een element van de milieubelasting betwist, beschikt over een termijn van zes maanden te rekenen vanaf de derde werkdag na de verzending van het aanslagbiljet om een vordering tegen het Gewest, in de persoon van de Minister-President, in te dienen voor de fiscale kamer van de Rechtbank van eerste aanleg te Brussel in de vormen waarin voorzien door artikel 1385decies van het Gerechtelijk Wetboek.
```

### flemish-lez-annex-gazette-2017-05-09 p-b8cdc3ef80e723c1b20dc955 (context by lk-548d6bf0-d7a2-4387-b677-1254587288a7)

```text
Art. 3. § 1er. L’examen de base est accessible aux personnes physi- Art. 3. § 1. De volgende natuurlijke personen worden toegelaten tot
ques suivantes : het basisexamen :
1° celles qui le présentent pour la première fois, sans avoir suivi la 1° zij die het voor de eerste maal afleggen zonder de bijhorende
formation initiale s’y rapportant; ou basisopleiding te hebben gevolgd; of
2° celles qui sont titulaires de l’attestation de formation initiale 2° zij die in het bezit zijn van een geldig attest van basisopleiding
valable pour le même type de phytolicence. voor hetzelfde type fytolicentie.
```

### flemish-lez-annex-gazette-2017-05-09 p-ac447c49f46d5cd9ecf1655d (cited by lk-548d6bf0-d7a2-4387-b677-1254587288a7)

```text
§ 2. L’Institut organise l’examen de base pour chaque type de § 2. Het Instituut richt het basisexamen voor elk type fytolicentie in
phytolicence de la manière suivante : als volgt :
1° il se déroule dans une infrastructure adaptée; 1° het gaat door in een aangepaste voorziening;
2° il consiste en une épreuve écrite qui couvre l’ensemble de la 2° het omvat een schriftelijke proef die alle stof bestrijkt die aan
matière visée par la formation initiale, de manière proportion- bod komt in de basisopleiding, evenredig met het opleidings-
nelle au programme de formation tel que visé à l’article 5, § 2 du programma zoals opgenomen in artikel 5, § 2 van voorliggend
présent arrêté, en accordant une pondération plus importante besluit, door de vragen betreffende de beroepspraktijk sterker te
aux questions touchant à la pratique professionnelle; laten doorwegen;
3° il a lieu au moins une fois par an pour chaque type de 3° het vindt minstens een keer per jaar plaats voor elk type
phytolicence. fytolicentie.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55595
L’Institut délivre, dans les 10 jours ouvrables suivant la réception de Binnen de 10 werkdagen na het ontvangen van de aanvraag levert
la demande, une attestation d’inscription à toute personne souhaitant het Instituut een inschrijvingsattest aan elke persoon die wil deelnemen
participer à une édition de l’examen de base. Le ministre qui a aan een editie van het basisexamen. De minister bevoegd voor
l’Environnement dans ses attributions détermine le contenu et le format leefmilieu bepaalt de inhoud en de vorm van dit attest.
de cette attestation.
```

### flemish-lez-annex-gazette-2017-05-09 p-f6c5c56b5ad0e87c27fb7992 (context by lk-548d6bf0-d7a2-4387-b677-1254587288a7)

```text
Art. 4. Lorsque le candidat obtient un résultat de minimum 70 % à Art. 4. Wanneer de kandidaat een resultaat van minstens 70%
l’examen de base, l’Institut délivre l’attestation de réussite valable pour behaalt op het basisexamen, dan levert het Instituut een geldig attest
le type de phytolicence concernée dans les 20 jours ouvrables de la fin van welslagen af voor het betreffende type fytolicentie, en dit binnen de
de l’examen. 20 werkdagen na afloop van het examen.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
CHAPITRE III. — Des formations initiales et continues HOOFDSTUK III. — Basis- en aanvullende opleidingen
re
Section 1 . — Du programme de formation Deel 1. — Het opleidingsprogramma
er
```

### vat-royal-decree-1-1992 p-14927676543e80804e3e7051 (context by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
(1)<KB 2009-12-09/10, art. 5, 027; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-12-19/03, art. 19, 033; Inwerkingtreding : 01-01-2013>
(3)<KB 2014-11-27/03, art. 1, 038; Inwerkingtreding : 01-04-2014>
(4)<KB 2015-12-18/13, art. 8, 042; Inwerkingtreding : 07-01-2016>
(5)<KB 2022-12-13/02, art. 1, 050; Inwerkingtreding : 01-01-2023>
(6)<KB 2024-12-15/05, art. 4, 052; Inwerkingtreding : 01-01-2025>
```

### vat-royal-decree-1-1992 p-6737430bf320608acbe5bc5b (cited by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
Art. 15.§ 1. [1 De boeken gehouden in papieren vorm die deel uitmaken van de boekhouding vormen, ieder naargelang zijn oogmerk, een doorlopende reeks; uiterlijk op het tijdstip van gebruik worden zij geïdentificeerd door de precisering van dit oogmerk, hun plaats in deze reeks, de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer. De boeken gehouden door middel van een elektronisch systeem worden geïdentificeerd door de naam of de maatschappelijke benaming van de belastingplichtige, van het lid van de btw-eenheid in de zin van artikel 4, § 2, van het Wetboek of van de niet-belastingplichtige rechtspersoon en zijn in artikel 50 van het Wetboek bedoelde btw-identificatienummer.]1
[1 De boeken bedoeld in artikel 14, gehouden in papieren vorm, mogen worden bijgehouden op losse bladen, met uitzondering van het dagboek van ontvangsten en het centralisatieboek bedoeld in paragraaf 2, 3°, van dit artikel. De losse bladen moeten genummerd worden uiterlijk op het tijdstip waarop deze bladen in gebruik worden genomen.]1
(De bladen van het dagboek van ontvangsten en van het centralisatieboek bedoeld in artikel 14, § 2, 3°, [1 gehouden in papieren vorm,]1 moeten genummerd worden uiterlijk op het tijdstip waarop die boeken in gebruik worden genomen.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
(Het dagboek van ontvangsten dient de handelingen op te nemen verricht tijdens een periode van twaalf maanden.) <KB 2002-02-06/31, art. 3, 017; Inwerkingtreding : 01-04-2002>
§ 2. De inschrijvingen met betrekking tot de boekhouding moeten zijn gesteund op verantwoording en die gedateerd zijn en waarvan, naargelang het geval, een origineel exemplaar of een dubbel dient te worden bewaard.
[1 In geval van de toepassing van artikel 14, § 2, 3°, derde lid, zullen de kastickets geregistreerd in het elektronisch kasregister deze verantwoordingsstukken vormen.]1
De inschrijvingen in de boeken [1 gehouden in papieren vorm]1 worden zonder uitstel, in volgorde van de data, zonder enig wit vlak noch leemte verricht; in geval van verbetering moet de oorspronkelijke inschrijving leesbaar blijven; de totalen van elk blad worden overgedragen bovenaan op het volgend blad.
§ 3. De inschrijvingen in de [1 in het artikel 14, § 2, 1° en 2° en §§ 5 en 6]1, bedoelde boeken moeten inzonderheid bestaan uit :
a) het volgnummer toegekend aan de factuur of aan het stuk;
b) de datum van de factuur of van het stuk;
c) de naam of de maatschappelijke benaming van de medecontractant;
d) per factuur of per stuk en, indien nodig per tarief, de maatstaf van heffing en het bedrag van de overeenkomstige belasting;
e) de prijs van de handeling wanneer deze niet belastbaar is;
(f) een uitsplitsing met het oog op het invullen van de (in de artikelen 53, § 1, eerste lid, 2°), en 53ter, 1°, van het Wetboek bedoelde aangiften, evenals op het einde van elke aangifteperiode, per rooster van de aangifte, het totaalbedrag van de periode(;) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2004-02-16/31, art. 12, 021; Inwerkingtreding : 01-01-2004>
(g) (...)) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> ( Opgeheven) <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002>
§ 4. (Per bedrijfszetel wordt het totale bedrag van de dagontvangsten van dag tot dag ingeschreven in het dagboek van ontvangsten [1 of wordt dagelijks geregistreerd door het gebruik van het elektronisch kasregister bedoeld in artikel 14, § 2, 3°, derde lid]1.) <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
Een afzonderlijke inschrijving met vermelding van de aard van de verkochte goederen is evenwel noodzakelijk voor de ontvangsten die voortkomen van de levering van goederen waarvan de prijs, per in de handel gebruikelijke eenheid, meer bedraagt dan ([2 500 euro]2), belasting over de toegevoegde waarde inbegrepen. <KB 2000-07-20/63, art. 3, 011; Inwerkingtreding : 01-01-2002>
De in het [1 tweede]1 lid bedoelde afzonderlijke inschrijving mag worden vervangen door een dagelijkse globale inschrijving wanneer de verantwoordingsstukken die moeten worden opgesteld, benevens de ontvangst, de aard van de verkochte goederen nauwkeurig vermelden.
Wanneer de ontvangsten onderworpen zijn aan verschillende tarieven, worden ze per tarief ingeschreven. In de gevallen en onder de voorwaarden die zij bepalen, kan door [1 ...]1 de Minister van Financiën nochtans van dit voorschrift worden afgeweken door toe te staan dat de ontvangsten worden ingeschreven zonder onderscheid te maken naargelang het belastingtarief en dat aangepaste methodes worden aangewend voor het uitsplitsen van deze ontvangsten per tarief.
(Bovendien worden op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de maatstaf van heffing en van de overeenkomstige belasting met betrekking tot de periode, (...) (naargelang het geval in het enige dagboek van ontvangsten of in het centralisatieboek) ingeschreven.) <KB 1998-11-26/42, art. 2, 008; Inwerkingtreding : 01-01-1999> <KB 2000-07-20/63, art. 6, 012; Inwerkingtreding : 01-01-2002> <KB 2002-02-06/31, art. 4, 017; Inwerkingtreding : 01-04-2002>
```

### vat-royal-decree-1-1992 p-fcf29c92ca91b2f2e2b0fe6c (cited by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
----------
(1)<KB 2022-12-13/02, art. 2, 050; Inwerkingtreding : 01-01-2023>
(2)<KB 2025-12-17/06, art. 2, 055; Inwerkingtreding : 10-01-2026>
```

### vat-royal-decree-1-1992 p-8e340f117f31188450091c88 (context by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
Art. 13quater. [1 De in artikel 13ter, tweede lid, bedoelde belastingplichtige beschikt over de technische middelen die het mogelijk maken om een gestructureerde elektronische factuur uit te reiken en te ontvangen overeenkomstig artikel 13ter, eerste lid.]1
----------
(1)<Ingevoegd bij KB 2025-07-08/02, art. 3, 054; Inwerkingtreding : 01-01-2026>
Hoofdstuk II. - De boekhouding.
```

### vat-royal-decree-1-1992 p-e01e5c7df24997a8d99795fe (cited by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
Art. 14.§ 1. De belastingplichtigen moeten een aan de omvang van hun activiteiten aangepaste boekhouding voeren om de belasting over de toegevoegde waarde te kunnen toepassen en controleren.
(Voor de BTW-eenheid in de zin van artikel 4, § 2, van het Wetboek, dient ieder lid een dergelijke boekhouding te voeren wat zijn eigen activiteiten betreft.) <KB 2007-05-17/35, art. 10, 025; Inwerkingtreding : 01-04-2007>
§ 2. De boekhouding van de belastingplichtigen, behalve van degenen die uitsluitend handelingen verrichten bedoeld in artikel 8bis van het Wetboek, bevat inzonderheid de volgende boeken :
1° een boek voor inkomende facturen waarin zij aangaande de volgende verrichtingen de facturen en de stukken inschrijven met betrekking tot hun economische activiteit :
- de leveringen van goederen en de diensten;
- de invoeren;
- de intracommunautaire verwervingen van goederen;
- de handelingen bedoeld in de [1 artikelen 12, § 1, eerste lid, 3° en 4°, 19, §§ 2, eerste lid, 1° en 3, [4 ...]4 en 25quater]1 van het Wetboek;
- de te hunnen behoeve verrichte overdrachten bedoeld in artikel 11 van het Wetboek en de handelingen bedoeld in artikel 18, § 3, van het Wetboek;
- de handelingen bedoeld in artikel 10;
2° [1 een boek voor uitgaande facturen waarin zij de facturen, de stukken bedoeld in de artikelen 2, 3, 6 en 11 en die bedoeld in artikel 53, § 3, eerste lid, van het Wetboek inschrijven, evenals de ermee verband houdende verbeterende stukken;]1
3° ([2 een dagboek per bedrijfszetel waarin zij de ontvangsten inschrijven met betrekking tot de handelingen waarvoor zij niet verplicht zijn een factuur of het in artikel 53, § 3, eerste lid van het Wetboek bedoeld stuk uit te reiken en waarvoor zij geen factuur of niet dat stuk hebben uitgereikt.]2
Dit dagboek kan op papier worden gehouden in overeenstemming met de bepalingen van artikel 15, § 1, tweede en derde lid, of op elektronische wijze overeenkomstig de modaliteiten bepaald door [5 ...]5 de Minister van Financiën.
[5 Het gebruik door de belastingplichtigen van een elektronisch kasregister, dat op het einde van elke dagelijkse openingsperiode van elke verkoopinrichting een of meerdere financiële rapporten genereert, met systematische levering aan de klant van een kasticket, voor de digitale registratie van de handelingen uitgevoerd in de bedrijfszetel waarvoor geen factuur moet worden uitgereikt, wordt gelijkgesteld met het voor hun bedrijfszetel digitaal gehouden dagboek van ontvangsten. Het kasticket kan worden geleverd in elektronische of papieren vorm met uitzondering voor de handelingen waarvoor een kasticket door middel van een geregistreerd kassasysteem overeenkomstig artikel 21bis, § 1, eerste lid of een rekening of een ontvangstbewijs bij toepassing van artikel 22 aan de klant moeten worden afgeleverd. Voor deze handelingen moet het kasticket verplicht in papieren vorm worden afgeleverd.
De gegevens van de handelingen uitgevoerd in de bedrijfszetel die in het elektronische kasregister geregistreerd zullen worden, zijn enerzijds deze bedoeld in artikel 15, § 4 en anderzijds de volgende gegevens die in het kasticket opgenomen zijn:
a) de datum van de uitgave;
b) het volgnummer van minimum 4 en maximum 8 posities, genomen in een ononderbroken volgorde van nummers. Deze volgorde kan, volgens de administratieve en technische organisatie van de belastingplichtige gedefinieerd worden bij afzonderlijke kassa, bij een reeks van kassa's in dezelfde vestiging of voor al de kassa's bijeen in dezelfde vestiging;
c) de identificatie van de kassa en van de vestiging indien er meerdere zijn;
d) de referentie van het artikel, het aantal stuks per artikel en het totaalbedrag voor dit aantal stuks, rekening houdend met de geafficheerde prijs (inclusief btw);
e) de kortingen en de terugbetalingen;
```

### vat-royal-decree-1-1992 p-399ff3d2e901e953c78d07f0 (cited by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
f) het verschuldigde totaalbedrag, inclusief btw, door de klant of, bij een terugbetaling, het saldo dat aan de klant moet worden betaald;
g) de laatste acht tekens van de digitale handtekening van de registratie gegenereerd door het beveiligingssysteem.
Een financieel rapport moet door het elektronische kasregister worden gegenereerd op het einde van elke dagelijkse openingsperiode van de verkoopinrichting per toegekende reeks volgnummers als bepaald in paragraaf 2, 3°, vierde lid, b), en minstens de volgende vermeldingen bevatten:
a) de identificatie van de op dit rapport betrekking hebbende kassa('s) en, als er verschillende verkoopinrichtingen zijn, de identificatie van de verkoopinrichting;
b) het precieze tijdstip (datum, uur, minuut) waarop het rapport wordt gegenereerd;
c) het volgnummer van het rapport, genomen uit een ononderbroken reeks;
d) de periode waarop het rapport betrekking heeft;
e) de som van de in paragraaf 2, 3°, vierde lid, d), bedoelde totaalbedragen;
f) het totaalbedrag van de kortingen en teruggegeven bedragen;
g) het totaalbedrag van de netto-omzet, btw inclusief;
h) in het geval de belastingplichtige geen gebruik maakt van de mogelijkheid die hem geboden wordt door artikel 15, § 4, vierde lid, en indien al de vereiste gegevens daartoe reeds berekend werden, een verdeling van het onder g) bedoelde totale bedrag, per afzonderlijk btw-tarief;
i) de laatste acht karakters van de digitale handtekening van de registratie van de laatste uitgevoerde handeling waarop dit verslag betrekking heeft.
De minister van Financiën bepaalt de modaliteiten met betrekking tot de bewaring, de integriteit van de inhoud van de kastickets bedoeld in paragraaf 2, 3°, vierde lid, alsook de modaliteiten van de bewaring van de financiële rapporten bedoeld in paragraaf 2, 3°, vijfde lid.]5
[5 Het dagboek van ontvangsten met betrekking tot de in de bedrijfszetel verrichte handelingen, alsook de verantwoordingsstukken bedoeld in artikel 15, § 2, die erop betrekking hebben met inbegrip van, in voorkomend geval, de in artikel 22 bedoelde dubbels van de rekeningen of van de ontvangstbewijzen of het kasregister bedoeld in paragraaf 2, 3°, derde lid, dienen zich op die bedrijfszetel te bevinden tot het verstrijken van de derde maand volgend op die waarin het genoemd dagboek van ontvangsten werd afgesloten. Indien het dagboek van ontvangsten op elektronische wijze wordt gehouden, dient het binnen voornoemde periode elektronisch toegankelijk te zijn op de bedrijfszetel. Indien een elektronisch kasregister wordt gebruikt, moet dit gedurende bovengenoemde periode op de bedrijfszetel elektronisch toegankelijk zijn.]5
De belastingplichtigen die over meerdere bedrijfszetels beschikken moeten bovendien een centralisatiedagboek bijhouden waarin zij op het einde van elke aangifteperiode, per tarief, het totaalbedrag van de ontvangsten inschrijven van dat tijdvak, ingeschreven in de verschillende dagboeken van ontvangsten. Dit centralisatiedagboek kan op papier worden gehouden in overeenstemming met de bepalingen van artikel 15, § 1, tweede en derde lid, of door middel van geïnformatiseerde systemen overeenkomstig de modaliteiten bepaald door [5 ...]5 de Minister van Financiën.) <KB 2007-01-31/31, art. 1, 023; Inwerkingtreding : 07-02-2007>
§ 3. [3 In afwijking van paragraaf 2, 3°, zijn de belastingplichtigen die genieten van de forfaitaire regeling van artikel 56 van het Wetboek ervan ontheven het bedoelde dagboek te houden.]3
§ 4. [6 De in artikel 56ter van het Wetboek bedoelde belastingplichtigen zijn ervan ontheven de in paragraaf 2, 1° en 2°, bedoelde boeken te houden, wanneer zij de facturen en de stukken of, in voorkomend geval, de dubbels van de door deze bepalingen beoogde facturen en stukken, bewaren volgens een ononderbroken reeks volgnummers die zij eraan toekennen bij hun ontvangst, hun uitreiking of het opmaken ervan, en wanneer zij het in paragraaf 5 bedoelde boek houden.]6
§ 5. [1 In afwijking van § 2 moeten de belastingplichtigen die uitsluitend handelingen verrichten vrijgesteld van de belasting krachtens artikel 44 van het Wetboek waarvoor zij geen recht op aftrek hebben en de belastingplichtigen die van de in artikel 57 van het Wetboek beoogde landbouwregeling genieten, een boek houden waarin zij de facturen en de stukken met betrekking tot hun activiteit inschrijven die de handelingen vaststellen waarvoor zij overeenkomstig artikel 51, §§ 1, 2°, en 2, eerste lid, 1° en 2°, van het Wetboek de belasting verschuldigd zijn, alsook de facturen en de stukken bedoeld in artikel 5, § 2, van het koninklijk besluit nr. 31 met betrekking tot de toepassingsmodaliteiten van de belasting over de toegevoegde waarde ten aanzien van de handelingen verricht door in het buitenland gevestigde belastingplichtigen.]1
§ 6. De niet-belastingplichtige rechtspersonen moeten het boek bedoeld in § 5 houden.
----------
```

### vat-royal-decree-2025-12-17 p-fd84332dfad42fd30e11b317 (context by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7)

```text
Artikel 1. Dit koninklijk besluit voorziet in de gedeeltelijke omzetting van Richtlijn 2006/112/EG van de Raad van 28 november 2006 betreffende het gemeenschappelijke stelsel van belasting over de toegevoegde waarde.
HOOFDSTUK 2. - Vereenvoudigingen inzake het houden van bepaalde btw-registers
```

### vat-royal-decree-2025-12-17 p-35f808d90113ec6067d56a1d (cited by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7)

```text
Art. 2. In artikel 15, § 4, tweede lid, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, gewijzigd bij het koninklijk besluit van 20 juli 2000, worden de woorden "250 EUR" vervangen door de woorden "500 euro".
```

### vat-royal-decree-2025-12-17 p-224d83d3a509d91fbc955463 (context by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7)

```text
Art. 3. Artikel 27 van hetzelfde besluit wordt vervangen als volgt:
"Art. 27. De belastingplichtigen nemen in hun boekhouding de in artikelen 24 en 26 voorgeschreven vermeldingen op. Het opnemen van die vermeldingen geldt als het houden van de in artikelen 23 en 25 bedoelde registers.".
```

### vat-royal-decree-1-1992 p-0a7f7a2563a5a89ec905d164 (context by lk-56b11ba1-2693-472c-b1f0-2b1478bbe8d7, lk-cc43b985-4ed8-4f02-b8c7-d4ff3bfe4fa7, lk-fe0bb588-3d85-4855-8405-cecc7ad414fc)

```text
Art. 16.§ 1. [3 De in België gevestigde belastingplichtigen die in artikel 15, § 2, tweede lid, van het Wetboek bedoelde leveringen van goederen of in artikel 21bis, § 2, 9°, tweede lid, van het Wetboek bedoelde diensten verrichten, delen op elk moment ten behoeve van de ambtenaren van de administratie belast met de belasting over de toegevoegde waarde, per kalenderjaar het totale bedrag mee van hun leveringen van goederen en van hun diensten die in aanmerking komen voor de berekening van de in de artikelen 15, § 2, tweede lid, 3°, en 21bis, § 2, 9°, tweede lid, c), van het Wetboek bedoelde drempels.
Tenzij ze het voorwerp uitmaken van een factuur, worden de handelingen bedoeld in het eerste lid afzonderlijk ingeschreven in het in artikel 14, § 2, eerste lid, 3°, bedoelde dagboek van ontvangsten, met aanduiding van de aard van de verkochte goederen of diensten, de maatstaf van heffing, het bedrag van de verschuldigde belasting en de lidstaat van aankomst van de verzending of het vervoer van de goederen of die waar de ontvanger is gevestigd of zijn woonplaats of gebruikelijke verblijfplaats heeft.]3
§ 2. Voor de toepassing van artikel 53bis, § 1, van het Wetboek geldt de [1 in paragraaf 1]1 bedoelde verplichting eveneens voor de in artikel 25ter, § 1, tweede lid, 2°, van het Wetboek bedoelde belastingplichtigen en niet-belastingplichtige rechtspersonen die niet de in het tweede lid van die bepaling voorziene keuze hebben uitgeoefend, wat betreft het totale bedrag, voor het lopende kalenderjaar, van hun in die bepaling beoogde intracommunautaire verwervingen van goederen.
§ 3. De toepassing van [1 paragrafen 1 en 2]1 kan worden geregeld door of vanwege de Minister van Financiën wanneer zij dit noodzakelijk achten om de toepassing van de belasting en het toezicht op de juiste heffing ervan te verzekeren.
----------
(1)<KB 2012-12-19/03, art. 20, 033; Inwerkingtreding : 01-01-2013>
(2)<KB 2015-01-24/03, art. 1, 039; Inwerkingtreding : 16-05-2014>
(3)<KB 2021-06-29/01, art. 2, 048; Inwerkingtreding : 01-07-2021>
Hoofdstuk III. [1 - Periodieke aangifte, vervangende aangifte en bijzondere aangifte]1
----------
(1)<KB 2024-09-29/05, art. 2, 053; Inwerkingtreding : 01-01-2025>
```

### brussels-phytolicence-training-decree-2017-03-31 p-75afc7f5ea0733a8392447ae (cited by lk-846e5e0e-67fc-4a53-9eba-8320ae359c37, lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222)

```text
Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de volgende voorwaarden beantwoorden :
1° ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest en voldoet aan de voorwaarden opgenomen in artikel 16 van de ordonnantie van 20 juni 2013;
2° ze streeft naar het beperken van de risico's en de gevolgen van pesticiden op de volksgezondheid en het leefmilieu, door geïntegreerde gewasbescherming en het gebruik van alternatieve benaderingswijzen of -technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen;
3° ze heeft de vorm van een cursus, een opleiding, een uiteenzetting, een conferentie, een colloquium, een symposium of een stage. Gelden niet als activiteit : werkvergaderingen, algemene vergaderingen, gespreks- en studiegroepen, commerciële salons en beurzen;
4° ze duurt minstens 3 duur. Een activiteit die langer dan een volledige dag in beslag neemt, zoals een colloquium, een congres of een stage, moet onderzocht worden op de mogelijkheid om ze te beschouwen als een enkele activiteit dan wel als meerdere afzonderlijke activiteiten;
5° ze past binnen een of meerdere onderwerpen van de modules waarvan sprake in artikel 5, § 1 van voorliggend besluit en betreft, verdiept of vervolledigt het opleidingsprogramma opgenomen in bijlage I voor dezelfde onderwerpen;
6° ze voldoet, wat de voorziening, de lesgevers, de sprekers en de opleidingsinstellingen betreft, aan de voorwaarden opgenomen in artikel 6, § 1, 3° tot 5° van voorliggend besluit;
7° ze valt onder de verantwoordelijkheid van een pedagogisch coördinator;
8° ze verloopt volgens de bepalingen opgenomen in bijlage II, deel C, die de minister bevoegd voor Leefmilieu kan actualiseren.
§ 2. Een opleidingsinstelling mag een aanvullende opleidingsactiviteit inrichten voor een of meerdere types fytolicenties, op voorwaarde dat die activiteit erkend wordt volgens de procedure beschreven in artikelen 10 tot 12 van voorliggend besluit.
Elke module van een basisopleiding kan ook erkend worden als een aanvullende opleidingsactiviteit indien aan de voorwaarden uit paragraaf 1 van dit artikel is voldaan.
Het Instituut mag aanvullende opleidingen inrichten, voor een of meerdere types fytolicenties, mits naleving van de voorwaarden waarvan sprake in paragraaf 1 van dit artikel.
```

### brussels-phytolicence-training-decree-2017-03-31 p-7b942d8ef2f499bf175b2c02 (cited by lk-846e5e0e-67fc-4a53-9eba-8320ae359c37, lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222)

```text
Art. 9. § 1. Elke opleidingsinstelling die een erkende aanvullende opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is gemachtigd om een attest van aanvullende opleiding af te leveren voor hetzelfde type fytolicentie.
De opleidingsinstelling levert het genoemde attest af aan het einde van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft bijgewoond, binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
§ 2. Indien een module van de basisopleiding ook erkend wordt als aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede lid van voorliggend besluit, dan zal er geen attest van aanvullende opleiding worden afgeleverd aan de personen die de genoemde module gevolgd hebben in het kader van hun basisopleiding.
§ 3. Onverminderd de bepalingen uit § 1 van dit artikel, levert elke opleidingsinstelling met een erkende aanvullende opleidingsactiviteit die dieper ingaat op de toepasbare wetgeving binnen het Brussels Hoofdstedelijk Gewest betreffende het gebruik en de vermindering van pesticiden (module waarvan sprake in artikel 5, § 1, 1° van voorliggend besluit), een attest af van goede kennis van de Brusselse wetgeving, en dit binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
Deel 4. - Erkenning
```

### brussels-phytolicence-training-decree-2017-03-31 p-d66bb05626f50432bce7a6c6 (context by lk-846e5e0e-67fc-4a53-9eba-8320ae359c37)

```text
Art. 10. De aanvragende opleidingsinstelling moet haar aanvraag tot erkenning van een basisopleiding of aanvullende opleidingsactiviteit indienen aan de hand van een formulier dat ten minste 20 werkdagen voor de inrichting van de opleiding of de opleidingsactiviteit via elektronische weg moet worden toegestuurd aan het Instituut.
De minister bevoegd voor Leefmilieu bepaalt het model en de inhoud van dat formulier, alsook de documenten die moeten worden bijgevoegd.
```

### brussels-phytolicence-training-decree-2017-03-31 p-a557871ab94d662b4160d69b (context by lk-846e5e0e-67fc-4a53-9eba-8320ae359c37)

```text
Art. 18. De minister bevoegd voor Leefmilieu bepaalt de kosten voor deelname aan het basisexamen georganiseerd in het Brussels Hoofdstedelijk Gewest, voor elk type fytolicentie.
HOOFDSTUK VII. - Overgangsbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (cited by lk-846e5e0e-67fc-4a53-9eba-8320ae359c37)

```text
Art. 19. § 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, § 1, 1° tot 6° van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (context by lk-846e5e0e-67fc-4a53-9eba-8320ae359c37)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-8eb81eccb9cea10ef83fe3c7 (context by lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222)

```text
Art. 7. Elke opleidingsinstelling met een erkende basisopleiding voor een bepaald type fytolicentie, is gemachtigd om een attest van basisopleiding af te leveren voor hetzelfde type fytolicentie.
De opleidingsinstelling levert het attest af aan de deelnemers die aanwezig waren :
1° tijdens alle lessen indien het gaat om een basisopleiding betreffende fytolicentie P1 "Assistent professioneel gebruik" of NP "Voorlichting/Distributie niet-professionele producten";
2° tijdens minstens 80% van de theorielessen en tijdens alle praktijklessen, indien het gaat om een basisopleiding betreffende fytolicentie P2 "Professioneel gebruik" of P3 "Voorlichting/Distributie".
Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen na voltooiing van de opleiding.
Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de datum van afgifte en laat de houder toe om twee maal het basisexamen af te leggen.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
Deel 3. - De aanvullende opleiding
```

### flemish-lez-annex-gazette-2017-05-09 p-50006472d4a0b7825e6fbcf0 (context by lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222, lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Section 3. — De la formation continue Deel 3. — De aanvullende opleiding
er
```

### flemish-lez-annex-gazette-2017-05-09 p-c09771de859b43a1d18bf4c3 (cited by lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222)

```text
Art. 8. § 1 . Une activité de formation continue répond aux Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de
conditions suivantes : volgende voorwaarden beantwoorden :
1° elle est organisée en Région de Bruxelles-Capitale et respecte les 1° ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest
conditions visées à l’article 16 de l’ordonnance du 20 juin 2013; en voldoet aan de voorwaarden opgenomen in artikel 16 van de
ordonnantie van 20 juni 2013;
2° elle vise la réduction des risques et des effets des pesticides sur 2° ze streeft naar het beperken van de risico’s en de gevolgen van
la santé humaine et l’environnement, en encourageant le pesticiden op de volksgezondheid en het leefmilieu, door
recours à la lutte intégrée contre les ennemis des cultures et aux geïntegreerde gewasbescherming en het gebruik van alterna-
méthodes ou techniques de substitution, telles que les moyens tieve benaderingswijzen of -technieken, zoals niet-chemische
non chimiques alternatifs aux pesticides; alternatieven voor pesticiden, aan te moedigen;
3° elle consiste en un cours, une formation, un exposé, une 3° ze heeft de vorm van een cursus, een opleiding, een uiteenzet-
conférence, un colloque, un symposium ou un stage. Ne sont ting, een conferentie, een colloquium, een symposium of een
pas des activités : les réunions de travail, les assemblées stage. Gelden niet als activiteit : werkvergaderingen, algemene
générales, les groupes d’échanges et d’études, les salons et les vergaderingen, gespreks- en studiegroepen, commerciële salons
foires commerciales; en beurzen;
4° elle dure un minimum de 3 heures. Une activité se déroulant sur 4° ze duurt minstens 3 duur. Een activiteit die langer dan een
plus d’une journée, comme par exemple un colloque, congrès volledige dag in beslag neemt, zoals een colloquium, een
ou stage, fait l’objet d’une analyse en ce qui concerne l’oppor- congres of een stage, moet onderzocht worden op de mogelijk-
tunité de la considérer comme une seule activité ou plusieurs heid om ze te beschouwen als een enkele activiteit dan wel als
activités distinctes; meerdere afzonderlijke activiteiten;
```

### flemish-lez-annex-gazette-2017-05-09 p-905cd498eaf74c25dfce5462 (context by lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222)

```text
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55597
5° elle s’intègre dans une ou plusieurs des thématiques des 5° ze past binnen een of meerdere onderwerpen van de modules
modules visés à l’article 5, § 1er du présent arrêté et concerne, waarvan sprake in artikel 5, § 1 van voorliggend besluit en
approfondit ou complète le programme de formation détaillé à betreft, verdiept of vervolledigt het opleidingsprogramma
l’annexe I pour les mêmes thématiques; opgenomen in bijlage I voor dezelfde onderwerpen;
6° elle respecte, en ce qui concerne l’infrastructure, les formateurs, 6° ze voldoet, wat de voorziening, de lesgevers, de sprekers en de
les conférenciers et les organismes de formation, les conditions opleidingsinstellingen betreft, aan de voorwaarden opgenomen
visées à l’article 6, § 1er, 3° à 5° du présent arrêté; in artikel 6, § 1, 3° tot 5° van voorliggend besluit;
7° elle est sous la responsabilité d’un coordinateur pédagogique; 7° ze valt onder de verantwoordelijkheid van een pedagogisch
coördinator;
8° elle se déroule selon les modalités détaillées à l’annexe II, partie 8° ze verloopt volgens de bepalingen opgenomen in bijlage II,
C, que le ministre compétent pour l’Environnement peut mettre deel C, die de minister bevoegd voor Leefmilieu kan actualise-
à jour. ren.
```

### flemish-lez-annex-gazette-2017-05-09 p-31293cb56a0fcef6f956d237 (context by lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
§ 2. Un organisme de formation peut organiser une formation initiale, § 2. Een opleidingsinstelling mag een basisopleiding inrichten voor
pour un ou plusieurs types de phytolicences, lorsque cette formation een of meerdere types fytolicenties, op voorwaarde dat die opleiding
est reconnue selon la procédure décrite aux articles 10 à 12 du présent erkend wordt volgens de procedure beschreven in artikelen 10 tot 12
arrêté. van voorliggend besluit.
L’Institut peut organiser une formation initiale, pour un ou plusieurs Het Instituut mag een basisopleiding inrichten, voor een of meerdere
types de phytolicences, dans le respect des conditions visées au types fytolicenties, mits naleving van de voorwaarden waarvan sprake
paragraphe 1er du présent article. in de eerste paragraaf van dit artikel.
```

### flemish-lez-annex-gazette-2017-05-09 p-a6ab8d4e1896a9e6a5f322a3 (cited by lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a)

```text
Art. 7. Tout organisme de formation dont une formation initiale est Art. 7. Elke opleidingsinstelling met een erkende basisopleiding
reconnue pour un type de phytolicence est habilité à délivrer une voor een bepaald type fytolicentie, is gemachtigd om een attest van
attestation de formation initiale pour le même type de phytolicence. basisopleiding af te leveren voor hetzelfde type fytolicentie.
L’organisme de formation délivre ladite attestation aux participants De opleidingsinstelling levert het attest af aan de deelnemers die
qui ont assisté : aanwezig waren :
1° à l’ensemble des heures de cours, s’il s’agit d’une formation 1° tijdens alle lessen indien het gaat om een basisopleiding
initiale relative à la phytolicence P1 « Assistant usage profes- betreffende fytolicentie P1 ″Assistent professioneel gebruik″ of
sionnel » ou NP « Conseil/Distribution produits non profes- NP ″Voorlichting/Distributie niet-professionele producten″;
sionnels »;
2° à au moins 80 % des heures de cours théoriques et à la totalité 2° tijdens minstens 80% van de theorielessen en tijdens alle
des cours pratiques, s’il s’agit d’une formation initiale relative à praktijklessen, indien het gaat om een basisopleiding betref-
la phytolicence P2 « Usage professionnel » ou P3 fende fytolicentie P2 ″Professioneel gebruik″ of P3
« Conseil/Distribution ». ″Voorlichting/Distributie″.
L’attestation de formation initiale est délivrée dans les 20 jours Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen
ouvrables de la fin de la formation. na voltooiing van de opleiding.
L’attestation de formation initiale a une durée de validité de 3 ans à Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de
compter de sa délivrance et permet à son titulaire de présenter deux datum van afgifte en laat de houder toe om twee maal het basisexamen
fois l’examen de base. af te leggen.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimum de cette attestation. minimale inhoud van dit attest.
```

