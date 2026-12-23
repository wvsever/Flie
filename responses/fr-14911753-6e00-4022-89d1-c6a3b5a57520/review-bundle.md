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
  "detail": "run by the remote factory executor at e89ac8b43572e521f22434ac7658e7ec19df8146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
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

## lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a

- inputSha256: `20834b0f753f96be29c8c03411c0bf2bc6b8d2d5d41d3c5c5208193781dea89f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-soil-decree-2006/p-935153af3461d9e9d7bda7d5 (context), flemish-soil-decree-2006/p-d76d07c7466737d8f38e671d (cited), flemish-soil-decree-2006/p-4354cc07d9f506ab2132af49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a","kind":"exception","title":"VLAREBO art. 147, second paragraph: in the accelerated transfer procedure of Soil Decree art. 115, the transferor or a third party may provide the financial security that otherwise falls on the acquirer","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"kan de overdracht niet plaatsvinden vooraleer de verwerver :"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-d76d07c7466737d8f38e671d","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°."}],"actor":{"text":"The transferor of the risk land, or a third party.","evidenceIds":["e1"]},"action":{"text":"May provide the financial security of art. 115, § 4, 2°, of the Soil Decree in the accelerated transfer procedure.","evidenceIds":["e1"]},"conditions":[{"text":"The acquirer together with the transferor or the third party (whoever provides the security) notifies that they wish to use this possibility by mutual consent.","evidenceIds":["e2"]},{"text":"The rule concerns the security that art. 115, § 4, asks of the acquirer before the transfer can take place, where that paragraph applies to the plot.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen text of VLAREBO, art. 147 in the version that Codex starts on 1 April 2019. The amending decree, the Gazette text and any later change were not read, so the legal start date is not stated here.","Only the provision of the security can shift under this sentence. The text does not say that the acquirer's own undertaking towards OVAM under art. 115, § 4, 1°, shifts with it.","Art. 115 of the Soil Decree is quoted from the version that Codex starts on 22 June 2024. Codex shows a future version without a known start date; it was not compared in full. When the accelerated procedure is open and how the security is set are not covered.","Taking over the pre-transfer duties themselves is a separate rule: lk-dd477420-44e1-4085-8ac1-1c6a67433987.","LR7-D correction 2026-12-23: split from lk-17915250-6cd2-41f4-b088-a46d43abdce1. Who may provide the financial security in the accelerated transfer procedure (art. 147, second paragraph).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex version of art. 147 starts on 2019-04-01; that is publisher metadata, and the amending decree was not read."},"applicationUntil":{"status":"UNKNOWN","note":"Not established from an amending or repealing instrument."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-17915250-6cd2-41f4-b088-a46d43abdce1","evidenceIds":["e1"],"note":"Who may provide the financial security in the accelerated transfer procedure (art. 147, second paragraph)."}]}
```

## lk-2b49305b-14a3-4b88-ac5b-1e5522c30475

- inputSha256: `26f02d6cecdee916f3d552ffbafdde7b2ac493300356aaf4faddd6740a62822f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f27dd164c2fa87bfd0bcd634 (cited), eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (cited), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-764b50121dafc3ed5ad913f1 (context), eu-reach-regulation-1907-2006/p-fd0e6f24dc1ff558896b13ed (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2b49305b-14a3-4b88-ac5b-1e5522c30475","kind":"exception","title":"REACH Annex XVII entry 70, point 6(a): sealants, adhesives and casting mixtures with D4, D5 or D6 as silicone-polymer residue may still be placed on the market if each substance is at most 1 % by weight, although point 1(c) bars mixtures from 0.1 % after 6 June 2026","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fd0e6f24dc1ff558896b13ed","quote":"1. Mag niet in de handel worden gebracht:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f27dd164c2fa87bfd0bcd634","quote":"c) in mengsels,"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f27dd164c2fa87bfd0bcd634","quote":"in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent van de desbetreffende stof na 6 juni 2026."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;"}],"actor":{"text":"Whoever places on the market a mixture that contains D4, D5 or D6 as residues of silicone polymers.","evidenceIds":["e1"]},"action":{"text":"May place the mixture on the market despite point 1(c) of entry 70.","evidenceIds":["e1"]},"conditions":[{"text":"Main rule from which this derogates: mixtures may not be placed on the market with 0.1 % by weight or more of the respective substance after 6 June 2026.","evidenceIds":["e3","e4","e5"]},{"text":"D4, D5 or D6 is present as a residue of silicone polymers.","evidenceIds":["e1"]},{"text":"The mixture is for adhesion, sealing, gluing or casting.","evidenceIds":["e2"]}],"exceptions":[{"text":"Other uses have their own limits: protective coatings (D4 at most 0.5 %, D5 or D6 at most 0.3 %) and adhesion promoters (at most 0.5 % of the respective substance).","evidenceIds":["e6","e7"]}],"timing":[{"text":"The main restriction applies after 6 June 2026; the derogation matters from then on.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 1 % by weight of the respective substance in the mixture. The limit applies to each substance, not to their total.","evidenceIds":["e2"]},{"text":"Main restriction: 0.1 % by weight or more of the respective substance.","evidenceIds":["e5"]}],"limitations":["Archived Dutch consolidation of REACH of 22 June 2026. The amending regulations themselves and changes after that date were not read.","The entry addresses placing on the market. Applying a sealant on site is not by itself placing it on the market; the actual role of the company must be checked.","This is not a general exemption for silicone products. The later dates for cosmetics, medical devices and medicines (point 3), the industrial uses in point 4 and the other limits of point 6 are not covered. The abbreviations stand for octamethylcyclotetrasiloxane (D4), decamethylcyclopentasiloxane (D5) and dodecamethylcyclohexasiloxane (D6).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-07","evidenceIds":["e5"],"note":"First day after 6 June 2026, when the restriction from which this derogates starts to apply."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in entry 70 as archived; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

## lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6

- inputSha256: `1634db7bd43d318cca83571db5c9eb030c7ce1f2e5bc09fbc5585190441131d1`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (context), brussels-air-climate-energy-code-2013/p-0adc82dcd5a69454e34f92e1 (context), brussels-air-climate-energy-code-2013/p-2959f57087e412cacb45f3bd (cited), brussels-air-climate-energy-code-2013/p-7815f896f8bb96b4612a6ecf (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6","kind":"exception","title":"Brussels environmental permits, art. 13ter, § 1 (inserted by CoBrACE): the holder of a permit that was running when the parking rules started may at any time give up excess parking spaces, wholly or partly and irrevocably","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, § 3, punt 4°,"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De gevolgen van die verzaking zijn definitief en onherroepbaar."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De verzaking wordt betekend overeenkomstig artikel 7bis."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-2959f57087e412cacb45f3bd","quote":"wordt ontheven volgens het aantal nog te verstrijken dagen tussen de kennisgeving en de volgende inkohiering en het aantal geschrapte overtollige parkeerplaatsen."},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."}],"actor":{"text":"The holder of an environmental permit that was running on the day arts. 2.3.53 and 2.3.54 of the Code entered into force and that allows excess parking spaces.","evidenceIds":["e7"]},"action":{"text":"May at any time give up all or part of the excess spaces by removing them, by making them exclusively available to local residents (rent, sale or another exclusive right of use), by a combination of both, or by using them for the other purposes of art. 2.3.52, § 3, 4°.","evidenceIds":["e7","e8"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"The holder gives notice under art. 7bis of the ordinance of 5 June 1997.","evidenceIds":["e10"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Possible at any time; the effects are final and irrevocable.","evidenceIds":["e7","e9"]},{"text":"The charge entered for the year of the notice is reduced according to the days left until the next entry and the number of spaces removed (art. 2.3.58, § 2).","evidenceIds":["e11"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e12"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e13"]}],"limitations":["Archived Justel consolidation of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch text, updated to 28 March 2025. Later amendments were not checked.","Art. 13ter is quoted from the provision of the Code (art. 4.1.1) that inserts it into the ordinance of 5 June 1997 on environmental permits. The consolidated ordinance is not archived, so whether the inserted text still stands unchanged was not verified.","Art. 7bis on the form of the notice is not archived and was not read.","Keeping the spaces: lk-0bbbee60-3d35-464b-b883-64106c39d2f8. The yearly charge: lk-478cb13e-325a-4d0c-8934-898d5b272530.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. Giving up excess parking spaces (art. 13ter, § 1).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e12"],"note":"Entry into force of the parking chapter of the Code as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"Giving up excess parking spaces (art. 13ter, § 1)."}]}
```

