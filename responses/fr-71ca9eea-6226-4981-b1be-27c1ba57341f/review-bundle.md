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
  "seconds": 11.2,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.7,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 }
]
```

## lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6

- inputSha256: `cfff1f78643dea90a4f6d142521ad77683c3a70025ed0f68df8be22e563236f5`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-c01d6016091cdbc09638f6c3 (cited), flemish-soil-decree-2006/p-782098f44f9e4f28bf726989 (cited), flemish-soil-decree-2006/p-c5803b5221c7ce3804a8e1e8 (cited), flemish-soil-decree-2006/p-375d1fa3b9c06c13f44911e4 (context), flemish-soil-decree-2006/p-aaa729f70ffdbec0071a2e19 (cited), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context), flemish-soil-decree-2006/p-a31db5d01b7746f20ac2ad78 (context), flemish-soil-decree-2006/p-d96ad39b76af3009d5e3c281 (cited), flemish-soil-decree-2006/p-406a0ecbb067e42a2119058e (cited), flemish-soil-decree-2006/p-ef0a1ff512405e9cbd4fc1c5 (context), flemish-soil-decree-2006/p-0ebf46cecadaf3691d40b3e8 (context), flemish-soil-decree-2006/p-6b82063272e8429464dca946 (context), flemish-soil-decree-2006/p-1cc6f670adecf049a59f2ce5 (cited), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (context), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (cited), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (context), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (cited), flemish-vlarebo-2007/p-101096c59b3923db0f05d1e8 (context), flemish-soil-decree-2006/p-8881315440d742f4bfe95c7a (context), flemish-soil-decree-2006/p-d6a9228aef82a386affbb111 (cited), flemish-soil-decree-2006/p-6b8e210b7f4525e4e4c4908b (context), flemish-soil-decree-2006/p-079b58e863d442824e2833e5 (context), flemish-soil-decree-2006/p-b2a64a2f990014f0aa8d22d6 (cited), flemish-soil-decree-2006/p-4178dc85b1f1addb25eeefc2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6","kind":"prohibition","title":"Soil Decree art. 109, § 2 and § 3 (version from 22 June 2024): risk land that OVAM finds affected by serious historical soil contamination cannot be transferred until the transferor (or mandatary) has a full or limited soil remediation project with a conformity certificate, has undertaken towards OVAM to carry out the further remediation and any aftercare, and has provided financial security","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de grond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden vooraleer de overdrager of in voorkomend geval de gemandateerde :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"2° jegens OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-782098f44f9e4f28bf726989","versionId":"1505135","versionStart":"2024-06-22","quote":"3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-c01d6016091cdbc09638f6c3","versionId":"1505135","versionStart":"2024-06-22","quote":"duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-c5803b5221c7ce3804a8e1e8","versionId":"1505135","versionStart":"2024-06-22","quote":"§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"a) de overdracht onder levenden van het eigendomsrecht op een grond;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;"},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :"},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"d) de onteigening van gronden;"},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:"},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-406a0ecbb067e42a2119058e","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :"},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-aaa729f70ffdbec0071a2e19","versionId":"1505141","versionStart":"2024-06-22","versionEnd":"2999-12-31","quote":"§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-1cc6f670adecf049a59f2ce5","versionId":"1451112","versionStart":"2022-07-18","quote":"Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-743fb1bd6d5a1f144d8aee4c","versionId":"1510478","versionStart":"2024-07-20","quote":"kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan."},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-65e8bf9e35721e3e66d14632","versionId":"1106205","versionStart":"2008-06-01","quote":"kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-d6a9228aef82a386affbb111","versionId":"1368950","versionStart":"2019-04-07","quote":"In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard."},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-b2a64a2f990014f0aa8d22d6","versionId":"1368941","versionStart":"2019-04-07","quote":"2° Fonds: de rechtspersoon die erkend is conform artikel 14 van het samenwerkingsakkoord van 25 juli 2018;"},{"id":"e23","sourceId":"flemish-soil-decree-2006","passageId":"p-b2a64a2f990014f0aa8d22d6","versionId":"1368941","versionStart":"2019-04-07","quote":"4° samenwerkingsakkoord van 25 juli 2018: het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden."},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;"},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;"},{"id":"e26","sourceId":"flemish-soil-decree-2006","passageId":"p-d96ad39b76af3009d5e3c281","versionId":"1510479","versionStart":"2024-07-20","quote":"3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1."}],"actor":{"text":"The transferor (overdrager) of risk land or, where applicable, its mandatary (gemandateerde).","evidenceIds":["e1","e5"]},"action":{"text":"Cannot transfer the land before it has (1°) drawn up a full or a limited soil remediation project for which a conformity certificate was issued, (2°) entered into an undertaking towards OVAM to carry out the further soil remediation and any aftercare, and (3°) provided financial security for that undertaking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"OVAM finds, on the basis of the descriptive soil investigation report, the combined exploratory and descriptive report or the land information register, that the land is affected by serious historical soil contamination.","evidenceIds":["e1"]},{"text":"Historical means that the contamination arose before 29 October 1995; serious means that it poses or may pose a risk of adverse effects on people or the environment. Mixed contamination follows this regime if, on the split made under art. 27, the part from before that date is larger than or equal to the later part.","evidenceIds":["e7","e8","e14"]},{"text":"The land is risk land: a risk installation is or was established on it.","evidenceIds":["e5","e9"]},{"text":"There is a transfer of land within art. 2, 18°, among others the transfer inter vivos of ownership and the creation or ending inter vivos of a usufruct, long lease (erfpacht) or building right (opstal); expropriation is not a transfer.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"Art. 110, § 1: the transferor (or mandatary) need not meet § 2 if OVAM finds one of these grounds met: (1°) the contamination did not arise on the land to be transferred; (2°) a transferor that is a user cumulatively meets the conditions of art. 23, § 1, first paragraph; (3°) a transferor that is an owner cumulatively meets the conditions of art. 23, § 2, first paragraph, or those of its second paragraph. Points 2° and 3° add: a user or owner that meets those conditions for part of the contamination is exempt from the remediation duty for that part; the user is also exempt for the contamination, or the part of it, for which the operator present on the land does not meet the conditions of art. 23, § 1, and the owner for that for which the operator or user present on the land does not meet them. All this applies, unless OVAM shows one of the elements of art. 110, § 2 about a legal predecessor. Ground 1° is held in lk-788cd132-6f44-4478-8b49-37ef823d5212; the request deadline in lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a.","evidenceIds":["e15","e24","e25","e26","e16"]},{"text":"§ 3: without prejudice to art. 110, the article does not apply to contamination of the water bed that arose on the land to be transferred, nor to soil contamination of land caused by the spread of that water-bed contamination.","evidenceIds":["e6"]},{"text":"Art. 115, § 1: the transfer can still take place if the accelerated transfer procedure is followed (route held in lk-fab47f37-2b5b-40a6-96c1-6ad7d5978e25; its own conditions in lk-7f5e718f-635a-4544-9e64-ac9b3677aece).","evidenceIds":["e17"]},{"text":"Art. 102, § 1: arts. 104 to 115 do not apply to the transfer of a private unit in co-ownership for which art. 30 requires no exploratory soil investigation.","evidenceIds":["e18"]},{"text":"Art. 102bis: on a merger of municipalities risk land can be transferred without first meeting arts. 102 to 115.","evidenceIds":["e19"]},{"text":"VLAREBO art. 148: at a public sale where the acquirer takes over the duties under VLAREBO art. 147, the transfer can take place before the undertaking (2°) and the security (3°) are in place, if the sale conditions provide that the sale is dissolved when the acquirer does not meet them within 45 days after the transfer; the project with conformity certificate (1°) is not deferred.","evidenceIds":["e20"]},{"text":"Art. 82undecies: on a transfer of risk land, arts. 104 to 115 do not apply to the soil contamination for which the Fund (the legal person recognised under art. 14 of the cooperation agreement of 25 July 2018 on the remediation of petrol stations and heating-oil tanks, art. 82bis, 2° and 4°) has declared an application for intervention under title III of that agreement admissible and complete. Other contamination of the same land stays under these articles. The rule is recorded in lk-a5f67aec-a297-4b74-adc9-d6d73a2b6e79.","evidenceIds":["e21","e22","e23"]}],"timing":[{"text":"Before the transfer takes place; the article sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 109 is quoted in Codex version 1505135 (from 22 June 2024), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Construction relevance: concerns a construction company as a party to a transfer of its own yard, depot or development land; it is not a duty of a contractor that only carries out works on a client's land.","Points 1° to 3° are listed without a conjunction; they are read as cumulative because the transfer cannot take place before the transferor has done what the list states.","Not recorded here: how the security is given (VLAREBO arts. 8 to 12), who may take over the duties (VLAREBO art. 147, lk-17915250-6cd2-41f4-b088-a46d43abdce1) and what a full or limited remediation project contains. The amount of the security is set by OVAM per file and is unknown here.","Consequence of a breach (read, not recorded here): art. 116, § 2 lets the acquirer claim nullity of a transfer made in breach of \"afdeling II\" of the chapter; art. 116, § 3 makes the unlawful transfer of risk land unenforceable against OVAM. In the table of contents of the archived Codex file, title III, chapter VIII, \"Afdeling II Overdracht van risicogronden\" holds arts. 102 to 115, this article included.","Appeal (read, not recorded here): art. 112 opens the appeal of arts. 153 to 155 against OVAM decisions under arts. 109 and 110; its future version (Codex 1429128, start 3000-01-01, commencement unknown) contains only \"...\".","Unlike art. 104, the trigger is not that a soil remediation standard is exceeded but that the contamination is serious. The separate step of § 1 (descriptive soil investigation before the transfer) is not recorded here.","Title III of the cooperation agreement of 25 July 2018 was not read; what makes an application to the Fund admissible and complete is unknown here (art. 82undecies).","LR5 improvement 2026-12-23: added the exception of art. 82undecies; the art. 110, § 1 exception now names the partial exemption and the exemption because of an operator or user present on the land; the reservation on the place of the article in \"afdeling II\" was dropped after reading the table of contents.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e14"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for historical contamination and therefore this article."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e15","e16","e19","e24","e25","e26"],"note":"Start of the archived Codex Vlaanderen version of Arts. 102bis and 110, the latest start among the quoted passages of the Flemish Soil Decree. An earlier wording may have applied before this date. Art. 109, which holds the prohibition, is archived in a version from 22 June 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b935c1f8-2ae2-4188-924a-8a8362fdb714

- inputSha256: `3ad7c3676b19d42b362a785d2b63d6f1539684fd2d720e131c095710328387d0`
- dependencyDigests: `{"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf": "3f3fe05446df00d6d554aac2ebac2336a746a4644c8f3f782ebb44bdf0308353", "lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d": "5d09ae76d4eb9e7308fa5ff040eea782f3900c178db77554affa79603c888686", "lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa": "ff7303c73c98dbb4bcd3184782b8d477307ef14519d2f4926c916cb41e75db71"}`
- passages: flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (cited), flemish-soil-decree-2006/p-d39862839ecea9f602fc9987 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-805781e70a875e078c999b03 (context), flemish-soil-decree-2006/p-f39aeb08677712aacede904c (cited), flemish-soil-decree-2006/p-7dbe95c7eaeb0dff7894f8cc (cited), flemish-soil-decree-2006/p-f3ecca7de2875d3d2b33a305 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b935c1f8-2ae2-4188-924a-8a8362fdb714","kind":"financial","title":"Soil Decree art. 25, § 2 (version from 1 January 2015): for historical soil contamination, the liability that a person meeting the conditions of art. 23, § 1 or § 2 may incur under the rules from before 29 October 1995 based on mere ownership or mere custody of the land is limited to the costs needed to prevent the contamination from spreading further or posing an immediate danger","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-e39af1f37324af9f3400134b","versionId":"1248591","versionStart":"2015-01-01","quote":"§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-7dbe95c7eaeb0dff7894f8cc","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"voor 1 januari 1993 een verontreinigde grond heeft verworven"}],"actor":{"text":"A person that meets the conditions of art. 23, § 1 (operator or user) or § 2 (owner), for example a construction company that owns or rents a yard with old contamination it did not cause.","evidenceIds":["e1","e6","e7"]},"action":{"text":"Its liability for the costs and further damage of art. 25, § 1 is limited to the amount of the costs needed to prevent the soil contamination from spreading further or posing an immediate danger.","evidenceIds":["e1"]},"conditions":[{"text":"The contamination is historical (it arose before 29 October 1995).","evidenceIds":["e2","e3"]},{"text":"The liability rests on the rules from before 29 October 1995 that attach it to the mere ownership or the mere custody (bewaking) of the land.","evidenceIds":["e1"]},{"text":"Operator or user (art. 23, § 1), cumulatively: it did not cause the contamination itself, and the contamination arose before it became operator (or user) on the land.","evidenceIds":["e4","e5","e6"]},{"text":"Owner (art. 23, § 2), cumulatively: it did not cause the contamination itself, the contamination arose before it became owner, and it did not know and ought not to have known of it when it became owner. Art. 23, § 2 also has a separate rule for an owner that acquired the land before 1 January 1993, did not cause the contamination and has since used the land only privately.","evidenceIds":["e7","e8","e9","e10"]}],"quantities":[{"text":"No fixed amount: the cap is the cost needed to prevent further spread or an immediate danger.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 25 is quoted in Codex version 1248591 (from 1 January 2015), without an end date and without an archived future version. Art. 23 is quoted in Codex version 1248590 (from 1 January 2015, publisher end 2999-12-31, a placeholder); an archived future version (Codex 1429112, publisher start 3000-01-01) has an unknown commencement. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","The older rules themselves are not archived; whether any of them makes a given owner or keeper liable is unknown here.","The text does not extend the cap to a person who caused the contamination, or to liability on another basis such as fault or contract.","Whether an exemption decision of OVAM under art. 23 is needed for the cap, or only that the conditions are met, is not stated; the effect of art. 23, § 3 (legal predecessor) on the cap is not stated either. Both are unknown.","For contamination that arose after 28 October 1995 the parallel cap is in art. 16, § 3 (lk-24e72833-1ef7-458a-961e-2fd2b04a6753).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa","evidenceIds":["e2","e1"],"note":"The cap limits the liability that art. 25, § 1 refers to the older rules."},{"type":"DEPENDS_ON","target":"lk-56844d6f-1f54-4af3-a418-7cb377ecacdf","evidenceIds":["e1","e4","e5"],"note":"The cap uses the conditions of art. 23, § 1 for the operator."},{"type":"DEPENDS_ON","target":"lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d","evidenceIds":["e1","e6"],"note":"Art. 23, § 1, third paragraph applies those conditions to the user."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest start among the quoted passages of the Flemish Soil Decree. An earlier wording may have applied before this date. Art. 25, which holds the limit, is archived in a version from 1 January 2015, so the limit itself is probably older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d

- inputSha256: `5d09ae76d4eb9e7308fa5ff040eea782f3900c178db77554affa79603c888686`
- dependencyDigests: `{"lk-8bb33908-f61d-4dad-b179-d3ffab6be519": "c92a0b36b8d1e4e514d448d64222d4ad505afe99bc19ec16ac13a7d63c2f5825"}`
- passages: flemish-soil-decree-2006/p-805781e70a875e078c999b03 (context), flemish-soil-decree-2006/p-f39aeb08677712aacede904c (cited), flemish-soil-decree-2006/p-7dbe95c7eaeb0dff7894f8cc (context), flemish-soil-decree-2006/p-f3ecca7de2875d3d2b33a305 (cited), flemish-soil-decree-2006/p-14c2349752953b82f8752a96 (context), flemish-soil-decree-2006/p-09ebf02a9f42d7279c66e14b (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (cited), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d","kind":"exception","title":"Soil Decree art. 23, § 1, third paragraph (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): for historical soil contamination, the operator's exemption rules apply mutatis mutandis to the user, so the user is not obliged to carry out the descriptive soil investigation or soil remediation if OVAM finds that the user cumulatively did not cause it and that it arose before the user became user, with partial exemption for part of the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-f3ecca7de2875d3d2b33a305","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-b456f89019a75ff3a172411b","versionId":"1510477","versionStart":"2024-07-20","versionEnd":"2999-12-31","quote":"3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"}],"actor":{"text":"The user (gebruiker, art. 2, 17°) referred to in art. 22, first paragraph, 2°.","evidenceIds":["e1","e6"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation when OVAM so finds.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applied mutatis mutandis to the user: OVAM finds, on the basis of the land's file or the user's reasoned position, that the user cumulatively did not cause the contamination itself and that it arose before the user became user of the land. The text of § 1 says 'exploitant'; reading it as 'gebruiker' follows from the 'overeenkomstige toepassing' in the third paragraph.","evidenceIds":["e1","e2"]},{"text":"Where the conditions are met for part of the contamination, the user is exempted for that part.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Art. 23, § 3: the user is nevertheless obliged if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership.","evidenceIds":["e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248590) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429112) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 23, § 1, third paragraph in the future version (version 1429112, passage p-5de7875164d08857e122c621, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248590) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","When the operator and the user are both exempted, OVAM summons the owner under art. 22, first paragraph, 3°.","Procedure: VLAREBO art. 52 (lk-86de62e5-1c49-405d-8190-28d436cecfc9, unreviewed).","Negative scenario: a user that itself caused the historical contamination (before 29 October 1995) is not exempt.","Exceptions checked in arts. 22, 23 (§§ 2-5), 25, 110 and 132: only § 3 derogates from the exemption itself.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8bb33908-f61d-4dad-b179-d3ffab6be519","evidenceIds":["e1","e5"],"note":"Art. 22, 3° shifts the summons to the owner when operator and user are 'vrijgesteld ... met toepassing van artikel 23, § 1'; the user is covered through § 1, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 22, the latest start among the quoted passages of the Flemish Soil Decree. An earlier wording may have applied before this date. Art. 23, which holds the exemption, is archived in a version from 1 January 2015, so the exemption itself is probably older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No real end date. The archive shows the placeholder 31 December 2999 for a later version whose start the Flemish Government still has to set. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c23504bf-1170-45d4-bfeb-f0763415208c

- inputSha256: `c70eaecdc3d2fddf9cf7cb00c68ab87976d5177dd5be5288b45c52beee7fac4a`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-3d7408b9940fbf65162fbb66 (context), flemish-soil-decree-2006/p-cfe0f5404a9f5aea595be73e (cited), flemish-soil-decree-2006/p-d552ec4666873af1e35b3a36 (context), flemish-vlarebo-2007/p-275a7ab8bc2dc879000dafe7 (context), flemish-vlarebo-2007/p-b2fec9a6ae9ef50980dfefdd (cited), flemish-vlarebo-2007/p-274654b9aaab19d3017fdebb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c23504bf-1170-45d4-bfeb-f0763415208c","kind":"amendment","title":"Soil decree legacy reference replacement","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-cfe0f5404a9f5aea595be73e","versionId":"1083156","quote":"§ 3. In alle wetteksten waarin verwezen wordt naar het decreet van 22 februari 1995 betreffende de bodemsanering moet dit gelezen worden als een verwijzing naar dit decreet."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-b2fec9a6ae9ef50980dfefdd","versionId":"1106293","versionStart":"2008-06-01","quote":"Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008."}],"actor":{"text":"Person interpreting statutory references","evidenceIds":["e1"]},"action":{"text":"References to soil remediation decree of 22 February 1995 are read as references to this decree.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 176. (Codex version 1083156; publisher start unknown, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e2"],"note":"Start of the Flemish Soil Decree of 27 October 2006 except Art. 176 § 2 (Art. 236 of VLAREBO, the Flemish Government Decree of 14 December 2007). The quoted rule is Art. 176 § 3. The Codex shows no version date for that article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23

- inputSha256: `c15c57ccb7edffabbc3dd49c5a9ec83edabb65c1d5f950c121aebb6d7704fb43`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-09ebf02a9f42d7279c66e14b (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (cited), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (context), flemish-soil-decree-2006/p-c997bb60f1c5e309e620a24b (context), flemish-soil-decree-2006/p-0aa21fcb5abc9e7848961a3a (cited), flemish-soil-decree-2006/p-4b6e341ccf1ce13227159a0d (cited), flemish-soil-decree-2006/p-1c4ae7e49f97483b568cafa2 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-805781e70a875e078c999b03 (context), flemish-soil-decree-2006/p-f39aeb08677712aacede904c (cited), flemish-soil-decree-2006/p-7dbe95c7eaeb0dff7894f8cc (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23","kind":"obligation","title":"Soil Decree art. 22, first paragraph, 1° (current version from 20 July 2024; the future version, commencement unknown, keeps this wording): when OVAM considers that historical soil contamination (art. 19) must undergo a descriptive soil investigation or priority soil remediation, OVAM summons to carry it out the operator (exploitant under DABM title V) of a permit- or notification-bound installation or activity established on the land where the contamination arose","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b456f89019a75ff3a172411b","versionId":"1510477","versionStart":"2024-07-20","versionEnd":"2999-12-31","quote":"Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-b456f89019a75ff3a172411b","versionId":"1510477","versionStart":"2024-07-20","versionEnd":"2999-12-31","quote":"1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-0aa21fcb5abc9e7848961a3a","versionId":"1248587","versionStart":"2015-01-01","quote":"§ 1. Op gronden met historische bodemverontreiniging wordt overgegaan tot een beschrijvend bodemonderzoek als er duidelijke aanwijzingen zijn van een ernstige bodemverontreiniging."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-4b6e341ccf1ce13227159a0d","versionId":"1248587","versionStart":"2015-01-01","quote":"§ 2. Op gronden met historische bodemverontreiniging wordt overgegaan tot bodemsanering als het beschrijvend bodemonderzoek de aanwezigheid van een ernstige bodemverontreiniging aantoont."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-f39aeb08677712aacede904c","versionId":"1248590","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"}],"actor":{"text":"The operator (exploitant under title V of the DABM decree of 5 April 1995) of a permit- or notification-bound installation or activity established on the land where the historical soil contamination arose. Under the archived DABM (art. 5.1.1, 4° and 5°, version from 3 November 2026) the exploitant is the natural or legal person who operates a classified installation or for whose account it is operated, and operating includes starting and carrying out classified activities.","evidenceIds":["e2","e7","e8"]},"action":{"text":"Is the person OVAM formally summons (aanmaant) to carry out the descriptive soil investigation or priority soil remediation.","evidenceIds":["e1"]},"conditions":[{"text":"OVAM considers that historical soil contamination referred to in art. 19 must undergo a descriptive soil investigation or, as a priority, soil remediation.","evidenceIds":["e1"]},{"text":"Art. 19: a descriptive investigation follows where there are clear indications of serious soil contamination, and remediation where the investigation shows serious soil contamination; historical contamination arose before 29 October 1995.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Where the operator is exempted under art. 23, § 1 (not caused by it; arose before it became operator), OVAM summons the user instead (art. 22, 2°; separate records), subject to art. 23, § 3.","evidenceIds":["e6"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 22, first paragraph in the future version (version 1429111, passage p-266d10bbe0f0f19cfcd7d3b1, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1510477) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. A contractor that itself carries out a permit- or notification-bound classified installation or activity on a client's land may be its operator (see the DABM line below; whether it is 'gevestigd' there is unknown). Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","Negative scenario: for historical contamination without clear indications of serious soil contamination, art. 19 triggers no investigation and OVAM does not summon under art. 22; and unlike new contamination, the duty for historical contamination arises through OVAM's summons, not independently.","Art. 132 (water-bottom contamination): the archive lists version 1505144 (passage p-d9dc8fd43804ca0f0b80fb8f) among future versions, but its publisher start is 6 December 2026 with start condition 'SpecifiedDate', and the previous version 1248663 ends 5 December 2026, so by publisher metadata version 1505144 applies from 6 December 2026. Its § 1 places the remediation duty for the contamination of art. 130, § 2 on the water-bottom manager; where the water-bottom investigation establishes on which land the contamination arose, on the person referred to in art. 22 (second paragraph); and where it establishes the land of origin of only part of the contamination, jointly on the water-bottom manager and the person or persons referred to in art. 22, pre-financed according to a distribution key OVAM sets; all interested parties may appeal OVAM's decision on that key to the Flemish Government under arts. 153 to 155 (third and fourth paragraphs). Not researched further here.","Exceptions checked in arts. 19, 22, 23, 25, 27, 110 and 132: art. 23 (exemption) and art. 132 (water bottoms) recorded or noted; transfer exemptions (art. 110) not recorded here.","Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).","LR5 improvement 2026-12-11: the DABM definition was read in the archive (flemish-dabm-decree-1995, art. 5.1.1, passage p-a3b8677900575155d26288ba; only the version from 3 November 2026 is archived, so whether earlier versions read the same is unverified). In title V the exploitant is the natural or legal person who operates a classified installation or for whose account it is operated (4°), and 'exploiteren' includes starting and carrying out classified activities (5°); temporary installations and activities linked to a construction site (at most one year) are those the Flemish Government designates (11°). So a contractor that itself carries out a permit- or notification-bound classified installation or activity on a client's land may be its operator, not only a possible user. Which of a contractor's site activities are classified (the classification list, indelingslijst, was not read) and whether a temporary site installation or activity is 'gevestigd' on the land where the contamination arose within the meaning of this provision are not settled by the archived text and remain unknown.","LR5 improvement 2026-12-11: the art. 132 note was corrected: version 1505144 is dated from 6 December 2026 and is not a future-only version; its joint duty for partly traced water-bottom contamination is now mentioned.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8"],"note":"Latest start among the quoted passages: the archived version of Art. 5.1.1 of the decree of 5 April 1995 (DABM), which holds the definitions of operator and operating. Art. 22 of the Flemish Soil Decree, which holds the summons rule, is archived in a version from 20 July 2024, so the rule itself is probably older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No real end date. The archive shows the placeholder 31 December 2999 for a later version whose start the Flemish Government still has to set. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa

- inputSha256: `ff7303c73c98dbb4bcd3184782b8d477307ef14519d2f4926c916cb41e75db71`
- dependencyDigests: `{"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502": "51322e9f0455c17b5e363ec7193ea805b28d00125a19f1977f47921af94c13ac"}`
- passages: flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (context), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (cited), flemish-soil-decree-2006/p-bacf8683910d5749eca62bf4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa","kind":"reference","title":"Soil Decree art. 25, § 1 (version from 1 January 2015): for historical soil contamination, liability for the costs made under the decree for the descriptive soil investigation, the water-bed investigation, the remediation and the other measures of chapter VI, and for damage caused by them, is determined by the liability rules that applied before 29 October 1995","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-bcb362d4612071d6ae150623","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing."}],"actor":{"text":"Whoever is liable under the older rules, for example a construction company whose former yard or works caused the contamination; the article names no person.","evidenceIds":["e1"]},"action":{"text":"Its liability for the costs and damage is determined by the liability rules that applied before 29 October 1995, not by the rule for new contamination in art. 16.","evidenceIds":["e1"]},"conditions":[{"text":"The contamination is historical: it arose before 29 October 1995.","evidenceIds":["e1","e2"]},{"text":"Mixed contamination follows the provisions for historical contamination if, on the split made under art. 27, the part from before 29 October 1995 is larger than or equal to the later part.","evidenceIds":["e3"]}],"timing":[{"text":"The dividing date is 29 October 1995: the date on which the contamination arose decides, not the date on which the costs are made.","evidenceIds":["e1","e2"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 25 is quoted in Codex version 1248591 (from 1 January 2015), without an end date and without an archived future version; earlier versions are not archived. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","What the rules from before 29 October 1995 say (who is liable, whether fault is needed, limitation periods) is not in the archived text and is unknown here. This record therefore supports no conclusion that a given company is or is not liable.","That art. 16 does not apply to historical contamination follows from art. 25 giving its own rule for it; art. 16 itself does not state its time limit.","Cost liability is separate from the duty to investigate or remediate after a summons by OVAM (arts. 22 and 23). The cap for a mere owner or keeper is held in lk-b935c1f8-2ae2-4188-924a-8a8362fdb714.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-0cbb4de1-3aa6-4587-ae79-2a30bc886502","evidenceIds":["e3"],"note":"Art. 27, § 2 decides whether mixed contamination follows the regime for historical contamination."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 2, the latest start among the quoted passages of the Flemish Soil Decree. An earlier wording may have applied before this date. Art. 25, which holds the rule, is archived in a version from 1 January 2015, so the rule itself is probably older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07fa74d0-855f-454c-8f7d-be38f9dea8db

- inputSha256: `b46d7e6f35762f44653c6192de21b1c2300cba6d85f1c1c27e5695bb80c0b738`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07fa74d0-855f-454c-8f7d-be38f9dea8db","kind":"obligation","title":"Flemish traffic regulation art. 55 (from 1 June 2027): signalling works on the public road is the duty of whoever carries out the works; priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may only be placed with the authorisation of the Flemish minister or delegate (motorways) or the mayor or delegate (other public roads), the authorisation always names the signs used, and the executor removes them as soon as the works end","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e8","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."}],"actor":{"text":"Whoever carries out works on the public road in the Flemish Region (contractor or other executor).","evidenceIds":["e1"]},"action":{"text":"Signals the works; places priority, prohibition, mandatory, stopping and parking signs or temporary lane markings only with the required authorisation, and removes them as soon as the works end.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Authorisation from the Flemish minister for mobility and transport or the minister's delegate on a motorway, and from the mayor or the mayor's delegate on any other public road.","evidenceIds":["e3","e4"]},{"text":"The authorisation always specifies the signs to be used.","evidenceIds":["e5"]}],"timing":[{"text":"The duty applies from 1 June 2027. The decree of 26 June 2026 replaced the earlier start date of 1 September 2026 in art. 62. Until then this rule is not in force.","evidenceIds":["e7","e8"]},{"text":"Signs placed under the authorisation are removed as soon as the works have ended.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","Art. 52 (passage p-57ae1811c145dda158379e08) lets the two Flemish ministers jointly set the minimum dimensions and special placement conditions of traffic signs and the way works and obstructions are signalled; it is a delegation to the ministers, not a condition of the art. 55 duty, and is not claimed here. Their joint decree is not archived; whether the ministerial decree of 7 May 1999 continues to apply in Flanders is unknown (see REG-21d350fa).","Art. 55 does not say that the authorisation must be kept on site; this proposition claims no such duty.","Flie could keep, per site, the authorisation reference, the signs it names and the date they were removed as the company's own record; it should not decide whether an authorisation is needed.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2), which is not archived with this source and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 24 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-traffic-regulation-government-decree-2024-07-19 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e7","e8"],"note":"Future rule: Art. 62 of the Flemish Government Decree of 19 July 2024 brings it into force on 1 June 2027, as changed by Art. 1 of the decree of 26 June 2026. The Justel header still shows the older date of 1 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7

- inputSha256: `504cd2f5fbceb4f290457894f4745a11ff8829adfe2bb61ed9b97652b5814d34`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-e2bbb6811dbf33a7c42fe427 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6a3ffd3cfd288f888e55db54 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-85e18185c3a0ba600d89bf96 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-2afff791fdb8f0231bc4a29d (context), flemish-traffic-regulation-government-decree-2024-07-19/p-a4b8549961f39363b14fa27b (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-c12b76eeef1db2c3541c1135 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6668cd77f0620334ac99112c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-12aea6a5af80fb8c9fb45508 (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-c3f1947af061f67c2e1e7d7f (context), flemish-traffic-regulation-start-date-decree-2026-06-26/p-e76976572aeebbd8240d5fb6 (cited), flemish-traffic-regulation-start-date-decree-2026-06-26/p-11487f03f7ac0f1d22812b56 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7","kind":"deadline","title":"Flemish traffic regulation (government decree of 19 July 2024) arts. 1, 2, 61 and 62: the decree applies within the Flemish Region to traffic on and use of the public road, except rail vehicles that use the public road; art. 61 repeals the Road Code of 1 December 1975 (the preamble states that the federal government and the regions repeal it at the same time); it enters into force on 1 June 2027 under art. 62 as amended by art. 1 of the decree of 26 June 2026 (in force 20 July 2026), although the document header still states 1 September 2026; terms not defined in art. 2 take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road, with which the preamble says the decree is read together","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-6a3ffd3cfd288f888e55db54","quote":"Publicatie: 20 september 2024"},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-6a3ffd3cfd288f888e55db54","quote":"Inwerkingtreding : 1 september 2026"},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>"},{"id":"e5","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e6","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a4b8549961f39363b14fa27b","quote":"- Het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt gelijktijdig opgeheven door de federale overheid en de gewesten."},{"id":"e7","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-a4b8549961f39363b14fa27b","quote":"- Dit besluit moet worden gelezen in samenhang met het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg. Beide teksten zijn complementair."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan."},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-ef7342bb6ef4a67ffe9c3007","quote":"Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024."},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."},{"id":"e11","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”."},{"id":"e12","sourceId":"flemish-traffic-regulation-start-date-decree-2026-06-26","passageId":"p-e76976572aeebbd8240d5fb6","versionStart":"2026-07-20","quote":"ART 1. (vanaf 2026-07-20)"}],"actor":{"text":"Road users in the Flemish Region, including a company's drivers, vehicles and works on the public road, except rail vehicles that use the public road.","evidenceIds":["e8","e10"]},"action":{"text":"Apply the Flemish traffic regulation from its entry into force in place of the 1975 Road Code (art. 61), with undefined terms read in the meaning of the royal decree of 3 June 2024 (art. 2).","evidenceIds":["e3","e5","e9"]},"conditions":[{"text":"Applies within the Flemish Region to traffic on, and use of, the public road.","evidenceIds":["e8"]},{"text":"Terms not defined in art. 2 take the meaning given in the royal decree of 3 June 2024.","evidenceIds":["e9"]},{"text":"Context only, not an operative rule: the preamble (Motivering) states that the royal decree of 1 December 1975 is repealed at the same time by the federal government and the regions and that this decree must be read together with the royal decree of 3 June 2024, the two texts being complementary; the operative provisions are art. 61 (repeal) and art. 2, second subparagraph (definitions).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Rail vehicles that use the public road are outside the scope of the decree (art. 1, second subparagraph).","evidenceIds":["e10"]}],"timing":[{"text":"Published in the Belgian Official Gazette on 20 September 2024.","evidenceIds":["e1"]},{"text":"Entry into force 1 June 2027 (art. 62; art. 1 of the decree of 26 June 2026, in force 20 July 2026, replaced '1 september 2026' by '1 juni 2027'); the header's 1 September 2026 was not updated.","evidenceIds":["e2","e3","e4","e11","e12"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The regional register (REG-21d350fa) already notes the 1 June 2027 date and that the federal, Brussels and Walloon texts start the same day; the federal royal decree of 3 June 2024 is not part of this source.","Until 1 June 2027 any display in Flie should keep citing the rules in force (the 1975 Road Code) and show the Flemish articles as coming rules.","LR5 improvement 2026-12-23: two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found the art. 1 exclusion of rail vehicles missing and the preamble used as law. Added art. 1, second subparagraph (e10) to the title, actor and exceptions. e6 and e7 are statements of the preamble ('Motivering'), not operative provisions: that the federal government and the regions repeal the 1975 Road Code at the same time and that the decree is read together with the royal decree of 3 June 2024 are stated only as the preamble's words; the operative links are art. 61 (repeal, e5) and art. 2, second subparagraph (definitions, e9). The repeals by the federal government and the other regions are not shown by this source. The start date now also rests on the archived amending decree of 26 June 2026 (source flemish-traffic-regulation-start-date-decree-2026-06-26, art. 1, e11 and e12). Scope, repeal and commencement stay in one record because they state what enters into force on that date.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e3","e11"],"note":"Future rule: Art. 62 of the Flemish Government Decree of 19 July 2024 brings it into force on 1 June 2027, as changed by Art. 1 of the decree of 26 June 2026. The Justel header still shows the older date of 1 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4759219-47fb-4299-8358-b44829055791

- inputSha256: `99367c8c7358a9b0e58055254e98f089b814f1ca231dc0c27c4ff2b201bcfabd`
- dependencyDigests: `{}`
- passages: flemish-traffic-regulation-government-decree-2024-07-19/p-3ed3dea76d348b6f0c5c7558 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-fc8093fe6b05dd74f405721c (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-22ee60a43792c562e2ed25ea (context), flemish-traffic-regulation-government-decree-2024-07-19/p-6668cd77f0620334ac99112c (context), flemish-traffic-regulation-government-decree-2024-07-19/p-744580074a94b9e2d2a27771 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ef7342bb6ef4a67ffe9c3007 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (context), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4759219-47fb-4299-8358-b44829055791","kind":"prohibition","title":"Flemish traffic regulation art. 7 (from 1 June 2027): it is prohibited to throw, place, leave behind or drop objects or substances on the public road","jurisdiction":"BE-VLG","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-fc8093fe6b05dd74f405721c","quote":"Art. 7. Het is verboden om voorwerpen of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-744580074a94b9e2d2a27771","quote":"Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit."},{"id":"e3","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Any road user, including a contractor's staff and vehicles leaving a site; rail vehicles that use the public road are outside the decree.","evidenceIds":["e1","e2"]},"action":{"text":"Does not throw, place, leave or drop objects or substances (for example materials, debris or mud) on the public road.","evidenceIds":["e1"]},"exceptions":[{"text":"Rail vehicles that use the public road are outside the scope of the Flemish traffic regulation (art. 1, second subparagraph).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Flemish government decree of 19 July 2024 establishing the Flemish traffic regulation (Gazette 20 September 2024, text updated to 10 July 2026; SHA-256 2edd9dd4…). The extraction replaces some characters (§, °, ë) with a replacement character; the quotations keep it. Art. 62, as amended by the decree of 26 June 2026, sets entry into force on 1 June 2027, while the document header still reads 1 September 2026; on 9 December 2026 this rule is read as not yet in force, and the 1975 Road Code applies until then. Not verified against the Belgian Official Gazette.","The examples (materials, debris, mud) are illustrations, not words of the article. Placing materials or containers on the road with a municipal occupation permit is governed by other rules (municipal police regulations, not read); whether such a permit lifts this prohibition was not examined.","Terms take the meaning of the federal royal decree of 3 June 2024 on the Code of the public road (art. 2). That royal decree is archived as public-road-code-royal-decree-2024; its definitions (art. 2), including that of the public road, were not read for this record.","LR5 improvement 2026-12-23: corrected the limitation that said the royal decree of 3 June 2024 was not archived, and added the art. 1 exclusion of rail vehicles (e2). The federal Code, art. 7, § 3 (public-road-code-royal-decree-2024, passage p-ada8952f5234015ac3ef38e4, lk-7b7d082d-fbab-44af-8479-800fb6efc718) prohibits hindering or endangering traffic by throwing, placing, leaving or dropping objects, litter or substances on the public road; the Flemish art. 7 prohibits the act itself without that hindrance condition. They overlap but are not duplicates, and how the two apply together is not settled here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-06-01","evidenceIds":["e3"],"note":"Future rule: Art. 62 of the Flemish Government Decree of 19 July 2024 brings it into force on 1 June 2027. The Justel header still shows the older date of 1 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76bd7e3a-4248-47d2-8ec3-4581a917598c

- inputSha256: `84a30a0b416491cebc5891bb55a6d66e20545c1c9e8e764e94ac806ae83abc11`
- dependencyDigests: `{}`
- passages: flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-aab14f4acf0f5304824a15c7 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-f9cefbd18e93a914646d70d0 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-7ae35afb6a4c23ccab2f15de (context), flemish-unnavigable-watercourses-act-1967-12-28/p-3b5b94350d786823fee390cb (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-f74188696ddc3e9eb3beb0f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76bd7e3a-4248-47d2-8ec3-4581a917598c","kind":"obligation","title":"Law of 28 December 1967 on unnavigable watercourses, art. 12 (Codex Vlaanderen version from 20 July 2024): persons other than the competent water manager may carry out improvement works (inrichtingswerken) or other works on, over or under an unnavigable watercourse only after obtaining an authorisation (machtiging) of the competent water manager; a favourable advice of the water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as that authorisation if its conditions are imposed in the permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen."},{"id":"e5","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;"},{"id":"e6","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt."},{"id":"e7","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:"},{"id":"e8","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid."},{"id":"e9","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid."},{"id":"e10","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e11","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid."},{"id":"e12","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;"},{"id":"e13","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder."},{"id":"e14","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"1° de provincie;\n2° de gemeente, polder of watering;\n3° het betrokken publiek;"}],"actor":{"text":"Anyone other than the competent water manager who carries out works on, over or under an unnavigable watercourse, for example a construction company working on a bank, culvert or crossing.","evidenceIds":["e1"]},"action":{"text":"Must obtain an authorisation of the competent water manager before carrying out the works; the water manager supervises the execution against the authorisation and permits.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The works are improvement works (works to construct or change the bed, bank, course, or water-retaining and water-control structures on or along the watercourse) or other works on, over or under the watercourse.","evidenceIds":["e1","e5"]},{"text":"An unnavigable watercourse is a river or brook not classified as navigable, downstream of the point where its catchment area is at least 100 hectares (plus watercourses classified under arts. 4 and 4bis).","evidenceIds":["e6","e12"]},{"text":"The works must not hinder the approved river basin management plans and must be compatible with the objectives of art. 1.2.2 of the Integrated Water Policy Decree; the authorisation may impose conditions to bring the works in line with those requirements.","evidenceIds":["e2","e10"]}],"exceptions":[{"text":"A favourable advice of the competent water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as authorisation, provided any conditions of that advice are imposed in the permit; where the authorisation is integrated in the environmental permit for urban-development acts, the appeal to the Flemish Government under art. 19 lapses. The deemed authorisation through a favourable advice does not affect art. 9, § 2, or the precarious right of use of the water manager's domain (art. 12, § 1, fourth subparagraph).","evidenceIds":["e3","e9","e13"]}],"timing":[{"text":"The applicant for the authorisation may appeal to the Flemish Government within sixty days from the third day after the decision was sent or otherwise came to their knowledge; the province, the municipality, polder or watering and the public concerned may also appeal (art. 19).","evidenceIds":["e7","e8","e11","e14"]}],"quantities":[{"text":"Catchment area of at least 100 hectares for a watercourse to be unnavigable in the sense of the law; appeal within sixty days.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the law of 28 December 1967 on unnavigable watercourses (flemish-unnavigable-watercourses-act-1967-12-28, SHA-256 8fe7bd30…); art. 12 is quoted in its version from 20 July 2024, art. 1 from 26 September 2022 and art. 19 from 15 June 2024. Later amendments were not checked.","Art. 14 of the law, which art. 35, § 9 of the Environmental Permit Government Decree still names together with art. 12, is shown without text in the version from 29 June 2019, and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; see the art. 35, § 9 proposition (lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d).","Who is the competent water manager of a given watercourse (Flemish Environment Agency, province, municipality, polder or watering), the classification of the watercourse and the separate authorisation for public ditches under art. 23ter, § 2 were not worked out here. Navigable waterways and the ban on works in the five-metre strip under other rules are outside this proposition.","For Flie: whether a job needs this authorisation depends on facts Flie cannot verify. Flie may at most record the company's own note that an authorisation or integrated advice exists for a site, as unvalidated office data.","LR5 improvement 2026-12-23: added the reservation of art. 12, § 1, fourth subparagraph (e13), which the Opus reviews of packages lp-76ebe38e3b498343bdcee9c0 and lp-6a98f951f92a63f3366e6dcf found missing, and the other appellants of art. 19 (e14). What art. 9, § 2 provides was not read. The art. 19 appeal stays in this record as the remedy against the authorisation decision; a separate record for it was not made.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e1","e2","e3","e4","e10","e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 12 of the Act of 28 December 1967 on unnavigable watercourses, the latest start among the quoted passages. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b0de976-a97c-404c-9778-39bce6ef86a8

- inputSha256: `7fcfc697e09aad3f9ccaf349ade516d4151633bd1cd1908ed59e35d9f5b5175c`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-0b564fa0820959decd886341 (context), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (cited), flemish-vlarebo-2007/p-b294012d1bf4cfa391bfff1b (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b0de976-a97c-404c-9778-39bce6ef86a8","kind":"reference","title":"VLAREBO Annex I: historical rubric 33.1. category O","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"33.1."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-e6a6b51961651870335f8bc3","versionId":"1356683","versionStart":"2019-04-01","quote":"O"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 33.1.: De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category O for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 29, row 1 (global row 669); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1241ac74-12bd-45b8-9241-925e1d39cefe

- inputSha256: `31e739fd23d4cdec067a89e1c4b2e9ddf033e62e66191ba0c0568f78d7768c67`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5f83ff6dde1a5a1aef8be61f (context), flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (cited), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1241ac74-12bd-45b8-9241-925e1d39cefe","kind":"reference","title":"VLAREBO Annex I: historical rubric 15.5. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"15.5."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-73f4066aabe0c68c1915ab42","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation described by historical rubric 15.5. (STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-12462556-0a51-4887-b581-7eab1a0afa72

- inputSha256: `6b454d3f80eb566669d60bc30249d52fbe8e6b9fff0814a37b0384bef21b6d23`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d23f48e03108987045f06718 (cited), flemish-vlarebo-2007/p-3aef641f254c64256eea8db5 (cited), flemish-vlarebo-2007/p-c46ec4e4f05399fc1732b2a6 (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12462556-0a51-4887-b581-7eab1a0afa72","kind":"reference","title":"VLAREBO Annex I (version from 1 April 2019): historical rubric 2.2.1 a), storage and sorting of inert waste, category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en nuttige toepassing van afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.1."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"Opslag en sortering van:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"a)"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"inerte afvalstoffen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3aef641f254c64256eea8db5","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-d23f48e03108987045f06718","versionId":"1356683","versionStart":"2019-04-01","quote":"inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation whose operation began before 1 June 2015 and that matches archived rubric 2.2.1 a). The table classifies installations; it does not name a contractor.","evidenceIds":["e2","e3","e5","e6","e8"]},"action":{"text":"The archived table lists category A for the storage and sorting of inert waste, without a quantity threshold.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Operation began before 1 June 2015, and the actual installation matches the description of the row. For operations begun after 31 May 2015, column 8 of the classification list applies, not this row.","evidenceIds":["e8","e14","e15"]},{"text":"The rubric number is only indicative. The wording, references and the explanations, notes and exceptions are those of the VLAREM I classification list as in force on 31 May 2015 (footnotes 1 to 4).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The parent rubric covers installations for the processing of waste under the decree of 2 July 1981 and its implementing decrees. The sub-rubric is storage and sorting within \"storage and useful application of waste\".","evidenceIds":["e7","e1","e3"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e16","e17","e18","e19","e20"]}],"timing":[{"text":"Annex I legend: category A: exploratory soil investigation at transfer, closure and bankruptcy and every twenty years.","evidenceIds":["e9"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period and the specific facts.","Row hierarchy and category letters checked against the archived HTML table (global rows 16 to 17).","The category alone does not settle the actual due date of an investigation or whether a new one is required. Check arts. 61 and 62 (art. 62 has another archived version from 6 December 2026), the exemptions of art. 64 and the site history.","The VLAREM I list as in force on 31 May 2015 is not in the archive, so its notes and exceptions for this rubric are unknown. No general duty for a construction site or a contractor follows from this row.","The row has no minimum quantity. Rubric 2.1.2 (storage without processing) and mechanical treatment under rubric 2.2.2 are other rows.","The term inert waste is not defined in the archived annex. The same row appears in another archived version of the annex for rubric 2 (from 1 February 2016)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1516d83e-492d-4910-a844-fc92dc83624e

- inputSha256: `e37bae278b13f6c174a998e5842c51f7f52700a26181c6bd1652d57d2de5c2e5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-e4eade3c2e83b957d11b808d (context), flemish-vlarebo-2007/p-0b564fa0820959decd886341 (cited), flemish-vlarebo-2007/p-e6a6b51961651870335f8bc3 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1516d83e-492d-4910-a844-fc92dc83624e","kind":"reference","title":"VLAREBO Annex I: historical rubric 30.4. category A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"30.4."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"Asfaltbetoncentrales"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-0b564fa0820959decd886341","versionId":"1356683","versionStart":"2019-04-01","quote":"A"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation described by historical rubric 30.4. (Asfaltbetoncentrales)","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Archived Annex I assigns category A.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Match actual installation, historical definitions and applicable exceptions.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Legend: exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Unreviewed research from archived Codex version 1356683. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred.","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w18-3bdc-a and -b) found that lk-7016b71a-2f4a-42a2-af92-000000000099 duplicated this record; the archived Annex I row (rubric 30.4, category A) is the same in the consolidated version 1356683 cited here and in the fragment 1540326 cited there. That record is merged into this one (MERGED_FROM). Nothing was carried over: this record already states the art. 21 scope and exclusions that the merged record lacked."],"relationships":[{"type":"MERGED_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000099","evidenceIds":["e1","e2","e3"],"note":"lk-7016b71a-2f4a-42a2-af92-000000000099 stated the same Annex I row (rubric 30.4, category A) from the Codex fragment version 1540326 with identical wording; merged into this record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-167a27b0-ee65-499e-b636-75a109b403d8

- inputSha256: `1b65cf1efc238ba841fbc948e054a206f0f942fbe1c75270d74babd2d5b9fcf0`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-73f4066aabe0c68c1915ab42 (context), flemish-vlarebo-2007/p-667a627ee408a6e85ee980a6 (cited), flemish-vlarebo-2007/p-7b077a657b0a9a711f186c18 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-167a27b0-ee65-499e-b636-75a109b403d8","kind":"reference","title":"VLAREBO Annex I: historical rubric 17.2.2. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"17.2.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-667a627ee408a6e85ee980a6","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 17.2.2.: VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 15, row 3 (global row 344); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1d9c0ff7-a72b-4932-bec8-180533e1f376

- inputSha256: `b30de1e6c3859745d58032e19759d62e90142c3fcb693358f2226fd1bf454c72`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-5eaf416b0fed71fcbb419473 (context), flemish-vlarebo-2007/p-9992bdfa06642fcc00ad636e (cited), flemish-vlarebo-2007/p-b8cbfae79298f1016565cdb6 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d9c0ff7-a72b-4932-bec8-180533e1f376","kind":"reference","title":"VLAREBO Annex I: historical rubric 7.14. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9992bdfa06642fcc00ad636e","versionId":"1356683","versionStart":"2019-04-01","quote":"7.14."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-9992bdfa06642fcc00ad636e","versionId":"1356683","versionStart":"2019-04-01","quote":"De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-9992bdfa06642fcc00ad636e","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 7.14.: De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 8, row 70 (global row 301); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1efc675e-3ee1-4f54-b293-d9c977cdf946

- inputSha256: `22ebb882c5cab83ba7770982ecb01e3e09726cd542b1ffb84301799eb8f4a413`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-65bea184d5d14c0141525a99 (context), flemish-vlarebo-2007/p-6c42be50ae432ae1e943743f (cited), flemish-vlarebo-2007/p-068d7820ee369a04e469000a (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-4b62adab5e717eb82d53e244 (cited), flemish-vlarebo-2007/p-6eb8cbd8867e4d5b38d788c1 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1efc675e-3ee1-4f54-b293-d9c977cdf946","kind":"reference","title":"VLAREBO Annex I: historical rubric 2.4.6. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"2.4.6."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-6c42be50ae432ae1e943743f","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-4b62adab5e717eb82d53e244","versionId":"1540429","versionStart":"2016-02-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."}],"actor":{"text":"Installation matching archived rubric 2.4.6.: Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO and to the historical VLAREM I rubric descriptions and exceptions in force on 31 May 2015. The rubric number is indicative; the description controls. For operations begun after 31 May 2015, the applicable classification is not this historical Annex I row.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e4"]}],"exceptions":[{"text":"Article 21 excludes installations closed before 11 February 1946, temporary and mobile installations or activities as defined there, specified functional paving using distinguishable waste on existing soil, and installations within soil-remediation works whose conformity certificate counts as notification or environmental permit.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 0, row 17 (global row 168); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","The historical category alone does not determine the actual investigation due date or whether a new investigation is required. Check the operative schedule (Articles 61–62 as applicable), Article 64 transfer exemptions, site history and the full historical rubric text. No generic construction-site obligation is inferred."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"],"note":"Start of the archived Codex Vlaanderen version of Art. 21 of VLAREBO, the latest start among the quoted passages. This is the day from which all quoted versions apply together, not the day the classification first applied. The Annex I row and legend are quoted from the version of 1 April 2019. The footnotes are quoted from an annex version of 1 February 2016."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-c01d6016091cdbc09638f6c3 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 1. Als de OVAM op basis van het oriënterend bodemonderzoek, vermeld in artikel 102, of het grondeninformatieregister van oordeel is dat er duidelijke aanwijzingen zijn dat een risicogrond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden voor de overdrager of, in voorkomend geval, de gemandateerde voor die bodemverontreiniging een beschrijvend bodemonderzoek heeft uitgevoerd en het verslag ervan aan de OVAM heeft bezorgd.
```

### flemish-soil-decree-2006 p-782098f44f9e4f28bf726989 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek, het verslag van oriënterend en beschrijvend bodemonderzoek of het grondeninformatieregister van oordeel is dat de grond is aangetast door een ernstige historische bodemverontreiniging, kan de overdracht niet plaatsvinden vooraleer de overdrager of in voorkomend geval de gemandateerde :
1° een bodemsaneringsproject of een beperkt bodemsaneringsproject heeft opgesteld en hiervoor een conformiteitsattest werd afgeleverd;
2° jegens OVAM de verbintenis heeft aangegaan de verdere bodemsanering en de eventuele nazorg uit te voeren;
3° financiële zekerheden heeft gesteld tot waarborg van de uitvoering van de verbintenis, vermeld in 2°. De Vlaamse Regering bepaalt de wijze waarop deze financiële zekerheden worden gesteld.
De verplichting om de verdere bodemsanering en de eventuele nazorg uit te voeren moet voldaan worden overeenkomstig de voorwaarden van de eenzijdige verbintenis, vermeld in het eerste lid, 2°.
```

### flemish-soil-decree-2006 p-c5803b5221c7ce3804a8e1e8 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§3. Met behoud van de toepassing van artikel 110 zijn bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-375d1fa3b9c06c13f44911e4 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§4. Met behoud van de toepassing van artikel 105 zijn de bepalingen van dit artikel niet van toepassing voor de verontreiniging van de waterbodem die op de over te dragen grond tot stand gekomen is en voor de bodemverontreiniging op gronden ingevolge de verspreiding van de betreffende waterbodemverontreiniging.
```

### flemish-soil-decree-2006 p-aaa729f70ffdbec0071a2e19 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 1. In afwijking van de bepalingen van artikelen 104, § 2, en 109, § 2, kan de overdracht toch plaatsvinden op voorwaarde dat de versnelde overdrachtsprocedure, vermeld in § 2 tot en met § 5, wordt nageleefd.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-bacf8683910d5749eca62bf4 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
De OVAM kan een bodemverontreiniging kwalificeren als een vermengde bodemverontreiniging. De OVAM omschrijft de vermengde bodemverontreiniging en vermeldt de grond of gronden waar de vermengde bodemverontreiniging tot stand gekomen is.
Onder voorbehoud van andersluidende bepalingen in deze afdeling zijn de bepalingen van artikel 9 tot en met 11, artikel 13 tot en met 22, en artikel 24 tot en met 27 van toepassing op de vermengde bodemverontreiniging.
```

### flemish-soil-decree-2006 p-a31db5d01b7746f20ac2ad78 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§2. Paragraaf 1 is van overeenkomstige toepassing op de overdracht van risicogronden van de openbare centra voor maatschappelijk welzijn van de samengevoegde gemeenten aan het nieuwe openbaar centrum voor maatschappelijk welzijn van de nieuwe gemeente.
```

### flemish-soil-decree-2006 p-d96ad39b76af3009d5e3c281 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1.
```

### flemish-soil-decree-2006 p-406a0ecbb067e42a2119058e (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-ef0a1ff512405e9cbd4fc1c5 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-0ebf46cecadaf3691d40b3e8 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. De overdrager of de gemandateerde of de verwerver of de persoon die beschikt over een rechtsgeldige titel om de overdracht te doen uitvoeren, meldt aan de OVAM zijn bedoeling om de versnelde overdrachtsprocedure toe te passen.
Zij voegen bij deze melding de volgende documenten :
1° het verslag van oriënterend en beschrijvend bodemonderzoek of het verslag van beschrijvend bodemonderzoek, voor zover de OVAM daarvan nog niet in het bezit is;
2° een kostenraming van de bodemsanering en de eventuele nazorg, opgemaakt door een bodemsa-neringsdeskundige;
3° ...
```

### flemish-soil-decree-2006 p-6b82063272e8429464dca946 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
In de volgende gevallen moet voor een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek, een oriënterend bodemonderzoek worden uitgevoerd op initiatief en op kosten van de vereniging van mede-eigenaars voor 31 december 2014 :
1° voor de vestiging van de gedwongen mede-eigendom was een risico-inrichting gevestigd op de grond waarop de gedwongen mede-eigendom gevestigd is;
2° in de gemeenschappelijke delen was een risico-inrichting gevestigd die bestemd was ten behoeve van de gedwongen mede-eigendom.
Bij afwezigheid van een vereniging van mede-eigenaars wordt het oriënterend bodemonderzoek uitgevoerd op initiatief en op kosten van de mede-eigenaars.
```

### flemish-soil-decree-2006 p-1cc6f670adecf049a59f2ce5 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 1. Risicogronden kunnen slechts overgedragen worden als er vooraf een orienterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd.
In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek. Als voor de overdracht van een privatief deel met toepassing van artikel 30 geen oriënterend bodemonderzoek hoeft te worden uitgevoerd, zijn de bepalingen van artikel 104 tot en met 115 ook niet van toepassing op die overdracht.
De eigenaar van de risicogrond die een vrijstelling van de bodemonderzoeksplicht, vermeld in artikel 31, § 1, heeft verkregen, is van rechtswege vrijgesteld van de onderzoeksplicht, vermeld in het eerste lid en artikel 29, als sedert de vrijstellingsbeslissing op de risicogrond geen risico-inrichtingen zijn geëxploiteerd.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-101096c59b3923db0f05d1e8 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
Het verslag van het waterbodemonderzoek dat uitgevoerd is krachtens artikel 124, § 1, van het Bodemdecreet, wordt binnen een termijn van dertig dagen na het afsluiten ervan bij de OVAM ingediend.
```

### flemish-soil-decree-2006 p-8881315440d742f4bfe95c7a (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
Als de doelstellingen van de maatregelen, vermeld in artikel 82sexies, worden bereikt, levert de OVAM een eindverklaring af waarin de resultaten van de uitgevoerde maatregelen worden vastgesteld. De OVAM bezorgt de eindverklaring aan de aanvrager en het Fonds.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-d6a9228aef82a386affbb111 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
In het kader van een overdracht van een risicogrond zijn de bepalingen van artikel 104 tot en met 115 niet van toepassing voor/op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-6b8e210b7f4525e4e4c4908b (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
De OVAM en het Fonds maken praktische afspraken over de uitwisseling van informatie verkregen in het kader van de uitvoering van de bepalingen van deze afdeling.
```

### flemish-soil-decree-2006 p-079b58e863d442824e2833e5 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
Het beroep schorst de uitvoering van de bestreden beslissingen, vermeld in artikel 146, tot de dag na de datum van de betekening van de beslissing.
```

### flemish-soil-decree-2006 p-b2a64a2f990014f0aa8d22d6 (cited by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
In deze afdeling wordt verstaan onder:
1° aanvrager: de huidige of vroegere eigenaar, gebruiker, exploitant of zijn gemandateerde die zich aanmeldt bij het Fonds;
2° Fonds: de rechtspersoon die erkend is conform artikel 14 van het samenwerkingsakkoord van 25 juli 2018;
3° gasolietank: elke tank die bij de eindgebruiker ligt voor opslag van gasolie voor verwarming, ongeacht het inhoudsvermogen, die gebruikt wordt of werd voor de verwarming van gebouwen, met inbegrip van alle leidingen van en naar de tank en de aansluitingen op de verwarmingsinstallatie;
4° samenwerkingsakkoord van 25 juli 2018: het samenwerkingsakkoord van 25 juli 2018 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de uitvoering en financiering van de bodemsanering van tankstations en gasolietanks voor verwarmingsdoeleinden.
```

### flemish-soil-decree-2006 p-4178dc85b1f1addb25eeefc2 (context by lk-8eee375d-fe1e-4fa4-bb4e-469a22766dc6)

```text
De bepalingen van deze afdeling zijn alleen van toepassing op de bodemverontreiniging waarvoor het Fonds een aanvraag tot tussenkomst in het kader van titel III van het samenwerkingsakkoord van 25 juli 2018 ontvankelijk en volledig heeft verklaard.
```

### flemish-soil-decree-2006 p-cd3d670d7d2b5fc04d11d1c0 (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995.
```

### flemish-soil-decree-2006 p-e39af1f37324af9f3400134b (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-d39862839ecea9f602fc9987 (context by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714)

```text
...
```

### flemish-soil-decree-2006 p-638906df8d1b006ada7e623b (context by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa)

```text
§ 5. De bepalingen van artikel 12, § 5, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-805781e70a875e078c999b03 (context by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
...
```

### flemish-soil-decree-2006 p-f39aeb08677712aacede904c (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§ 1. De exploitant is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-7dbe95c7eaeb0dff7894f8cc (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is, dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving.
De eigenaar die, hoewel hij van de bodemverontreiniging op de hoogte was of behoorde te zijn, voor 1 januari 1993 een verontreinigde grond heeft verworven, is eveneens niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij de verontreiniging niet zelf heeft veroorzaakt en dat hij de grond sinds de verwerving enkel heeft aangewend voor particulier gebruik.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief aan de vrijstellingsvoorwaarden voldoet, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-f3ecca7de2875d3d2b33a305 (cited by lk-b935c1f8-2ae2-4188-924a-8a8362fdb714, lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 22, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-14c2349752953b82f8752a96 (context by lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context by lk-bf4f2fb3-ed15-474d-8b0d-09327e638d9d, lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
...
```

### flemish-soil-decree-2006 p-3d7408b9940fbf65162fbb66 (context by lk-c23504bf-1170-45d4-bfeb-f0763415208c)

```text
§ 2. Artikel 2 van het decreet van 22 december 2000 houdende bepalingen tot begeleiding van de begroting 2001 wordt opgeheven.
```

### flemish-soil-decree-2006 p-cfe0f5404a9f5aea595be73e (cited by lk-c23504bf-1170-45d4-bfeb-f0763415208c)

```text
§ 3. In alle wetteksten waarin verwezen wordt naar het decreet van 22 februari 1995 betreffende de bodemsanering moet dit gelezen worden als een verwijzing naar dit decreet.
```

### flemish-soil-decree-2006 p-d552ec4666873af1e35b3a36 (context by lk-c23504bf-1170-45d4-bfeb-f0763415208c)

```text
§ 1. Het beëindigen van de persoonlijke gebruiksrechten die werden aangegaan na 30 september 1996 en waarbij het aangaan van deze gebruiksrechten conform de op dat ogenblik van kracht zijnde bepalingen van artikel 2, 18°, van het decreet van 22 februari 1995 betreffende de bodemsanering als een overdracht van gronden werd beschouwd, behoudt zijn kwalificatie als een overdracht van gronden, voor zover de op dat ogenblik van kracht zijnde bepalingen betreffende de overdracht van gronden werden nageleefd op het ogenblik van het aangaan van deze gebruiksrechten.
```

### flemish-vlarebo-2007 p-275a7ab8bc2dc879000dafe7 (context by lk-c23504bf-1170-45d4-bfeb-f0763415208c)

```text
Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-vlarebo-2007 p-b2fec9a6ae9ef50980dfefdd (cited by lk-c23504bf-1170-45d4-bfeb-f0763415208c)

```text
Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008.
```

### flemish-vlarebo-2007 p-274654b9aaab19d3017fdebb (context by lk-c23504bf-1170-45d4-bfeb-f0763415208c)

```text
De Minister, bevoegd voor het Leefmilieu en het Waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-soil-decree-2006 p-c997bb60f1c5e309e620a24b (context by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§ 5. De Vlaamse Regering stelt nadere regelen vast betreffende :
1° de behandeling van de aanvraag tot vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren;
2° de overdraagbaarheid en het verval van de vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren.
De Vlaamse Regering kan nadere regelen vaststellen betreffende :
1° de stukken die, op straffe van onontvankelijkheid van de aanvraag, bij het gemotiveerd standpunt, vermeld in § 1 of § 2, moeten worden gevoegd;
2° de termijn waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend.
```

### flemish-soil-decree-2006 p-0aa21fcb5abc9e7848961a3a (cited by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§ 1. Op gronden met historische bodemverontreiniging wordt overgegaan tot een beschrijvend bodemonderzoek als er duidelijke aanwijzingen zijn van een ernstige bodemverontreiniging.
```

### flemish-soil-decree-2006 p-4b6e341ccf1ce13227159a0d (cited by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§ 2. Op gronden met historische bodemverontreiniging wordt overgegaan tot bodemsanering als het beschrijvend bodemonderzoek de aanwezigheid van een ernstige bodemverontreiniging aantoont.
```

### flemish-soil-decree-2006 p-1c4ae7e49f97483b568cafa2 (context by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
§ 3. ...
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-d2cbefe3-b05b-43bd-8e32-ba4a2fea2b23)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db, lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7, lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db, lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7, lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db, lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7, lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-c3f1947af061f67c2e1e7d7f (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db, lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
- Om de coherentie te waarborgen tussen het federale regelgevende kader en het Vlaams verkeersreglement, en om rechtsonzekerheid te vermijden die zou ontstaan door een uiteenlopende inwerkingtreding, is het aangewezen de datum van inwerkingtreding van het Vlaams verkeersreglement overeenkomstig aan te passen aan het uitstel van de inwerkingtreding van het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg tot 1 juni 2027.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit, Openbare Werken, Havens en Sport.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-e76976572aeebbd8240d5fb6 (cited by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db, lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
ART 1. (vanaf 2026-07-20)
In artikel 62 van het besluit van de Vlaamse Regering van 19 juli 2024 tot vaststelling van het Vlaams verkeersreglement wordt de datum “1 september 2026” vervangen door de datum “1 juni 2027”.
```

### flemish-traffic-regulation-start-date-decree-2026-06-26 p-11487f03f7ac0f1d22812b56 (context by lk-07fa74d0-855f-454c-8f7d-be38f9dea8db, lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
ART 2. (vanaf 2026-07-20)
De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor de weggebonden mobiliteit en het weggebonden transport, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-e2bbb6811dbf33a7c42fe427 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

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
Dossiernummer : 2024071945
Naar boven
Naar boven
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6a3ffd3cfd288f888e55db54 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Titel
2024008489
19 JULI 2024. - Besluit van de Vlaamse Regering tot vaststelling van het Vlaams verkeersreglement(NOTA : Raadpleging van vroegere versies vanaf 20-09-2024 en tekstbijwerking tot 10-07-2026)
Bron: Vlaamse Overheid
Publicatie: 20 september 2024
Nummer: 2024008489
bladzijde: 109326
Dossiernummer: 2024-07-19/45
Inwerkingtreding : 1 september 2026
Deze tekst wijzigt de volgende tekst:
1975120109
1 gearchiveerde versie
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-85e18185c3a0ba600d89bf96 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-2afff791fdb8f0231bc4a29d (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Handtekening
Brussel, 19 juli 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Mobiliteit en Openbare Werken,
L. PEETERS
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-a4b8549961f39363b14fa27b (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Aanhef
Rechtsgrond
Dit besluit is gebaseerd op:
- de wet betreffende de politie over het wegverkeer, gecoördineerd op 16 maart 1968, artikel 1, eerste lid, en artikel 54bis.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 18 oktober 2023.
- Dit ontwerp werd op 3 april 2024 meegedeeld aan de Europese Commissie, met toepassing van artikel 5 van richtlijn (EU) 2015/1535 van het Europees Parlement en de Raad van 9 september 2015 betreffende een informatieprocedure op het gebied van technische voorschriften en regels betreffende de diensten van de informatiemaatschappij.
- De Raad van State heeft advies 75.229/AV/3 gegeven op 6 maart 2024, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt gelijktijdig opgeheven door de federale overheid en de gewesten.
- De federale overheid en de gewesten brengen, elk voor wat hun bevoegdheden betreft, een eigen verkeersreglementering tot stand.
- Dit besluit moet worden gelezen in samenhang met het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg. Beide teksten zijn complementair.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- Het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Mobiliteit en Openbare Werken.
Na beraadslaging,
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c12b76eeef1db2c3541c1135 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
DE VLAAMSE REGERING BESLUIT:
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-6668cd77f0620334ac99112c (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7, lk-a4759219-47fb-4299-8358-b44829055791)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
Afdeling 1. - Toepassingsgebied
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-744580074a94b9e2d2a27771 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7, lk-a4759219-47fb-4299-8358-b44829055791)

```text
Artikel 1. Dit besluit geldt binnen het Vlaamse Gewest voor het verkeer op de openbare weg en het gebruik ervan.
Spoorvoertuigen die van de openbare weg gebruik maken, vallen niet onder de toepassing van dit besluit.
Afdeling 2. - Definities
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ef7342bb6ef4a67ffe9c3007 (cited by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7, lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 2. In dit besluit wordt verstaan onder:
1° gemeentelijke parkeerkaart: een kaart die de gemeente uitreikt en die de houder ervan recht geeft op een bijzondere parkeerregeling conform een reglement dat de gemeente vaststelt;
2° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
3° koninklijk besluit van 10 oktober 1974: het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen;
4° koninklijk besluit van 3 juni 2024: het koninklijk besluit van 3 juni 2024 betreffende de Code van de openbare weg.
Met uitzondering van de begrippen, vermeld in het eerste lid, hebben de begrippen in dit besluit de betekenis, vermeld in het koninklijk besluit van 3 juni 2024.
HOOFDSTUK 2. - Bevoegde personen en signaalgevers
Afdeling 1. - Bevoegde personen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-12aea6a5af80fb8c9fb45508 (context by lk-6730e5c5-2edd-4a33-a6f4-4cde93fe18f7)

```text
Art. 3. Onverminderd de bevoegdheid van andere personen, zijn de volgende personen bevoegd om toezicht uit te oefenen op de naleving van dit besluit:
1° de personeelsleden die zijn aangewezen voor het toezicht op de openbare weg;
2° de wegeninspecteurs, vermeld in artikel 16 van het decreet van 3 mei 2013 betreffende de bescherming van de verkeersinfrastructuur in geval van bijzonder wegtransport;
3° de personeelsleden die de Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, aanwijst ;
4° de personeelsleden van het Agentschap voor Natuur en Bos die zijn aangewezen voor het toezicht op de domeinbossen, voor de minder belangrijke openbare wegen die binnen de domeinbossen liggen, vermeld in artikel 12septies, § 2, tweede lid, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, en artikel 4, punt 10, van het Bosdecreet van 13 juni 1990;
5° het personeel van de maatschappijen voor het geregeld openbaar vervoer, die bekleed zijn met een mandaat van gerechtelijke politie, bij de uitoefening van hun dienst;
6° de veldwachters, vermeld in artikel 61 van het Veldwetboek;
7° het personeel dat is aangesteld om de bruggen die in de openbare weg liggen te bedienen en te bewaken, voor het verkeer op die bruggen en in de nabijheid ervan.
In het eerste lid, 4°, wordt verstaan onder Agentschap voor Natuur en Bos: het Agentschap, vermeld in artikel 29, § 1, 4°, van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-3ed3dea76d348b6f0c5c7558 (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 6. De bevelen van de bevoegde personen, de aanwijzingen van de signaalgevers, de verkeerstekens en de verkeersregels, volgen dezelfde hiërarchie als vermeld in artikel 6 van het koninklijk besluit van 3 juni 2024.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-fc8093fe6b05dd74f405721c (cited by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 7. Het is verboden om voorwerpen of stoffen op de openbare weg te werpen, te plaatsen, achter te laten of te laten vallen.
Afdeling 2. - Snelheidsbeperkingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-22ee60a43792c562e2ed25ea (context by lk-a4759219-47fb-4299-8358-b44829055791)

```text
Art. 8. Buiten de bebouwde kom is de snelheid beperkt tot:
1° 120 km/u, op de openbare wegen die verdeeld zijn in vier of meer rijstroken waarvan er ten minste twee bestemd zijn voor iedere rijrichting, als de rijrichtingen anders dan door wegmarkeringen gescheiden zijn;
2° 70 km/u, op de andere openbare wegen dan de openbare wegen, vermeld in punt 1°.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-047e7d135d255598b84e83cf (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van deze wet en de uitvoeringsbesluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-de5c51e0c0605746399fec02 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen. De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid.
Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd.
Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder.
De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen.
Voor de waterlopen van de tweede en derde categorie bezorgt de bevoegde waterbeheerder binnen dertig dagen nadat hij de werken heeft goedgekeurd, de volgende gegevens van de uitgevoerde werken met impact op de ligging of het dwarsprofiel van de waterloop aan de provincie om de digitale atlas van de waterlopen en de publieke grachten te actualiseren:
1° de machtiging voor de werken, vermeld in het eerste lid, of de omgevings- vergunning met het geïntegreerde advies, vermeld in het derde lid;
2° een as-builtplan als dat beschikbaar is;
3° als er geen as-builtplan beschikbaar is, het uitvoeringsplan van de werken met de bijbehorende dwarsprofielen, dat bij de machtiging of de omgevingsvergunning hoort;
4° de datum van de controle van de werken door de waterbeheerder.
De Vlaamse Regering kan nadere regels bepalen over de wijze waarop het as- builtplan, vermeld in het zesde lid, 2°, of het uitvoeringsplan, vermeld in het zesde lid, 3°, wordt opgemaakt en bezorgd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-e6f5412354b98af84ee298fa (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 2. Tegen de beslissingen, vermeld in paragraaf 1, eerste lid, kan beroep worden ingesteld conform artikel 19, tweede tot en met vierde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-aab14f4acf0f5304824a15c7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f9cefbd18e93a914646d70d0 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
In onderhavige wet wordt verstaan onder:
1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt. Dit punt wordt de oorsprong van de waterloop genoemd. Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;
2. Waterbekken: de oppervlakte van het geheel van de gronden waarvan de waterafvoer door de waterloop wordt verzekerd stroomopwaarts van een bepaald punt.
3. kunstmatige waterloop: een door de mens gegraven waterloop die gezien zijn functie ingedeeld wordt bij de onbevaarbare waterlopen;
4. bedding van een onbevaarbare waterloop of gracht: de oppervlakte die gevormd wordt door de bodem van de waterloop of gracht en de beide taluds;
5. beheer van waterlopen: het geheel van maatregelen die tot doel hebben bij te dragen tot het behalen van de milieudoelstellingen, vermeld in artikel 1.7.2.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, met inbegrip van het kwantiteitsbeheer en met inachtneming van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het voormelde decreet;
6. talud: een strook land van een onbevaarbare waterloop of gracht vanaf de bodem van de bedding tot aan het begin van het omgevende maaiveld of de kruin van de berm;
7. betrokken publiek: elke natuurlijke persoon of rechtspersoon, die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;
9. onderhoud: de maatregelen, vermeld in artikel 6;
10. Vlaamse Milieumaatschappij: het intern verzelfstandigd agentschap, vermeld in artikel 10.2.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11. gracht: een afvoerweg tot afscheiding, tot afwatering of tot ontwatering van hemelwater, drainagewater, bemalingswater en in voorkomend geval ook effluentwater uit een waterzuiveringsinstallatie, of water afkomstig uit een overstort, die niet bij de waterwegen en ook niet bij de onbevaarbare waterlopen is ingedeeld;
12. publieke gracht: een gracht die omwille van het algemeen belang door de gemeente, polder of watering beheerd wordt en als dusdanig wordt aangeduid;
13. constructie: constructie zoals gedefinieerd in artikel 4.1.1, 3°, van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7ae35afb6a4c23ccab2f15de (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De Vlaamse Regering stelt nadere regels vast die het onttrekken van water uit onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten verbieden of nader regelen. Daartoe bepaalt de Vlaamse Regering ten minste de modaliteiten voor het capteren en de omstandigheden waarin de onttrekking van water uit de onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten niet toegelaten is en voor tijdelijke maatregelen in periodes van droogte en waterschaarste.
De nadere regels, vermeld in het eerste lid, kunnen procedures omvatten die volledig of gedeeltelijk elektronisch verlopen. Daarbij kunnen persoonsgegevens verwerkt worden, alsook geografische gegevens die kunnen leiden tot de identificatie van natuurlijke personen. Die gegevens worden verwerkt conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens. De persoonsgegevens en geografische gegevens zijn de identificatiegegevens van de aanvrager, de hoeveelheid water die onttrokken zal worden en de locatie van de onttrekking.
De waterbeheerders, vermeld in artikel 7, eerste lid, worden aangewezen als verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de gegevens, vermeld in het tweede lid, als die gegevens betrekking hebben op de waterlopen en publieke grachten onder hun beheer. Enkel hun personeel betrokken bij de regeling rond wateronttrekkingen heeft toegang tot de vermelde gegevens.
De persoonsgegevens, vermeld in het tweede lid, worden verwerkt om de onttrekking te kunnen reguleren met het oog op het halen van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, en om de heffing te kunnen vestigen als vermeld in artikel 4.2.4.2 van het voormelde decreet. De geografische gegevens worden verwerkt om bij waterschaarste en droogte maatregelen te kunnen nemen in het kader van de droogtecommissie en het provinciale droogteoverleg, alsook om de controle op de verplichte aangifte en de correctheid daarvan te kunnen uitvoeren.
De bewaartermijn van de persoonsgegevens, vermeld in het tweede lid, is zes jaar na de ontvangst ervan. De bewaartermijn van de geografische gegevens, vermeld in het tweede lid, is tien jaar na de ontvangst ervan.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-3b5b94350d786823fee390cb (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De beslissingen die genomen worden met toepassing van artikel 3, § 1, artikel 4, § 1 en § 2, en artikel 4bis, § 1 en § 4, worden voorafgegaan door een openbaar onderzoek in de betrokken gemeenten. De Vlaamse Regering kan nadere regels over het openbaar onderzoek bepalen inzake de procedurele voorschriften die nageleefd moeten worden bij het voeren van het openbaar onderzoek.
Naast het bestuurlijk toezicht, uitgeoefend op de provincie conform artikel 241 tot en met 253 van het Provinciedecreet van 9 december 2005 en op de gemeente conform artikel 326 tot en met 335 van het decreet van 22 december 2017 over het lokaal bestuur, kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid.
Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:
1° de provincie;
2° de gemeente, polder of watering;
3° het betrokken publiek;
4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid.
Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f74188696ddc3e9eb3beb0f7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. De gemeente kan het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
In hun werkingsgebied kunnen polders en wateringen het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
Dergelijke gracht wordt aangeduid als een publieke gracht.
```

### flemish-vlarebo-2007 p-0b564fa0820959decd886341 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
O
2°
cementklinkers in draaiovens met een productiecapaciteit van meer dan 500 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
3°
kalk of het calcineren van dolomiet of magnesiet, in draaiovens met een productiecapaciteit van meer dan 50 ton per dag of in andere ovens met een productiecapaciteit van meer dan 50 ton per dag
O
4°
magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag
O
30.4.
Asfaltbetoncentrales
A
30.5.
Inrichtingen voor het verwerken van vrij asbest
B
30.6.
Inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
2.
meer dan 10 kW tot en met 200 kW
```

### flemish-vlarebo-2007 p-e6a6b51961651870335f8bc3 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
A
3.
meer dan 200 kW
B
30.9.
Steenbakkerijen
O
Rubriek 32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
32.7.
Schietstanden
2°
voor kleiduifschieten met vuurwapens
O
3°
voor vuurwapens, uitgezonderd paintball shooting en kleiduifschieten
O
Rubriek33. PAPIER (papierdeeg, papier, karton en soortgelijke materialen)
33.1.
De fabricage, in industriële installaties, van papierpulp uit hout of uit andere vezelstoffen
O
```

### flemish-vlarebo-2007 p-b294012d1bf4cfa391bfff1b (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8)

```text
33.2.
Papier- en kartonfabrieken:
a)
Vervaardigen van papier met minder dan 15 % as van kraft-liner en edele verpakkingen en/of van tissues met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
O
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
B
2.4.2. De verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
a) niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur; A
b) gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag. B
2.4.3. a) de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
1° biologische behandeling; A
2° fysisch-chemische behandeling; A
3° voorbehandeling van afval voor verbranding of meeverbranding; A
4° behandeling van slakken en as; B
5° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
b) nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1° biologische behandeling; A
2° voorbehandeling van afval voor verbranding of meeverbranding; A
3° behandeling van slakken en as; B
4° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B
2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B
2.4.6. Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton. B
2.4.7. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag. A
```

### flemish-vlarebo-2007 p-4b62adab5e717eb82d53e244 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-6eb8cbd8867e4d5b38d788c1 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1. Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
2° meer dan 10 kW tot en met 200 kW B, I
3° meer dan 200 kW B, I
4.2 Inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling B
4.3. Inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen
a) Inrichtingen voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsmede inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
2° i) meer dan 60 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) meer dan 25 kW tot en met 200 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
3° meer dan 200 kW A
b) Inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen, met een geïnstalleerde totale drijfkracht van:
1) i) 5 kW tot en met 60 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
ii) 5 kW tot en met 25 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub i) vermelde industriegebied A
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-0b0de976-a97c-404c-9778-39bce6ef86a8, lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-12462556-0a51-4887-b581-7eab1a0afa72, lk-1516d83e-492d-4910-a844-fc92dc83624e, lk-167a27b0-ee65-499e-b636-75a109b403d8, lk-1d9c0ff7-a72b-4932-bec8-180533e1f376, lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-5f83ff6dde1a5a1aef8be61f (context by lk-1241ac74-12bd-45b8-9241-925e1d39cefe)

```text
b)
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
O
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5
```

### flemish-vlarebo-2007 p-73f4066aabe0c68c1915ab42 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-167a27b0-ee65-499e-b636-75a109b403d8)

```text
A
15.3.
Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1°
10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied
A
2°
4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied
A
15.5.
STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN
A
15.6.
Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1°
maximaal 25 geaccidenteerde voertuigen
A
2°
meer dan 25 geaccidenteerde voertuigen
B
```

### flemish-vlarebo-2007 p-667a627ee408a6e85ee980a6 (cited by lk-1241ac74-12bd-45b8-9241-925e1d39cefe, lk-167a27b0-ee65-499e-b636-75a109b403d8)

```text
Rubriek 16. GASSEN
16.1.
De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b)
Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3°
meer dan 100 Nm³/h
B,I
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2.
Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1.
inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.2.2.
VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...]
B
17.3.
Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
```

### flemish-vlarebo-2007 p-3aef641f254c64256eea8db5 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72)

```text
A
2.1.3.
Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1°
met een capaciteit van maximaal 10.000 m3
O
2°
met een capaciteit van meer dan 10.000 m3
A
2.2
Opslag en nuttige toepassing van afvalstoffen
2.2.1.
Opslag en sortering van:
a)
inerte afvalstoffen
A
b)
selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen
A
```