## lk-846e5e0e-67fc-4a53-9eba-8320ae359c37

- inputSha256: `b90e5660e211cc98c9d0faaeca7d878e05d322fbd50722e80be68598f2f35277`
- dependencyDigests: `{}`
- passages: brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (context), brussels-phytolicence-training-decree-2017-03-31/p-7b942d8ef2f499bf175b2c02 (cited), brussels-phytolicence-training-decree-2017-03-31/p-d66bb05626f50432bce7a6c6 (context), brussels-phytolicence-training-decree-2017-03-31/p-a557871ab94d662b4160d69b (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (cited), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-846e5e0e-67fc-4a53-9eba-8320ae359c37","kind":"deadline","title":"Brussels government decree of 31 March 2017 (phytolicence examination and training), art. 9, §§ 1 and 2: a training body with a recognised continuing-training activity issues the continuing-training certificate at the end of the activity, within 20 working days after it, to each participant who attended all of it; no such certificate for persons who followed a doubly recognised module as part of their initial training","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-7b942d8ef2f499bf175b2c02","quote":"§ 1. Elke opleidingsinstelling die een erkende aanvullende opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is gemachtigd om een attest van aanvullende opleiding af te leveren voor hetzelfde type fytolicentie."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-7b942d8ef2f499bf175b2c02","quote":"De opleidingsinstelling levert het genoemde attest af aan het einde van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft bijgewoond, binnen de 20 werkdagen na het einde van de opleidingsactiviteit."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-7b942d8ef2f499bf175b2c02","quote":"§ 2. Indien een module van de basisopleiding ook erkend wordt als aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede lid van voorliggend besluit, dan zal er geen attest van aanvullende opleiding worden afgeleverd aan de personen die de genoemde module gevolgd hebben in het kader van hun basisopleiding."},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"§ 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend"},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut."},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-0f8ef8b8f8f1efb1529573a1","quote":"In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing."},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"A training body that offers a recognised continuing-training activity for a phytolicence type.","evidenceIds":["e1"]},"action":{"text":"Issue the continuing-training certificate for the same phytolicence type at the end of the activity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The activity is recognised for that phytolicence type, and the participant attended the whole activity.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Art. 9, § 2: where a module of the initial training is also recognised as a continuing-training activity (art. 8, § 2, second paragraph), no continuing-training certificate is issued to persons who followed that module as part of their initial training.","evidenceIds":["e3"]},{"text":"Historical exception (art. 19, § 1): a recognition application could, up to and including 31 December 2018, be filed up to 20 working days after the activity. Where it was approved after the activity, the period of art. 9, § 1, second paragraph ran from the Institute's notification of the recognition, not from the end of the activity. This route is closed for applications after 31 December 2018. Activities held between 25 November 2015 and the entry into force of the decree could also be recognised (art. 19, § 2), under the procedure of art. 19, § 1, second paragraph.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Within 20 working days after the end of the activity.","evidenceIds":["e2"]},{"text":"The decree entered into force on 19 May 2017 (Justel).","evidenceIds":["e8"]}],"limitations":["Source: Brussels government decree of 31 March 2017, Justel copy (numac 2017011564), compared with the bilingual Belgian Official Gazette of 9 May 2017 (p. 55593 and following), which prints this decree. The Justel copy lists no amendment and no archived version. Whether a later amendment or an erratum exists that Justel does not show was not verified.","Art. 19, § 2 refers to the second paragraph of art. 19, § 1 (procedure), not expressly to its third paragraph (later start of the period). Whether the later start also applied to activities held before 19 May 2017 is not settled by the text.","Art. 9, § 3 (read, not claimed here): a training body whose recognised activity treats the Brussels pesticide legislation in depth also issues a certificate of good knowledge of that legislation within 20 working days after the activity.","The decree does not define 'working day' in the articles read here; do not compute a date from this record.","Duration condition for the activity: lk-c9a2b9dc-5a00-4aac-96f6-ca67f22cc222.","Who needs a phytolicence, its types, validity and renewal are in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d); the Brussels knowledge requirement is in the ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed). This record does not settle whether a worker needs one.","LR5 improvement 2026-12-23: split from lk-95436492-a47d-419d-b285-34ff51bfdea3. Issue of the continuing-training certificate (art. 9, §§ 1 and 2).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-95436492-a47d-419d-b285-34ff51bfdea3","evidenceIds":["e1"],"note":"Issue of the continuing-training certificate (art. 9, §§ 1 and 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e8"],"note":"Entry into force of the decree as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date and no amendment in the archived Justel copy; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-a6449655-17d4-4c76-9724-d23dda17df94

- inputSha256: `06df2b28d08cde9b40c9c47d9fd5b30c345bf1cdf7c7f733ce1c4d37962d7f6a`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context), brussels-air-climate-energy-code-2013/p-18c42f0ca0528422d5005130 (cited), brussels-air-climate-energy-code-2013/p-5a5648e6224b6649a9b92e94 (context), brussels-air-climate-energy-code-2013/p-9de86add3eae973e51450ca2 (context), brussels-air-climate-energy-code-2013/p-6d6ae1fdcf9f148cff21d883 (cited), brussels-air-climate-energy-code-2013/p-e780a9d4d86a4b540b15b7c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6449655-17d4-4c76-9724-d23dda17df94","kind":"obligation","title":"Brussels Air, Climate and Energy Code (CoBrACE), art. 2.5.7: every large enterprise must have an energy audit by 31 December 2016 and then at least every four years, unless a certified management system or a valid environmental-permit audit exempts it","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"Elke grote onderneming"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"eender welke entiteit, ongeacht haar rechtsvorm, die een economische activiteit uitoefent in de betekenis van het Europees recht, die voldoet aan de volgende criteria :"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel stelt ze ten minste 250 personen te werk ;"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"worden op een onafhankelijke en kostenefficiënte manier uitgevoerd door erkende auditeurs in overeenstemming met de bepalingen van hoofdstuk 1 van deze titel. Ze voldoen aan de in bijlage 2.3 vastgelegde minimumcriteria."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6d6ae1fdcf9f148cff21d883","quote":"zij zijn proportioneel en voldoende representatief om de vorming van een betrouwbaar beeld van de totale energieprestaties van de gebouwen en de industriële activiteiten of installaties van de onderneming die zich op het grondgebied van het Brussels Hoofdstedelijk Gewest bevinden"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert in overeenstemming met de relevante normen, goedgekeurd door het Europees Comité voor Elektrotechnische Normalisatie, het Europees Instituut voor Telecommunicatienormen of de Internationale Organisatie voor Normalisatie en ter beschikking gesteld van het publiek, voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet;"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"(1)<Ingevoegd bij ORD 2015-12-18/51, art. 11, 004; Inwerkingtreding : 23-01-2016>"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"(2)<ORD 2018-07-23/10, art. 24, 007; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"A large enterprise: any entity, whatever its legal form, that carries on an economic activity within the meaning of European law and meets one of the two size criteria.","evidenceIds":["e1","e3","e4","e5"]},"action":{"text":"Have an energy audit carried out in an independent and cost-effective way by recognised auditors under chapter 1 of the same title, meeting the minimum criteria of annex 2.3.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Size, one of two: at least 250 persons employed; or a turnover of more than EUR 50 million together with an annual balance sheet total of more than EUR 43 million.","evidenceIds":["e4","e5"]},{"text":"Under annex 2.3 the audit must be proportionate and representative enough to give a reliable picture of the enterprise's buildings and industrial activities or installations located in the Brussels-Capital Region. The other criteria of the annex are not listed here.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"An enterprise with an energy or environmental management system that an independent body has certified under the relevant publicly available European or international standards, provided the system includes an energy audit that meets the minimum criteria based on annex 2.3.","evidenceIds":["e8"]},{"text":"An enterprise that had an audit carried out for an environmental-permit application, provided that audit is valid at the moment the enterprise invokes the exemption.","evidenceIds":["e9"]}],"timing":[{"text":"First audit by 31 December 2016 at the latest, then at least every four years after the last audit.","evidenceIds":["e2"]},{"text":"Article inserted with effect from 23 January 2016; the definition of a large enterprise and the current exemptions apply since 1 November 2018 (Justel notes).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"At least 250 persons; or more than EUR 50 million turnover and more than EUR 43 million balance sheet total.","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidation of the Brussels ordinance of 2 May 2013, Dutch text, updated to 28 March 2025. The French text, equally authentic, and later amendments were not compared.","The recast EU Energy Efficiency Directive (Directive (EU) 2023/1791) changes when audits are required. Whether and how Brussels has transposed it was not checked, so do not schedule an audit from this record alone.","The text does not say here how staff, turnover and balance sheet of linked enterprises are counted, and chapter 1 on the recognition of auditors was not read for this record.","The extracted text splits 'min- stens' with a hyphen and a space; it is quoted as extracted. Few construction companies are large enterprises in this sense.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e11"],"note":"Start of the quoted wording; the audit duty itself was inserted from 23 January 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec103

- inputSha256: `2258773506ef732256c63133cd089181fd9e39a2cb2fe96b61ac1a4a706cf49f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (cited), eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context), eu-reach-regulation-1907-2006/p-ad8ba1eba00e2390191ca54a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec103","kind":"obligation","title":"REACH Annex XVII Appendix 7, point 4: asbestos-containing articles offered unpackaged carry the asbestos labelling on a firmly fixed label, a firmly attached tag or a direct print, or in an accompanying notice where none of these can reasonably be used","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig op het asbest bevattende voorwerp aangebracht etiket,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig aan het voorwerp bevestigde label, of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een rechtstreekse opdruk op het voorwerp,"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-539a17e2a2a472051f5a97a5","quote":"De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht."}],"actor":{"text":"The supplier of an asbestos-containing article that is offered unpackaged, in the exceptional cases where entry 6 allows it to be placed on the market.","evidenceIds":["e1","e8","e9"]},"action":{"text":"Give the labelling of point 3.1 on a label firmly fixed to the article, on a tag firmly attached to it, or as a direct print on the article.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Supply must be allowed in the first place: entry 6 prohibits making, placing on the market and using asbestos fibres and articles to which they were intentionally added, and allows its exceptions only if the supplier labels the articles under Appendix 7 before placing them on the market.","evidenceIds":["e8","e9"]},{"text":"Content of the labelling (point 3.1): the symbol and the hazard indications of the appendix, and the safety instructions that apply to the article.","evidenceIds":["e6","e7"]},{"text":"The labelling is in the official language or languages of the Member State where the article is placed on the market (point 7).","evidenceIds":["e11"]}],"exceptions":[{"text":"If these three methods cannot reasonably be used, for example because the article is small or unsuitable by nature or because of technical difficulties, a notice with the particulars of point 3.1 is used instead.","evidenceIds":["e5"]},{"text":"Articles taken out of plastic or similar packaging and placed on the market separately and unpackaged: a notice with the particulars of point 3.1 goes with every unit supplied, whatever its size (point 3.3).","evidenceIds":["e10"]}],"limitations":["Archived Dutch consolidation of REACH of 22 June 2026. The amending regulations themselves and changes after that date were not read.","Labelling never makes the supply, use or reuse of asbestos lawful, and this record is not an asbestos-removal or worker-protection rule. Belgian measures under entry 6, point 2, and Belgian asbestos and waste rules were not read.","The safety texts of points 1, 5 and 6 of the appendix and the full exceptions of entry 6 are not repeated.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The consolidation does not show in the passages read when Appendix 7, point 4, started to apply."},"applicationUntil":{"status":"UNKNOWN","note":"Not established from an amending or repealing instrument."},"verifiedOn":"2026-12-23"}}
```

## lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75

- inputSha256: `7b6b623e42b0d0f4f0b5c7647073f6f0ed5c699a33a879f3d29c47c59193bbe1`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (cited), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (context), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (cited), flemish-energy-decree-2010/p-94a8f039c69a392a7051b3ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75","kind":"obligation","title":"Flemish Energy Decision art. 9.2.10/2, first and third paragraphs: the user of a public building of at least 250 m² displays the front page of a valid non-residential energy performance certificate where the public can see it; a valid certificate from construction may be used instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-1a55164cf8b94935d4cb9031","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2df7698c0dd533daccfc6c6a","versionId":"1431035","versionStart":"2023-01-01","quote":"In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden"}],"actor":{"text":"The user of a public building.","evidenceIds":["e1"]},"action":{"text":"Display the front page of a valid energy performance certificate for non-residential buildings in a place visible to the public, in the building or non-residential unit it concerns.","evidenceIds":["e1"]},"conditions":[{"text":"The building is a public building: one that the public visits often because a public organisation is established in it (art. 1.1.1, § 2, 83°).","evidenceIds":["e2"]},{"text":"Its usable floor area is at least 250 m².","evidenceIds":["e1"]}],"exceptions":[{"text":"A user, owner or holder of a right in rem who already has a valid certificate from construction covering the whole building or unit may use that certificate instead.","evidenceIds":["e3"]}],"timing":[{"text":"Ended transitional rule (art. 12.3.23): until 1 January 2025 at the latest an existing, still valid certificate for public buildings could be used for public buildings of at most 500 m² usable floor area.","evidenceIds":["e4"]}],"quantities":[{"text":"At least 250 m² usable floor area.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen text of the Energy Decision, art. 9.2.10/2 in the version that Codex starts on 7 September 2023. The amending decree, the Gazette text and later changes were not read, so the legal start date is not stated here.","The definition of a public building is quoted from the version of art. 1.1.1 that Codex starts on 20 July 2026. A version from 1 January 2027 is also archived and has the same definition.","How long a certificate stays valid, who may draw it up and what counts as a public organisation are set by other provisions that were not read for this record.","The owner's duty to give the user a copy is a separate rule: lk-f38892ba-f78b-4ede-9c7c-35de470f567c.","LR7-D correction 2026-12-23: split from lk-dedd4148-b177-461e-9a75-4565f64faa8e. The user's duty to display the certificate (first and third paragraphs).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex version of art. 9.2.10/2 starts on 2023-09-07; that is publisher metadata, and the amending decree was not read."},"applicationUntil":{"status":"UNKNOWN","note":"Not established from an amending or repealing instrument."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1"],"note":"The user's duty to display the certificate (first and third paragraphs)."}]}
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