### flemish-vlarebo-2007 p-c46ec4e4f05399fc1732b2a6 (context by lk-12462556-0a51-4887-b581-7eab1a0afa72)

```text
c)
niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1°
maximaal 100 ton
A
2°
meer dan 100 ton
B
d)
andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1°
maximaal 100 ton
A
2°
meer dan 100 ton
A
e)
gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2°
meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-12462556-0a51-4887-b581-7eab1a0afa72)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-12462556-0a51-4887-b581-7eab1a0afa72)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-12462556-0a51-4887-b581-7eab1a0afa72)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-e4eade3c2e83b957d11b808d (context by lk-1516d83e-492d-4910-a844-fc92dc83624e)

```text
29.5.10.
Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2°
Overige:
a)
tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden;
O
b)
meer dan 0,2 MW.
A
Rubriek30. MINERALE INDUSTRIE (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.2.
De productie van:
1°
voorwerpen uit klei, gips, asse, enz. of ceramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van deze bedoeld in rubriek 20.3.5, 30.2.2° en 30.9, met een totaal geïnstalleerde drijfkracht van :
b)
meer dan 10 kW tot en met 200 kW
O
c)
meer dan 200 kW
```

### flemish-vlarebo-2007 p-7b077a657b0a9a711f186c18 (context by lk-167a27b0-ee65-499e-b636-75a109b403d8)

```text
17.3.1.
Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1°
tot en met 10 ton
A
2°
van meer dan 10 ton
B
17.3.2.
Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2°
meer dan 100 kg tot en met 1 ton
A
3°
meer dan 1 ton
B
17.3.3.
Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2°
a)
```

### flemish-vlarebo-2007 p-5eaf416b0fed71fcbb419473 (context by lk-1d9c0ff7-a72b-4932-bec8-180533e1f376)

```text
Chemische industrie voor de productie van bestrijdingsmiddelen en farmaceutische producten, verven en vernissen, elastomeren en peroxiden:
a)
Inrichtingen voor de productie van bestrijdingsmiddelen met een productiecapaciteit van 30.000 ton per jaar of meer
B
b)
Inrichtingen voor de productie van farmaceutische stoffen met een productiecapaciteit van 30.000 ton per jaar of meer
B
c)
Inrichtingen voor de productie van elastomeren, verven, vernissen of peroxiden met een productiecapaciteit van 100.000 ton per jaar of meer
B
7.13
De productie van:
1°
salpeterzuur, adipinezuur, glyoxal of glyoxylzuur
B
2°
ammoniak, natriumcarbonaat of natriumbicarbonaat
B
3°
organische bulkchemicaliën door kraken, reforming, gedeeltelijke of volledige oxidatieve of vergelijkbare processen, met een productiecapaciteit van meer dan 100 ton per dag
```

### flemish-vlarebo-2007 p-9992bdfa06642fcc00ad636e (cited by lk-1d9c0ff7-a72b-4932-bec8-180533e1f376)

```text
B
4°
waterstof en synthesegas door reforming of gedeeltelijke oxidatie met een productiecapaciteit van meer dan 25 ton per dag
B
7.14.
De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt
B
Rubriek 11. DRUKKERIJEN EN GRAFISCHE INDUSTRIE (drukken op papier, weefsel, metaal, kunststoffen, enz., fotografische bewerkingen, boekbinden)
11.1.
Inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, dit op papier, metaal, glas (behalve de versiering van hol glas), plastiek, weefsel en alle andere metalen.
Met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
```

### flemish-vlarebo-2007 p-b8cbfae79298f1016565cdb6 (context by lk-1d9c0ff7-a72b-4932-bec8-180533e1f376)

```text
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
11.2.
Zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling:
met een geïnstalleerde totale drijfkracht van:
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
```

### flemish-vlarebo-2007 p-65bea184d5d14c0141525a99 (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
behandeling van slakken en as;
B
5°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
b)
nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1°
biologische behandeling;
A
2°
voorbehandeling van afval voor verbranding of meeverbranding;
A
3°
behandeling van slakken en as;
B
4°
behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan.
B
```

### flemish-vlarebo-2007 p-6c42be50ae432ae1e943743f (cited by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
2.4.4.
Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen.
B
2.4.5.
Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat.
B
2.4.6.
Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton.
B
2.4.7.
De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag.
A
Rubriek 3. AFVALWATER EN KOELWATER
3.6.
Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3.
voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2°
van meer dan 5 m3/h tot en met 50 m3/h
A
```

### flemish-vlarebo-2007 p-068d7820ee369a04e469000a (context by lk-1efc675e-3ee1-4f54-b293-d9c977cdf946)

```text
3°
van meer dan 50 m3/h
B
4.
voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3°
met een capaciteit van 500 tot 100.000 inwonerequivalenten
O
4°
met een capaciteit van 100.000 inwonerequivalenten of meer
A
6.
onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer
A
7.
Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013
A
Rubriek 4. BEDEKKINGSMIDDELEN (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
4.1.
Inrichtingen voor de productie van lak, verf, drukinkten en/of pigmenten alsmede voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
```