## lk-dd477420-44e1-4085-8ac1-1c6a67433987

- inputSha256: `81d9baae3d93c87f54bd68aabe2f842d4e8ad5b2d273085d738472a672c502e2`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-vlarebo-2007/p-3bee78df6ed9bf8b52ad72cb (cited), flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd477420-44e1-4085-8ac1-1c6a67433987","kind":"exception","title":"VLAREBO art. 147, first paragraph: the acquirer, a person with a valid title to have the transfer carried out, or a third party may take over performance of the Soil Decree duties (arts. 102 to 112) that must be met before risk land is transferred","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"Hij voegt bij die melding een afschrift van die rechtsgeldige titel;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3bee78df6ed9bf8b52ad72cb","versionId":"1356525","versionStart":"2019-04-01","quote":"3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."}],"actor":{"text":"One of three persons: the acquirer; a person who holds a legally valid title to have the transfer carried out; or a third party.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"May take over the performance of the duties under arts. 102 to 112 of the Soil Decree that must be fulfilled before risk land can be transferred.","evidenceIds":["e1"]},"conditions":[{"text":"Acquirer: the acquirer and the transferor or, where applicable, the mandatary notify that they wish to use this possibility by mutual consent.","evidenceIds":["e2"]},{"text":"Person with a valid title: this person notifies OVAM that they wish to use the possibility and attaches a copy of the title. The text asks for no mutual consent here.","evidenceIds":["e3","e4","e5"]},{"text":"Third party: the third party and the transferor or, where applicable, the mandatary notify that they wish to use this possibility by mutual consent.","evidenceIds":["e6"]}],"exceptions":[{"text":"Public sale where the acquirer takes over the duties (art. 148): the transfer may take place before the acquirer has fulfilled certain of them, if the conditions of sale contain, as a resolutory condition, that the sale is dissolved when they are not fulfilled within 45 days after the date of the transfer.","evidenceIds":["e7","e8"]}],"limitations":["Archived Codex Vlaanderen text of VLAREBO, art. 147 in the version that Codex starts on 1 April 2019. The amending decree, the Gazette text and any later change were not read, so the legal start date is not stated here.","The Soil Decree itself is only referred to: the pre-transfer duties of arts. 102 to 112, the exemptions and the co-ownership rules are not restated, and which of them apply to a plot depends on its facts. Excavating or building on a site does not by itself trigger this transfer rule.","For the acquirer and the third party the text says that the parties 'notify' but does not name OVAM as addressee in that sentence; only the second route names OVAM. Art. 148 is given in outline: the duties it covers are those of art. 104, § 2, 2° and 3°, and art. 109, § 2, 2° and 3°, of the Soil Decree, and it applies likewise to art. 115, § 4.","Financial security in the accelerated transfer procedure is a separate rule: lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a.","LR7-D correction 2026-12-23: split from lk-17915250-6cd2-41f4-b088-a46d43abdce1. Taking over the performance of the pre-transfer duties (art. 147, first paragraph).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex version starts on 2019-04-01; that is publisher metadata, and the amending decree was not read."},"applicationUntil":{"status":"UNKNOWN","note":"Not established from an amending or repealing instrument."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-17915250-6cd2-41f4-b088-a46d43abdce1","evidenceIds":["e1"],"note":"Taking over the performance of the pre-transfer duties (art. 147, first paragraph)."}]}
```

## lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9

- inputSha256: `919df0a2a769d95e155857c7f0ebee40da3503adbaab1376fdcebf625df9cc4c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (context), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (cited), eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9","kind":"prohibition","title":"REACH Annex XVII entry 20, point 5(a): dibutyltin compounds may not be used in mixtures and articles intended for the general public when the concentration exceeds the equivalent of 0.1 % tin by weight, except materials and articles under Regulation (EC) No 1935/2004","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal."}],"actor":{"text":"Anyone who uses dibutyltin (DBT) compounds in mixtures or articles intended for supply to the general public. The text names no specific actor.","evidenceIds":["e1"]},"action":{"text":"Do not use DBT compounds in such mixtures and articles above the limit.","evidenceIds":["e1"]},"conditions":[{"text":"The mixture or article is intended for supply to the general public.","evidenceIds":["e1"]},{"text":"The concentration in the mixture, in the article or in a part of it is greater than the equivalent of 0.1 % tin by weight.","evidenceIds":["e1"]}],"exceptions":[{"text":"Materials and articles that fall under Regulation (EC) No 1935/2004 are outside points 5(a) and 5(b).","evidenceIds":["e2"]}],"timing":[{"text":"After 1 January 2012.","evidenceIds":["e1"]},{"text":"Ended derogation (point 5(c)): until 1 January 2015 the restriction did not apply to a list of products, among them RTV-1 and RTV-2 sealants and adhesives, and outdoor rainwater pipes, gutters, fittings, roofing and facade cladding.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"More than the equivalent of 0.1 % tin by weight, measured in the mixture, the article or a part of it.","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidation of REACH of 22 June 2026. The amending regulations themselves and changes after that date were not read.","Point 5(b) on placing non-compliant products on the market, with its exception for articles already in use in the Community before 1 January 2012, is a separate rule and is not covered. The list of point 5(c) is given only in part; it has ended.","The scope of Regulation (EC) No 1935/2004 (food-contact materials) was not read for this record. Supply for professional use only is not addressed by point 5(a). Ordinary use of a finished product on a site is not shown to be 'use in mixtures and articles' in this sense.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-01-02","evidenceIds":["e1"],"note":"First day after 1 January 2012. The products listed in point 5(c) were exempt until 1 January 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in entry 20 as archived; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f38892ba-f78b-4ede-9c7c-35de470f567c

- inputSha256: `811ea6e6f5f40011709061b1ad583a2ce300122e563b2bd53cd19e432649e90f`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (cited), flemish-energy-decree-2010/p-fa106950edd35e135b228501 (context), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (cited), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f38892ba-f78b-4ede-9c7c-35de470f567c","kind":"obligation","title":"Flemish Energy Decision art. 9.2.10/2, second and third paragraphs: when the user of a public building of at least 250 m² is not its owner or right holder, the owner or right holder gives the user a copy of the valid non-residential energy performance certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-1a55164cf8b94935d4cb9031","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-817b2f4ff9f0fcb02cfaf197","versionId":"1483140","versionStart":"2023-09-07","quote":"kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid."}],"actor":{"text":"The owner or the holder of a right in rem; if there is a long lease or a building right on the public building, the leaseholder or the holder of the building right.","evidenceIds":["e1"]},"action":{"text":"Give the user a copy of the valid energy performance certificate for non-residential buildings.","evidenceIds":["e1"]},"conditions":[{"text":"The user of the public building is not also its owner, holder of a right in rem, leaseholder or holder of the building right.","evidenceIds":["e1"]},{"text":"The building is a public building with a usable floor area of at least 250 m², as in the first paragraph; a public building is one that the public visits often because a public organisation is established in it.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"A user, owner or holder of a right in rem who already has a valid certificate from construction covering the whole building or unit may use that certificate to meet this duty.","evidenceIds":["e4"]}],"quantities":[{"text":"At least 250 m² usable floor area.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen text of the Energy Decision, art. 9.2.10/2 in the version that Codex starts on 7 September 2023. The amending decree, the Gazette text and later changes were not read, so the legal start date is not stated here.","The text sets no period for handing over the copy.","How long a certificate stays valid, who may draw it up and what counts as a public organisation are set by other provisions that were not read for this record.","The user's duty to display the certificate: lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75.","LR7-D correction 2026-12-23: split from lk-dedd4148-b177-461e-9a75-4565f64faa8e. The owner's duty to give the user a copy of the certificate (second and third paragraphs).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"The archived Codex version of art. 9.2.10/2 starts on 2023-09-07; that is publisher metadata, and the amending decree was not read."},"applicationUntil":{"status":"UNKNOWN","note":"Not established from an amending or repealing instrument."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-dedd4148-b177-461e-9a75-4565f64faa8e","evidenceIds":["e1"],"note":"The owner's duty to give the user a copy of the certificate (second and third paragraphs)."}]}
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

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-96c25bc039f1a61bd5adcbd2 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

```text
Art. 2.3.50. § 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest één of meer van de volgende activiteiten uitoefenen :
1° een taxidienst;
2° een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3° een toeristische busdienst.
§ 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens § 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

```text
Art. 4.1.1. § 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5° " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
§ 2. In artikel 18, § 2, 3° van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
§ 3. In artikel 37, 4° worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
§ 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a, lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-3bee78df6ed9bf8b52ad72cb (cited by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a, lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
De verplichtingen die krachtens artikel 102 tot en met 112 van het Bodemdecreet moeten worden vervuld voordat tot overdracht van een risicogrond kan worden overgegaan, kunnen worden overgenomen door de volgende personen :
1° de verwerver. In dat geval meldt de verwerver, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen;
2° een persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren. Die persoon meldt aan de OVAM dat hij gebruik wenst te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen. Hij voegt bij die melding een afschrift van die rechtsgeldige titel;
3° een derde. In dat geval melden de derde, de overdrager of in voorkomend geval de gemandateerde dat ze met onderlinge toestemming gebruik wensen te maken van de mogelijkheid tot overname van de uitvoering van die verplichtingen.
De financiële zekerheid in het kader van de versnelde overdrachtsprocedure, vermeld in artikel 115, § 4, 2°, van het Bodemdecreet, kan worden gesteld door de overdrager of een derde. In dat geval melden de verwerver en de overdrager of de derde dat ze met onderlinge toestemming gebruik wensen te maken van die mogelijkheid.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a, lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-soil-decree-2006 p-935153af3461d9e9d7bda7d5 (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 3. Binnen een termijn van zestig dagen na de ontvangst van alle documenten, vermeld in § 2, spreekt de OVAM zich uit over het verzoek tot toepassing van de versnelde overdrachtsprocedure.
Als de OVAM zich niet binnen de termijn van zestig dagen heeft uitgesproken, kan de overdracht plaatsvinden, met behoud van de mogelijkheid om de andere bepalingen van dit decreet later toe te passen.
```

### flemish-soil-decree-2006 p-d76d07c7466737d8f38e671d (cited by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 4. Als uit het verslag van beschrijvend bodemonderzoek, uit het verslag van oriënterend en beschrijvend bodemonderzoek of uit het grondeninformatieregis-ter blijkt dat de grond is aangetast door een nieuwe bodemverontreinging die de bodemsaneringsnormen overschrijdt, door een ernstige historische bodemverontreiniging of door een gemengde bodemverontreiniging die de bodemsaneringsnormen overschrijdt dan wel een ernstige bodemverontreiniging vormt naargelang de toepasselijke regeling krachtens de bepalingen van artikel 27, kan de overdracht niet plaatsvinden vooraleer de verwerver :
1° jegens de OVAM de verbintenis heeft aangegaan om een bodemsaneringsproject op te stellen en de verdere bodemsanering en de eventuele nazorg uit te voeren;
2° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van zijn verplichtingen overeenkomstig 1°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de bodemsanering en de eventuele nazorg uit te voeren, moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 1°.
```

### flemish-soil-decree-2006 p-4354cc07d9f506ab2132af49 (context by lk-0bff06c6-9cdf-44dd-8f9b-eeaa3700451a)

```text
§ 5. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 3 beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### eu-reach-regulation-1907-2006 p-f27dd164c2fa87bfd0bcd634 (cited by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
a) als stof als zodanig,
b) als bestanddeel van andere stoffen, of
c) in mengsels,
in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent van de desbetreffende stof na 6 juni 2026.
2. Mag niet worden gebruikt als oplosmiddel voor het chemisch reinigen van textiel, leder en bont na 6 juni 2026.
3. In afwijking daarvan:
a) is punt 1, c), voor D4 en D5 in afwasbare cosmetische producten van toepassing na 31 januari 2020.
Voor de toepassing van dit punt worden onder “afwasbare cosmetische producten” cosmetische producten verstaan zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*30) die onder normale gebruiksomstandigheden na het aanbrengen met water worden verwijderd;
b) is punt 1 voor alle andere dan de in punt 3, a), genoemde cosmetische producten van toepassing na 6 juni 2027;
c) is punt 1 voor hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28) en in artikel 1, lid 2, van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) van toepassing na 6 juni 2031;
d) is punt 1 voor geneesmiddelen zoals gedefinieerd in artikel 1, punt 2, van Richtlijn 2001/83/EC en voor diergeneesmiddelen, zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2019/6 (*24) van toepassing na 6 juni 2031;
e) zijn de punten 1 en 2 voor D5 als oplosmiddel voor het chemisch reinigen van textiel, leder en bont van toepassing na 6 juni 2034.
4. Bij wijze van afwijking is punt 1 niet van toepassing op:
a) het in de handel brengen van D4, D5 en D6 voor de volgende industriële toepassingen:
— als monomeer bij de productie van siliconenpolymeer;
— als tussenproduct bij de productie van andere siliciumproducten;
— als monomeer bij polymerisatie;
— bij de formulering of (her)verpakking van mengsels;
— bij de vervaardiging van voorwerpen;
— bij de behandeling van niet-metalen oppervlakken;
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (cited by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-764b50121dafc3ed5ad913f1 (context by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
i) olie- en waterafstotend textiel voor de bescherming van werknemers tegen gevaarlijke vloeistoffen die risico’s voor hun gezondheid en veiligheid inhouden;
ii) vervaardiging van polytetrafluorethyleen (PTFE) en polyvinylideenfluoride (PVDF) voor de vervaardiging van:
— hoogwaardige, corrosiebestendige en gasfiltermembranen, waterfiltermembranen en membranen voor medisch textiel,
— warmtewisselaar op basis van industriële afvalstoffen,
— industriële afdichtingsmiddelen die het weglekken van vluchtige organische stoffen en PM2.5-deeltjes kunnen voorkomen.
5. In afwijking van punt 2 is het gebruik van C9-C14-PFCA’s, zouten daarvan en aanverwante stoffen tot en met 4 juli 2025 toegestaan voor:
i) fotolithografische of etsprocessen bij de vervaardiging van halfgeleiders;
ii) fotografische coatings voor films;
iii) invasieve en implanteerbare medische hulpmiddelen;
iv) blusschuim voor de bestrijding van dampen van vloeibare brandstoffen en branden van vloeibare brandstoffen (branden van klasse B), dat al in geïnstalleerde, zowel mobiele als vaste, installaties aanwezig is, met inachtneming van de volgende voorwaarden:
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor opleidingsdoeleinden gebruikt;
— blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, wordt niet voor testdoeleinden gebruikt, tenzij alle vrijgekomen stoffen worden opgevangen;
— vanaf 1 januari 2023 wordt het gebruik van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante stoffen bevat of kan bevatten, alleen toegestaan in sites waar alle vrijgekomen stoffen kunnen worden opgevangen;
— voorraden van blusschuim dat C9-C14-PFCA’s, zouten daarvan en/of aanverwante verbindingen bevat of kan bevatten, worden beheerd overeenkomstig artikel 5 van Verordening (EU) 2019/1021.
6. Punt 2, c), is niet van toepassing op voorwerpen die vóór 25 februari 2023 in de handel worden gebracht.
7. Punt 2 is niet van toepassing op het coaten van bussen voor dosisinhalatoren onder druk tot 25 augustus 2028.
8. Punt 2, c), is van toepassing vanaf 31 december 2023 op:
a) halfgeleiders als zodanig;
b) halfgeleiders in halfafgewerkte en afgewerkte elektronische apparatuur.
9. Punt 2, c), is met ingang van 31 december 2030 van toepassing op halfgeleiders die worden gebruikt in reserveonderdelen of vervangingsonderdelen voor afgewerkte elektronische apparatuur die vóór 31 december 2023 in de handel is gebracht.
```

### eu-reach-regulation-1907-2006 p-fd0e6f24dc1ff558896b13ed (cited by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
10. ►C12 Tot 25 augustus 2024 bedraagt de in punt 2 bedoelde maximumconcentratie 2 000 ppb voor de som van C9-C14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. Vanaf 26 augustus 2024 bedraagt de maximumconcentratie 100 ppb voor de som van C9C-14-PFCA’s in fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van fluorkunststof en fluorelastomeren die perfluoralkoxygroepen bevatten, wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. Deze afwijking geldt niet voor de in punt 2, c), bedoelde voorwerpen. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
11. ►C13 De in punt 2 bedoelde maximumconcentratie bedraagt 1 000 ppb voor de som van C9-C14-PFCA’s, indien deze aanwezig zijn in PTFE-micropoeders die worden geproduceerd door ioniserende doorstraling of door thermische afbraak, alsmede in mengsels en voorwerpen voor industrieel en professioneel gebruik die PTFE-micropoeders bevatten. ◄ Alle uitstoot van C9-C14-PFCA’s bij de vervaardiging en het gebruik van PTFE-micropoeders wordt vermeden en, indien dit niet mogelijk is, beperkt voor zover dit technisch en praktisch mogelijk is. De Commissie evalueert deze afwijking uiterlijk op 25 augustus 2024.
12. Voor de toepassing van deze vermelding zijn aan C9-C14-PFCA verwante stoffen stoffen die gezien hun moleculaire structuur worden geacht te kunnen vervallen tot of worden omgezet in C9-C14-PFCA’s.
▼C7
69. Methanol
CAS-nr. 67-56-1
EG-nr. 200-659-6
Mag na 9 mei 2019 niet in een concentratie van 0,6 gewichtsprocent of meer in ruitensproeiervloeistoffen of ruitontdooiers voor het grote publiek in de handel worden gebracht.
▼M77
70.
Octamethylcyclotetrasiloxaan (D4)
CAS-nr. 556-67-2
EG-nr. 209-136-7
Decamethylcyclopentasiloxaan (D5)
CAS-nr. 541-02-6
EG-nr. 208-764-9
Dodecamethylcyclohexasiloxaan (D6)
CAS-nr. 540-97-6
EG-nr. 208-762-8
1. Mag niet in de handel worden gebracht:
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

### brussels-air-climate-energy-code-2013 p-0adc82dcd5a69454e34f92e1 (context by lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

```text
Art. 2.3.57.De milieubelasting wordt jaarlijks geïnd via een kohier dat op basis van de gegevens van [1 Leefmilieu Brussel]1 opgesteld en uitvoerbaar verklaard wordt.
Deze door [1 Leefmilieu Brussel]1 geleverde gegevens worden ook bezorgd aan het Parkeeragentschap en aan het Ministerie van het Brussels Hoofdstedelijk Gewest.
Het Ministerie van het Brussels Hoofdstedelijk Gewest stuurt elk jaar een aanslagbiljet naar de schuldenaars met vermelding van de indieningstermijn voor de vordering bedoeld in artikel 2.3.60 en de mogelijkheid om een vraag bedoeld in artikel 2.3.61, § 2 in te dienen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-2959f57087e412cacb45f3bd (cited by lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

```text
Art. 2.3.58.§ 1. De schuldenaar van de milieubelasting die beslist om de overtollige parkeerplaatsen niet langer te behouden of hun aantal te verminderen overeenkomstig artikel 13ter, § 1, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, deelt dit mee conform artikel 7bis van de vermelde ordonnantie.
[1 Leefmilieu Brussel]1 is gemachtigd om na te gaan of de kennisgeving juist is door bezoeken aan het gebouw of deel van het betrokken gebouw af te leggen.
§ 2. De ingekohierde milieubelasting voor het jaar waarin de kennisgeving bedoeld in § 1 plaatsgevonden heeft, wordt ontheven volgens het aantal nog te verstrijken dagen tussen de kennisgeving en de volgende inkohiering en het aantal geschrapte overtollige parkeerplaatsen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-7815f896f8bb96b4612a6ecf (cited by lk-478cb13e-325a-4d0c-8934-898d5b272530, lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6)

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

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.6.§ 1. De Regering voert een certificeringssysteem in voor installateurs HE voor kleine installaties.
§ 2. Het certificeringssysteem is op de volgende principes gebaseerd :
1° Er bestaan verschillende categorieën certificeringen. Die categorieën hebben ten minste betrekking op installateurs van ketels en kachels op biomassa, fotovoltaïsche zonne- of thermische systemen, [1 ondiepe geothermische systemen en warmtepompen]1.
2° De certificering is ondergeschikt aan het volgen van een opleiding en het slagen voor een examen erkend door een orgaan dat aangesteld is door de Regering.
3° De certificering wordt afgeleverd voor een bepaalde duur en kan hernieuwd worden.
§ 3. In uitvoering van § 1 en in overeenstemming met § 2, treft de Regering een besluit over met name :
1° de procedure en de voorwaarden voor de toekenning, schorsing, intrekking en hernieuwing van de certificering;
2° de procedure en de voorwaarden voor de toekenning, de schorsing en de intrekking van de erkenning van de opleiding en het examen zoals bedoeld in § 2, 2°.
§ 4. De Regering kan beslissen om een kwaliteitscontroleorgaan te belasten met het controleren van de kwaliteit van de activiteiten van de installateurs HE en kan de modaliteiten voor de aanstelling alsook de opdrachten bepalen.
§ 5. In het kader van het certificeringssysteem bedoeld in § 1, kan de Regering deelnemen in een vereniging zonder winstoogmerk die hoofdzakelijk zal instaan voor de volgende opdrachten :
1° de toekenning, hernieuwing, schorsing en intrekking van de certificering;
2° de toekenning, schorsing en intrekking van de erkenning van de opleiding en het examen zoals bedoeld in § 2, 2° ;
3° een kwaliteitscontrole van het werk dat verricht werd door de installateurs HE.
§ 6. De certificaten afgeleverd door een andere lidstaat van de Europese Unie of een ermee gelijkgestelde Staat of een ander Gewest in overeenstemming met de criteria vastgelegd in Richtlijn 2009/28/EG, zijn erkend als zijnde gelijkwaardig met de certificaten die krachtens deze bepaling worden afgeleverd.
----------
(1)<ORD 2018-07-23/10, art. 23, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. [1 - Verplichte energieaudit voor de grote ondernemingen]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 10, 004; Inwerkingtreding : 23-01-2016>
```

### brussels-air-climate-energy-code-2013 p-18c42f0ca0528422d5005130 (cited by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.7.[1 § 1. [2 Elke grote onderneming]2 moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit.
[2 Voor de toepassing van deze bepaling wordt bedoeld met :
1° " grote onderneming " : eender welke entiteit, ongeacht haar rechtsvorm, die een economische activiteit uitoefent in de betekenis van het Europees recht, die voldoet aan de volgende criteria :
- ofwel stelt ze ten minste 250 personen te werk ;
- ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;
2° " energieaudit " : een systematische procedure met als doel toereikende informatie te verzamelen omtrent het huidige energieverbruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten, mogelijkheden voor kosteneffectieve energiebesparing te signaleren en te kwantificeren en verslag uit te brengen van de resultaten.]2
De energieaudits die in het eerste lid worden beoogd, worden op een onafhankelijke en kostenefficiënte manier uitgevoerd door erkende auditeurs in overeenstemming met de bepalingen van hoofdstuk 1 van deze titel. Ze voldoen aan de in bijlage 2.3 vastgelegde minimumcriteria.
§ 2. Zijn vrijgesteld van de bij § 1 bedoelde verplichting :
- elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert in overeenstemming met de relevante normen, goedgekeurd door het Europees Comité voor Elektrotechnische Normalisatie, het Europees Instituut voor Telecommunicatienormen of de Internationale Organisatie voor Normalisatie en ter beschikking gesteld van het publiek, voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet; onder " energie- of milieubeheersysteem " moet " een reeks van onderling verband houdende of op elkaar inwerkende elementen van een plan waarin een energie-efficiëntiedoelstelling en een strategie om deze doelstelling te verwezenlijken, is vastgelegd " verstaan worden;
[2 ...]2
- elke onderneming [2 die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden]2.]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 11, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 24, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 3.TOEKOMSTIG_RECHT.
[1 Duurzaam en verantwoord digitaal plan [2 en verplichtingen voor datacentra]2]1
----------
(1)<ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
(2)<ORD 2024-03-07/16, art. 57, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-5a5648e6224b6649a9b92e94 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.8.TOEKOMSTIG_RECHT. [1 De operatoren en broadcast-operatoren naar wie wordt verwezen in de ordonnantie van 1 maart 2007 betreffende de bescherming van het leefmilieu tegen de eventuele schadelijke effecten en hinder van niet-ioniserende stralingen en van wie de lijst door de Regering vastgelegd is, zijn verplicht om op de door de Regering vastgelegde datum en uiterlijk binnen twee jaar na de inwerkingtreding van dit artikel een " duurzaam en verantwoord digitaal plan " op te stellen met het doel het energieverbruik en de broeikasgasemissies van hun activiteiten te verminderen, met name door het vergroten van het bewustzijn van het stijgende mobiele dataverbruik. Het plan bestrijkt een periode van vijf jaar en wordt daarna met een periode van telkens vijf jaar verlengd. Het plan wordt goedgekeurd door Leefmilieu Brussel voordat het wordt uitgevoerd.
De Regering bepaalt de modaliteiten voor de opstelling en uitvoering van dit plan. Zij bepaalt met name de minimale inhoud van het plan en de modaliteiten van zijn goedkeuring, wijziging en hernieuwing, alsook de cijferdoelstellingen die het plan moet vooropstellen. De Regering kan de verplichting om een " duurzaam en verantwoord digitaal plan " op te stellen ook uitbreiden tot andere rechtspersonen.]1
----------
(1)<Ingevoegd bij ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-9de86add3eae973e51450ca2 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
4. [1 ...]1
5. Voor deze berekening, [1 kunnen de gebouwen onderverdeeld worden]1 in de volgende categorieën :
a) eengezinswoningen van verschillende typen;
b) gemeenschappelijk residentieel;
c) kantoren;
d) onderwijsgebouwen;
e) ziekenhuizen;
f) hotels en restaurants;
g) sportvoorzieningen;
h) groot- en kleinhandelsgebouwen;
i) andere typen energieverbruikende gebouwen.
[2 [3 5/1.]3 Bij de berekening wordt rekening gehouden met de positieve invloed van de volgende aspecten :
a) plaatselijke blootstelling aan zonlicht, actieve zonnesystemen en andere verwarmings- en elektriciteitssystemen op basis van energie uit hernieuwbare bronnen ;
b) elektriciteit geproduceerd door middel van warmtekrachtkoppeling ;
c) stadsverwarmings- en stadskoelingssystemen of blokverwarmings- en blokkoelingssystemen ;
d) natuurlijk licht.]2
[3 6. Het aardopwarmingsvermogen (GWP) wordt uitgedrukt als een numerieke indicator voor elke levenscyclusfase, uitgedrukt in kgCO2 eq/(m2.jaar) waarvan het gemiddelde wordt berekend over één jaar van een 50-jarige basisstudieperiode. De gegevensselectie, de scenariobepaling en de berekeningen worden uitgevoerd in overeenstemming met EN 15978 (EN 15978:2011 Sustainability of construction works. Assessment of environmental performance of buildings. Calculation method).]3
----------
(1)<ORD 2018-07-23/10, art. 31, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2020-12-18/18, art. 17, 011; Inwerkingtreding : 21-01-2021>
```

### brussels-air-climate-energy-code-2013 p-6d6ae1fdcf9f148cff21d883 (cited by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
(3)<ORD 2024-03-07/16, art. 66, 017; Inwerkingtreding : 01-04-2024>
Art. N2.2.
<Opgeheven bij ORD 2024-03-07/16, art. 67, 017; Inwerkingtreding : 01-04-2024>
Art. N2.3. [1 Bijlage 2.3. - Minimumcriteria voor de energieaudits bedoeld bij artikel 2.5.7, met inbegrip van die welke in het kader van energiebeheersystemen worden uitgevoerd
De in artikel 2.5.7 bedoelde energieaudits zijn gebaseerd op de volgende richtsnoeren :
a) zij zijn gebaseerd op actuele, gemeten, traceerbare operationele gegevens betreffende het energieverbruik en (voor elektriciteit) belastings- profielen;
b) zij omvatten een gedetailleerd overzicht van het energieverbruiksprofiel van gebouwen of groepen van gebouwen, industriële processen of installaties, met inbegrip van vervoer;
c) zij bouwen, zoveel mogelijk, voort op een analyse van de levenscycluskosten, in plaats van simpele terugverdienperioden, om rekening te houden met langetermijnbesparingen, residuele waarden van langetermijninvesteringen en discontopercentages;
d) zij zijn proportioneel en voldoende representatief om de vorming van een betrouwbaar beeld van de totale energieprestaties van de gebouwen en de industriële activiteiten of installaties van de onderneming die zich op het grondgebied van het Brussels Hoofdstedelijk Gewest bevinden en de betrouwbare bepaling van de belangrijkste punten ter verbetering mogelijk te maken.
Energieaudits maken gedetailleerde en gevalideerde berekeningen voor de voorgestelde maatregelen mogelijk, zodat duidelijke informatie over potentiële besparingen wordt verstrekt.
De bij energieaudits gebruikte gegevens moeten opgeslagen kunnen worden met het oog op historische analyse en het opvolgen van de prestaties.]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 14, 004; Inwerkingtreding : 23-01-2016>
Art. N2.4.<ORD 2024-03-07/16, art. 68, 017; Inwerkingtreding : 01-04-2024; wijziging van bijlage N2.4>BOEK 3. - SPECIFIEKE BEPALINGEN VOOR LUCHT EN KLIMAAT
TITEL 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-e780a9d4d86a4b540b15b7c0 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 3.1.1.In de zin van onderhavig boek, verstaat men onder :
1° " Lucht " : de buitenlucht in de troposfeer, met uitsluiting van de lucht op de werkplek waarop de bepalingen inzake gezondheid en veiligheid op het werk van toepassing zijn en waar het publiek normaal gezien geen toegang heeft;
2° " IRCEL " : de Intergewestelijke Cel voor Leefmilieu, opgericht door het samenwerkingsakkoord van 18 mei 1994 tussen het Brusselse, Vlaamse en Waalse Gewest inzake het toezicht op emissies in de lucht en op de structurering van de gegevens;
3° " Verontreinigende stof " : elke stof die direct of indirect in de lucht aanwezig is en die schadelijke gevolgen kan hebben voor de gezondheid van de mens en/of voor het milieu in zijn geheel en die onder meer schadelijk kan zijn voor de biologische hulpbronnen en de ecosystemen, de klimaatveranderingen kan beïnvloeden, de materiële goederen kan aantasten en buitensporige geurhinder kan veroorzaken;
4° " Binnenvervuiling " : de slechte luchtkwaliteit in gesloten ruimten met uitsluiting van de lucht op de werkplek waarop de bepalingen inzake gezondheid en veiligheid op het werk van toepassing zijn;
5° " Niveau " : de concentratie van een verontreinigende stof in de lucht of de neerslag daarvan op oppervlakken binnen een bepaalde tijd;
6° " Beoordeling " : een methode die wordt gebruikt om het niveau van een verontreinigende stof in de omgevingslucht te meten, te berekenen, te voorspellen of te ramen;
7° " Grenswaarde " : een niveau dat op basis van wetenschappelijke kennis is vastgesteld om schadelijke gevolgen voor de gezondheid van de mens en/of voor het milieu in zijn geheel te voorkomen, te verhinderen of te verminderen binnen een bepaalde termijn en, eenmaal bereikt, niet meer mag worden overschreden;
8° " Streefwaarde " : een niveau dat is vastgesteld om schadelijke effecten voor de gezondheid van de mens en/of voor het milieu in zijn geheel op lange termijn te vermijden, te verhinderen of te verminderen en dat zoveel mogelijk binnen een gegeven periode moet worden bereikt;
9° " Alarmdrempel " : niveau waarboven een kortstondige blootstelling risico's voor de menselijke gezondheid van de volledige bevolking inhoudt en de Brusselse Hoofdstedelijke Regering verplicht om dringende maatregelen te nemen;
10° " Kritiek niveau " : een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld waarboven rechtstreekse schadelijke gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, doch niet voor de mens;
11° " Europese Richtlijnen betreffende de luchtkwaliteit " : Richtlijn 2008/50/EG van het Europees Parlement en de Raad van 21 mei 2008 betreffende de luchtkwaliteit en schonere lucht voor Europa, Richtlijn 2004/107/EG van het Europees Parlement en de Raad van 15 december 2004 betreffende arseen, cadmium, kwik, nikkel en polycyclische aromatische koolwaterstoffen in de lucht en de wijzigingsRichtlijnen;
12° " Overschrijdingsmarge " : het percentage van de grenswaarde voor luchtkwaliteit waarmee deze onder de door Richtlijn 2008/50/EG vastgelegde voorwaarden kan worden overschreden;
13° " Informatiedrempel " : een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder kwetsbare bevolkingsgroepen en voor wie een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
14° " Langetermijndoelstelling " : een niveau dat op lange termijn zou moeten worden bereikt, behalve waar dit niet door geproportioneerde maatregelen kan worden bereikt, met het doel de menselijke gezondheid en het milieu een doeltreffende bescherming te bieden;
15° " Zone " : het gehele grondgebied van het Gewest of een door het Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit afgebakend gedeelte van zijn grondgebied;
16° " PM10 " : deeltjes die een op grootte selecterende inlaat als omschreven in de referentiemethode voor bemonsteren en meten van PM10 EN 12341 passeren met een efficiencygrens van 50 % bij een aerodynamische diameter van 10 µm;
17° " PM2,5 " : deeltjes die een op grootte selecterende inlaat als omschreven in de referentiemethode voor bemonsteren en meten van PM2,5 EN 14907 passeren met een efficiencygrens van 50 % bij een aerodynamische diameter van 2,5 µm;
18° " Nationale streefwaarde inzake vermindering van de blootstelling " : een procentuele vermindering van de gemiddelde blootstelling van de Belgische bevolking die voor het referentiejaar wordt vastgesteld met het doel de schadelijke gevolgen voor de menselijke gezondheid te verminderen en die, waar mogelijk, binnen een bepaalde termijn moet worden bereikt;
19° " Gemiddelde-blootstellingsindex " : een gemiddeld niveau dat wordt bepaald op basis van metingen verricht door de Gewesten en gecoördineerd door IRCEL op stedelijke-achtergrondlocaties verspreid over het gehele grondgebied van België. Deze index geeft de blootstelling van de bevolking weer; hij wordt gebruikt om de nationale streefwaarde inzake vermindering van de blootstelling alsmede de blootstellingsconcentratieverplichting te berekenen;
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

### eu-reach-regulation-1907-2006 p-ad8ba1eba00e2390191ca54a (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
202-177-1
bifenyl-4-ylamine
4-aminobifenyl xenylamine
2
92-87-5
612-042-00-2
202-199-1
benzidine
3
95-69-2
202-441-6
4-chloor-o-toluïdine
4
91-59-8
612-022-00-3
202-080-4
2-naftylamine
5
97-56-3
611-006-00-3
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-fa106950edd35e135b228501 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
In afwijking van artikel 9.2.1, § 5 en onverminderd artikel 9.2.5 komen vanaf 1 januari 2022 enkel nog energieprestatiecertificaten residentiële gebouwen die zijn opgemaakt vanaf 1 januari 2019 in aanmerking voor de verplichting, vermeld in artikel 9.2.3 en artikel 9.2.3/1.
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75, lk-f38892ba-f78b-4ede-9c7c-35de470f567c)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (cited by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-decree-2010 p-94a8f039c69a392a7051b3ca (context by lk-c4ff7902-a8d4-4ee0-8076-005c8f37bc75)

```text
§ 1. Onder de voorwaarden, vermeld in dit artikel, kunnen schulden kwijtgescholden worden die het OCMW heeft ten aanzien van het Vlaamse Gewest in het kader van de toekenning van steun voor energetische renovatieprojecten van noodkoopwoningen, nadat een noodkoper in gebreke is gebleven bij de terugbetaling van een noodkooplening.
De kwijtschelding wordt beperkt tot het bedrag van de onbetaalde hoofdsom van de noodkooplening waarvoor de noodkoper in gebreke blijft, verminderd met een franchise van 750 euro per individuele lening die ten laste blijft van het OCMW.
De kwijtschelding kan alleen worden ingeroepen nadat het OCMW de lening aan de noodkoper heeft opgezegd overeenkomstig de bepalingen die zijn opgenomen in de leningsovereenkomst die is afgesloten tussen het OCMW en de noodkoper, en nadat het OCMW aanspraak heeft gemaakt op de realisatie van de gestelde zakelijke en persoonlijke zekerheden.
Als een kwijtschelding is verleend, worden alle bedragen die het OCMW ontvangt van de noodkoper die in gebreke blijft, onmiddellijk overgemaakt aan het Vlaamse Gewest. Daarbij kunnen eventuele gerechtskosten die met de verdere invordering gepaard gaan, in mindering worden gebracht.
Als de kwijtschelding volledig of gedeeltelijk wordt geweigerd door een fout of nalatigheid van het OCMW, ongeacht enig opzet daartoe, wordt de uitstaande schuld ten aanzien van het Vlaamse Gewest en voor het bedrag dat niet kwijtgescholden wordt, door het OCMW afgelost. Het VEKA kan daarvoor de modaliteiten bepalen.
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

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (cited by lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-dd477420-44e1-4085-8ac1-1c6a67433987)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (context by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (cited by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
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

