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
  "seconds": 9.1,
  "detail": "run by the remote factory executor at 4e73c183c03252f467336842f1d97bca458ad78f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 4e73c183c03252f467336842f1d97bca458ad78f"
 }
]
```

## lk-0491fbb7-f536-4c65-bb54-4cd438ba8751

- inputSha256: `02bdad9b362e9dca8a92a662f22de5324e04c6cde36412a2b765b468e51a3000`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-2fb2125737c8db6ba3b6075f (context), vat-code-art-53/p-f472cdf9aad9d7dcca40b304 (cited), vat-code-art-53/p-c2ca8ad68f1afd1350e766b5 (context), vat-code-art-53/p-b37a8ae52a92b6d48ac3a7f7 (cited), vat-code-art-53/p-4b6bc511c2674667e1628ab6 (cited), vat-code-art-53/p-bb38ce2692132d9bb30299fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0491fbb7-f536-4c65-bb54-4cd438ba8751","kind":"obligation","title":"VAT Code, old art. 53, § 2 (historical, 1990 to 1992): supplementary VAT when the taxable amount was too low","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-f472cdf9aad9d7dcca40b304","quote":"§ 2. Wanneer ten aanzien van goederen en diensten waarvoor de in artikel 59, § 2, bedoelde deskundige schatting kan worden gevorderd bevonden wordt dat de belasting werd voldaan over een onvoldoende maatstaf, is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-4b6bc511c2674667e1628ab6","quote":"(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-b37a8ae52a92b6d48ac3a7f7","quote":"(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"}],"actor":{"text":"The person against whom the valuation procedure had to be brought.","evidenceIds":["e1"]},"action":{"text":"Owed the supplementary VAT.","evidenceIds":["e1"]},"conditions":[{"text":"It concerned goods and services for which the expert valuation of art. 59, § 2, could be required.","evidenceIds":["e1"]},{"text":"It was found that the VAT had been paid on an insufficient taxable amount.","evidenceIds":["e1"]}],"timing":[{"text":"FisconetPlus shows this text from 1 January 1990 and says that art. 53 was replaced from 1 January 1993. These dates come from headings of the publisher.","evidenceIds":["e2","e3"]}],"limitations":["Art. 59, § 2, in the version of that time was not read.","The Acts of 8 August 1980, 22 December 1989 and 28 December 1992 were not read. The dates and the exact start and end are therefore unverified.","Historical text. It says nothing about liability under the rules in force today.","Split on 23 December 2026 from lk-ad6c7175-a808-43e7-b654-1a6c4ad37849; this record states only supplementary VAT after an expert valuation (old art. 53, § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Historical text of art. 53 of the VAT Code, shown by FisconetPlus from 1 January 1990 and replaced from 1 January 1993."},"relationships":[{"type":"SPLIT_FROM","target":"lk-ad6c7175-a808-43e7-b654-1a6c4ad37849","evidenceIds":["e1"],"note":"Atomic successor: supplementary VAT after an expert valuation (old art. 53, § 2)."}]}
```

## lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84

- inputSha256: `1ae14a614d8be7064344b67ed33578fef09f6bd80b8039f0acf2a2738bc03794`
- dependencyDigests: `{"lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6": "e2bfb926036c1cafdde9e690cf71f4ff4bbbf4fccbc07387b8e0b8b52e37d5ae"}`
- passages: royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (context), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (cited), royal-decree-2007-12-27-gazette/p-1dfac0b7c655a82663d07e8d (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84","kind":"deadline","title":"Historical transitional rule: the two months for deciding on a directly filed application ran from its receipt (royal decree of 27 December 2007, art. 33)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7c945e4f62eed0315ba621c9","quote":"Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met\ndeux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling\nréception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de\njusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum\nautomatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende\naanvragen."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e3","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The registration commission that received an application filed under art. 32.","evidenceIds":["e1"]},"action":{"text":"The period of two months of art. 12, § 1, first paragraph, ran from the date of receipt of the application, not from filing through the central platform.","evidenceIds":["e1"]},"timing":[{"text":"Until the last day of the quarter in which the central automated platform became operational.","evidenceIds":["e1"]},{"text":"The decree applied from 1 January 2008 (art. 43). Since the repeal of arts. 1 to 18 with effect from 1 September 2012 there has been nothing left from which art. 33 could derogate.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The date on which the central automated platform became operational was not found and stays UNKNOWN. The report to the King only names 1 January 2009 as the plan.","Art. 33 is still printed in the archived consolidation of the decree.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 23 December 2026 from lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68; this record states only the start of the decision period under art. 33.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Arts. 32 and 33 were not repealed by name, but the provisions from which they derogated, art. 3 as first published and art. 12, were repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°)."},"relationships":[{"type":"SPLIT_FROM","target":"lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68","evidenceIds":["e1"],"note":"Atomic successor: the start of the decision period under art. 33."},{"type":"EXCEPTION_TO","target":"lk-63d67021-8e6c-4077-88b4-9e2ae78c7eb6","evidenceIds":["e1"],"note":"Other starting point for the period of art. 12, § 1, for directly filed applications."}]}
```

## lk-261193a7-00e0-47cc-a040-54a927cfaccc

- inputSha256: `af292050fe9c17c9ff6b15bdca30f25b2f3018f0547baeb2b89648657f4e8c48`
- dependencyDigests: `{}`
- passages: foreign-workers-act-1999/p-086ec861b24246a8bd8064a6 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (cited), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (context), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-261193a7-00e0-47cc-a040-54a927cfaccc","kind":"obligation","title":"Flemish chain liability for illegal employment (Act of 30 April 1999, art. 12/4): the wording of the decree of 27 October 2023, postponed to 1 January 2026 and overtaken on that date by the wording of the decree of 27 June 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in"},{"id":"e2","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer"},{"id":"e3","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer"},{"id":"e4","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e5","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"en artikel 12/2 van deze wet en artikel 22"},{"id":"e6","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3"},{"id":"e7","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt."},{"id":"e8","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:"},{"id":"e9","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen"},{"id":"e10","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi"},{"id":"e11","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi"},{"id":"e12","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;"},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer."},{"id":"e14","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen."},{"id":"e15","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte."},{"id":"e16","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e17","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi"},{"id":"e18","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e19","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e20","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e21","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."},{"id":"e22","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e23","sourceId":"foreign-workers-act-1999","passageId":"p-ac4635f9c9cf11d58d29efa7","quote":"De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen."}],"actor":{"text":"In § 1 a contractor outside a chain of subcontractors, or an intermediate contractor in a chain, whose direct subcontractor commits one of the infringements listed. In §§ 2 and 3 a main or intermediate contractor for an indirect subcontractor, and the principal for its contractor or a later subcontractor.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Is punished under art. 12/4 itself with imprisonment of six months to three years and a criminal fine of EUR 600 to 6,000, or one of the two.","evidenceIds":["e1","e2"]},"conditions":[{"text":"§ 1 covers infringements of art. 12/1, § 1, and art. 12/2 of the Act and of art. 22, 1°, of the decree of 15 October 2021 on self-employed activity by foreign nationals.","evidenceIds":["e1","e5","e6"]},{"text":"Under §§ 2 and 3 punishment requires that the main or intermediate contractor or the principal knew beforehand that the indirect subcontractor, contractor or later subcontractor employed illegally staying third-country nationals.","evidenceIds":["e7","e3","e4"]}],"exceptions":[{"text":"Under § 1 there is no punishment if both conditions are met. First, a written statement in which the direct subcontractor confirms that it does not and will not employ illegally staying third-country nationals, or carry out a self-employed activity without being admitted or authorised to stay for more than three months or to settle in Belgium. Second, due diligence at the appointment to prevent both situations.","evidenceIds":["e8","e9","e10","e11"]},{"text":"For the due diligence the contractor has the subcontractor supply its identification and contact data and the personal, residence and employment data of its foreign workers and foreign self-employed persons, asks again for missing data, and informs the social inspectors at once if the subcontractor refuses.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Even when these conditions are met, the contractor is punished if it knew of the illegal employment or unauthorised self-employed activity before the infringement.","evidenceIds":["e16","e17"]}],"timing":[{"text":"Art. 2 of the decree of 26 April 2024 set the start of art. 6 of the 2023 decree at 1 January 2025. The decree of 20 December 2024 replaced 2025 by 2026 with effect from 31 December 2024.","evidenceIds":["e18","e19","e20","e21"]},{"text":"The publisher dates the next wording, inserted by the decree of 27 June 2025, to 1 January 2026 as well. The 2023 wording therefore had no period in which it applied on its own.","evidenceIds":["e22"]}],"quantities":[{"text":"Fine multiplied by the number of foreign nationals concerned, up to 100 times the maximum fine.","evidenceIds":["e23"]}],"limitations":["This record keeps the text of the 2023 wording only as history. It must not be used for any date: until 31 December 2025 the older wording applied and from 1 January 2026 the wording of the decree of 27 June 2025, which adds the principal in § 1, limits the due diligence to risk sectors and excludes private persons.","Read in the archived Justel consolidation updated to 9 July 2026. Its footnote still gives 1 January 2025 for the 2023 decree, which the decree of 20 December 2024 changed before that date. The Gazette texts of the decrees of 27 October 2023 and 27 June 2025 were not read.","The archived Justel text shows some characters, such as the paragraph sign, as replacement characters; quotations keep them.","Flie does not decide on liability.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"The wording of the decree of 27 October 2023 was postponed to 1 January 2026. The wording of the decree of 27 June 2025 has the same start date, so the 2023 wording never applied on its own."}}
```

## lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3

- inputSha256: `2958054e1b483111d5fd190baa9d539ca66f2bd24bd374fd454a5fec613ef4f7`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-f472cdf9aad9d7dcca40b304 (context), vat-code-art-53/p-c2ca8ad68f1afd1350e766b5 (cited), vat-code-art-53/p-b37a8ae52a92b6d48ac3a7f7 (cited), vat-code-art-53/p-4b6bc511c2674667e1628ab6 (cited), vat-code-art-53/p-2fb2125737c8db6ba3b6075f (context), vat-code-art-53/p-bb38ce2692132d9bb30299fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3","kind":"obligation","title":"VAT Code, old art. 53, § 3 (historical, 1990 to 1992): the recipient owed the VAT on certain services of a foreign supplier","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-c2ca8ad68f1afd1350e766b5","quote":"§ 3. De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is. Deze belastingplichtige is hoofdelijk gehouden tot de betaling van de belasting."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-c2ca8ad68f1afd1350e766b5","quote":"De Koning bepaalt de toepassingsmodaliteiten voor de betaling van deze belasting."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-4b6bc511c2674667e1628ab6","quote":"(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-b37a8ae52a92b6d48ac3a7f7","quote":"(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"}],"actor":{"text":"The recipient of the service.","evidenceIds":["e1"]},"action":{"text":"Owed the VAT. The foreign supplier was jointly and severally liable for its payment.","evidenceIds":["e1"]},"conditions":[{"text":"The place of the service was deemed to be in Belgium on the basis of art. 21, § 3, 7°.","evidenceIds":["e1"]},{"text":"The supplier was a taxable person established abroad.","evidenceIds":["e1"]},{"text":"The King set the detailed rules for the payment.","evidenceIds":["e2"]}],"timing":[{"text":"FisconetPlus shows this text from 1 January 1990 and says that art. 53 was replaced from 1 January 1993. These dates come from headings of the publisher.","evidenceIds":["e3","e4"]}],"limitations":["Art. 21, § 3, 7°, in the version of that time and the implementing rules were not read.","The Acts of 8 August 1980, 22 December 1989 and 28 December 1992 were not read. The dates and the exact start and end are therefore unverified.","Historical text. It says nothing about liability under the rules in force today.","Split on 23 December 2026 from lk-ad6c7175-a808-43e7-b654-1a6c4ad37849; this record states only services by foreign suppliers (old art. 53, § 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Historical text of art. 53 of the VAT Code, shown by FisconetPlus from 1 January 1990 and replaced from 1 January 1993."},"relationships":[{"type":"SPLIT_FROM","target":"lk-ad6c7175-a808-43e7-b654-1a6c4ad37849","evidenceIds":["e1"],"note":"Atomic successor: services by foreign suppliers (old art. 53, § 3)."}]}
```

## lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9

- inputSha256: `583a2d7610a0b7e7cbafb9efefc1014914f45ed8b7537ae396e2db0b6cbaacd1`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-36eec66f7039f2e84b3645d6 (context), royal-decree-2007-12-27-gazette/p-630755c4783a8d3868fec2d9 (cited), royal-decree-2007-12-27-gazette/p-7c945e4f62eed0315ba621c9 (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9","kind":"exception","title":"Historical transitional rule: contractors filed applications for registration directly with the registration commission (royal decree of 27 December 2007, art. 32)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-630755c4783a8d3868fec2d9","quote":"Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de\nles entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde\ndirectement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot\ncommission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die\ntre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-\ncette disposition sera devenue opérationnelle. den."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e3","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"Contractors who applied for registration.","evidenceIds":["e1"]},"action":{"text":"Had to file the application directly with the competent registration commission or the central registration commission, by derogation from art. 3, § 1, and § 2, second paragraph.","evidenceIds":["e1"]},"timing":[{"text":"Until the last day of the quarter in which the central automated platform became operational.","evidenceIds":["e1"]},{"text":"The decree applied from 1 January 2008 (art. 43). Since the repeal of arts. 1 to 18 with effect from 1 September 2012 there has been nothing left from which art. 32 could derogate.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","The date on which the central automated platform became operational was not found and stays UNKNOWN. The report to the King only names 1 January 2009 as the plan.","Art. 32 is still printed in the archived consolidation of the decree.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Split on 23 December 2026 from lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68; this record states only the direct filing under art. 32.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Arts. 32 and 33 were not repealed by name, but the provisions from which they derogated, art. 3 as first published and art. 12, were repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°)."},"relationships":[{"type":"SPLIT_FROM","target":"lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68","evidenceIds":["e1"],"note":"Atomic successor: the direct filing under art. 32."}]}
```

## lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02

- inputSha256: `33c156e2aec291af289b5dc7b6bdf6922e9e569d107d1fbe0c98b45f7848d3f7`
- dependencyDigests: `{}`
- passages: pc10602-cao-2023-09-22-time-credit-supplement/p-01ca1646afa0a07d1d07c828 (context), pc10602-cao-2023-09-22-time-credit-supplement/p-9edd99b640d33d146e6e504c (cited), pc10602-cao-2023-09-22-time-credit-supplement/p-6d78e622b743edb9651aa83c (cited), pc10602-cao-2023-09-22-time-credit-supplement/p-fb5c59fa05cf90029f17bd84 (cited), pc10602-cao-2023-09-22-time-credit-supplement/p-1037dc27286a88177d66de28 (cited), pc10602-cao-2023-09-22-time-credit-supplement/p-0e9b2d9e223a832953dfda7e (context), pc10602-cao-2023-09-22-time-credit-supplement/p-d9f64e0ad79c8b8b213f6284 (context), pc10602-cao-2023-09-22-time-credit-supplement/p-6f634e2ec051e97bdc394348 (cited), pc10602-cao-2023-09-22-time-credit-supplement/p-de1bee2320a77ce0a600c781 (context), cao-deposit-notice-2023-12-15/p-df4c734ca63acd00e608a170 (context), cao-deposit-notice-2023-12-15/p-2b9f5b42008d2435eb0ce256 (cited), cao-deposit-notice-2023-12-15/p-a7470766299776fe83ff3631 (context), pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18/p-e242b9c5f3a34d9301d285b5 (context), pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18/p-81c8e4b8700fe60a6a8744cf (cited), pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18/p-7e0b839fc9bdfd8fbaa272c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02","kind":"reference","title":"Concrete industry (PSC 106.02): agreement 183476 of 22 September 2023 on a supplementary allowance for landing-job time credit, ended on 30 June 2025 and for arts. 1 and 4 on 31 December 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-9edd99b640d33d146e6e504c","quote":"La présente convention collective de travail Deze collectieve arbeidsovereenkomst is van\ns'applique aux employeurs et aux ouvriers des toepassing op de werkgevers en op de arbeiders van\nentreprises ressortissant à la Sous-commission de ondernemingen die ressorteren onder het Paritair\nparitaire de l'industrie du béton (SCP 106.02). Subcomité voor de betonindustrie (PSC 106.02)."},{"id":"e2","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-6d78e622b743edb9651aa83c","quote":"Les ouvriers qui, en application de l'article 3 de la De arbeiders die, in toepassing van artikel 3 van de\nconvention collective de travail n° 170 du 30 mai collectieve arbeidsovereenkomst nr. 170 van 30 mei\n2023, bénéficient d'une diminution de l/Seme ou 2023, genieten van een 1/se of 1/2e landingsbaan\n1/2eme dans le cadre des emplois de fin de carrière met onderbrekingsuitkering (RVA) vanaf 55 jaar of\navec une allocation d'interruption (ONEM) à partir de later, hebben recht op een aanvullende vergoeding\n55 ans ou au-delà, ont droit à une indemnité bij tijdskrediet landingsbaan betaald door het Sociaal\ncomplémentaire en cas de crédit-temps fin de Fonds van de Betonindustrie.\ncarrière payée par le Fonds Social de l'Industrie du\nBéton."},{"id":"e3","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-fb5c59fa05cf90029f17bd84","quote":"L'indemnité complémentaire en cas de crédit-temps De aanvullende vergoeding bij tijdskrediet\nfin de carrière s'élève à € 60,00 brut par mois en cas landingsbaan bedraagt € 60,00 bruto per maand in\nd'une diminution de 1/5eme. het geval van een l/Se landingsbaan.\nL'indemnité complémentaire en cas de crédit-temps De aanvullende vergoeding bij tijdskrediet\nfin de carrière s'élève à € 80,00 brut par mois en cas landingsbaan bedraagt € 80,00 bruto per maand in\nd'une diminution de 1/2eme. het geval van een 1/2e landingsbaan.\nSi l'ouvrier reçoit pour le mois en question une prime Indien de arbeider voor de desbetreffende maand\nde continuation du Fonds Social de l'Industrie du een blijfpremie ontvangt van het Sociaal Fonds van\nBéton, le montant de l'indemnité complémentaire en de Betonindustrie, dan wordt het bedrag van de\ncas de crédit-temps fin de carrière sera déduit du aanvullende vergoeding bij tijdskrediet landingsbaan\nmontant de cette prime de continuation. in mindering gebracht van het bedrag van deze\nblijfpremie."},{"id":"e4","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-1037dc27286a88177d66de28","quote":"L'ouvrier doit formuler sa demande concernant De arbeider dient zijn aanvraag voor een aanvullende\nl'indemnité complémentaire en cas de crédit-temps vergoeding bij tijdskrediet landingsbaan schriftelijk in\nemploi de fin de carrière par écrit auprès du Fonds te dienen bij het Sociaal Fonds van de Betonindustrie.\nSocial de l'Industrie du Béton.\nCette demande écrite est effectuée au moyen du Deze schriftelijke aanvraag gebeurt via het\nformulaire prescrit en annexe, disponible sur le site voorgeschreven formulier in bijlage, beschikbaar op\ninternet du Fonds Social (www.fondsbeton.be). de website van het Sociaal Fonds\n(www.fondsbeton.be).\nL'ouvrier joint à la demande les documents De arbeider voegt bij zijn aanvraag de nodige\nnécessaires, comme décrit dans le formulaire de documenten, zoals omschreven in het\ndemande. aanvraagformulier."},{"id":"e5","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-fb5c59fa05cf90029f17bd84","quote":"Cette indemnité complémentaire est accordée par Deze aanvullende vergoeding wordt toegekend per\nmois calendrier complet à partir du mois de juillet volledige kalendermaand vanaf juli 2023 tot en met\n2023 jusqu'au mois de juin 2025 à condition que juni 2025 voor zover de betrokken arbeider voor deze\nl'ouvrier concerné remplisse les conditions pour ces kalendermaanden aan de voorwaarden voldoet.\nmois calendrier."},{"id":"e6","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-1037dc27286a88177d66de28","quote":"La demande doit être introduite avant le 31 De aanvraag moet worden ingediend voor 31\ndécembre 2025 (date limite). december 2025 (uiterste datum)."},{"id":"e7","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement","passageId":"p-6f634e2ec051e97bdc394348","quote":"La présente convention collective de travail entre en Deze collectieve arbeidsovereenkomst treedt in\nvigueur le 1er juillet 2023 et cesse d'être en vigueur werking op ljuli 2023 en treedt buiten werking op 30\nle 30 juin 2025, sauf les articles 1 et 4 qui cessent juni 2025, behoudens artikelen 1 en 4 die buiten\nd'être en vigueur le 31 décembre 2025. werking treden op 31 december 2025."},{"id":"e8","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-2b9f5b42008d2435eb0ce256","quote":"PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE\nCollectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan\n- uitvoering van overeenkomst nummer 110211 van 27/06/2012\n- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen\n- registratienummer : 183476/CO/1060200."},{"id":"e9","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18","passageId":"p-81c8e4b8700fe60a6a8744cf","quote":"Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 22 september 2023, du 22 septembre 2023, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Subcomité voor de betonindustrie, betreffende Sous-commission paritaire de l’industrie du béton, relative à l’indem-\nde aanvullende vergoeding bij tijdskrediet landingsbaan. nité complémentaire en cas de crédit-temps emploi de fin de carrière."},{"id":"e10","sourceId":"pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18","passageId":"p-81c8e4b8700fe60a6a8744cf","quote":"BELGISCH STAATSBLAD — 01.03.2024"}],"actor":{"text":"The social fund of the concrete industry, for manual workers of undertakings under the joint subcommittee for the concrete industry (PSC 106.02).","evidenceIds":["e1","e2"]},"action":{"text":"Paid a supplementary allowance for landing-job time credit: EUR 60.00 gross a month for a one-fifth and EUR 80.00 gross a month for a half-time landing job.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The worker had a one-fifth or half-time landing job with an interruption allowance of the National Employment Office, from the age of 55 under art. 3 of agreement no. 170 of 30 May 2023 or from the age of 60 under art. 8, § 1, of agreement no. 103 of 27 June 2012.","evidenceIds":["e2"]},{"text":"The worker applied in writing to the social fund with the prescribed form and the necessary documents.","evidenceIds":["e4"]}],"exceptions":[{"text":"For a month in which the worker received a staying bonus of the fund, the allowance was deducted from the amount of that bonus.","evidenceIds":["e3"]}],"timing":[{"text":"Granted for complete calendar months from July 2023 up to and including June 2025.","evidenceIds":["e5"]},{"text":"The application had to be filed before 31 December 2025, which the agreement calls the final date.","evidenceIds":["e6"]},{"text":"The agreement applied from 1 July 2023 to 30 June 2025, except arts. 1 and 4, which ended on 31 December 2025 (art. 8). The deposit notice of 15 December 2023 gives only the general term, subject to provisions to the contrary.","evidenceIds":["e7","e8"]},{"text":"Made generally binding by the royal decree of 18 February 2024, published on 1 March 2024.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"EUR 60.00 and EUR 80.00 gross a month.","evidenceIds":["e3"]}],"limitations":["Read in the deposited agreement (183476/CO/106.02), the royal decree of 18 February 2024 and the deposit notice of 15 December 2023.","The agreement covers the concrete industry (PSC 106.02), not undertakings under the joint committee for the construction industry (PC 124).","Agreements nos. 103 and 170 of the National Labour Council, the rules on the interruption allowance and the later agreement of 27 April 2026 are not described here.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"MIXED","lifecycle":{"state":"HISTORICAL","reason":"The agreement ended on 30 June 2025 and its arts. 1 and 4 on 31 December 2025 (art. 8). An agreement of 27 April 2026, registered under number 199626, covers calendar months from January 2026; it has no record created as successor of this one, so no successor is named."}}
```

## lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb

- inputSha256: `48b3d46ebb749d3404755e850b6c828d125f4d08939cbf524fd9a8c19ec8c93a`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-b6c670d025bef6268a6f6ee6 (context), royal-decree-2007-12-27-gazette/p-dcae1563bd84283be0609ac2 (cited), royal-decree-2007-12-27-gazette/p-f551df350a6a89b7f3ed3d9a (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb","kind":"deadline","title":"Historical (until 31 August 2012): spouse or heirs in direct line who continued the activities of a registered contractor informed the registration commission within fifteen days (royal decree of 27 December 2007, art. 6, § 2)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-dcae1563bd84283be0609ac2","quote":"§ 2. Lorsqu’un entrepreneur enregistré cesse ses activités et que ces § 2. Wanneer een geregistreerde aannemer zijn werkzaamheden\nactivités sont continuées par le conjoint ou par un ou plusieurs héritiers stopzet en die werkzaamheden worden voortgezet door de echtgenoot\nou successibles en ligne directe de cet entrepreneur, celui qui continue of door één of meer erfgenamen of erfgerechtigden in de rechte lijn van\nles activités doit en informer dans les quinze jours la commission die aannemer, moet degene die de werkzaamheden voortzet daarvan\nd’enregistrement compétente. Cette information est considérée comme binnen vijftien dagen kennis geven aan de bevoegde registratie-\nune demande d’enregistrement conformément à l’article 3. En atten- commissie. Die kennisgeving geldt als een aanvraag tot registratie\ndant la décision de la commission, l’enregistrement initial est censé overeenkomstig artikel 3. In afwachting van een beslissing van de\nvaloir dans le chef de la personne qui continue les activités. commissie wordt de oorspronkelijke registratie geacht geldig te blijven\nten name van degene die de werkzaamheden voortzet."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e3","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The person who continues the activities: the spouse or one or more heirs or persons entitled to inherit in direct line of the registered contractor ('par un ou plusieurs héritiers ou successibles en ligne directe' / 'één of meer erfgenamen of erfgerechtigden in de rechte lijn').","evidenceIds":["e1"]},"action":{"text":"Had to inform the competent registration commission. That notice counted as an application for registration in accordance with art. 3. Pending the decision of the commission the original registration was deemed to be valid for the person who continued the activities.","evidenceIds":["e1"]},"conditions":[{"text":"A registered contractor ceased the activities and those activities were actually continued by one of these persons. The text does not mention death as the trigger.","evidenceIds":["e1"]}],"timing":[{"text":"Within fifteen days.","evidenceIds":["e1"]},{"text":"Historical: art. 6 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","It is not certain from the grammar whether 'in direct line' also limits the word 'heirs'; the wording of both languages is given and the point stays UNKNOWN.","The temporary validity lasted only until the decision; the article does not transfer the registration permanently.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 6, § 2 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."}}
```

## lk-a625e791-c6c6-407b-9579-a9d77fd49399

- inputSha256: `42864e62ad2f9a3f6c9457feeeeb8d22a1a7d4ff410c9f99d3081519054ab932`
- dependencyDigests: `{}`
- passages: vat-royal-decree-3/p-de2d5b6548d8408aeefc9434 (cited), vat-royal-decree-3/p-bfc8a05ec8e3e1c104e6bf5f (cited), vat-royal-decree-3/p-efd438a3e1d9b1405cd8b5fd (cited), vat-royal-decree-3/p-45f75a697a916dd686ccc6e6 (cited), vat-royal-decree-3/p-c47642cb974816a28d4d756e (cited), vat-royal-decree-3/p-fb248562aa689b69141f5ab2 (context), vat-revisions-royal-decree-2019-05-12/p-5fc6eb2cbb9bfd0a5d253eba (context), vat-revisions-royal-decree-2019-05-12/p-79854114c0816eb2d081423b (cited), vat-revisions-royal-decree-2019-05-12/p-e9929b409a6ae0e0583979d4 (context), vat-revisions-royal-decree-2019-05-12/p-a5b2eea4771183055b2031ea (context), vat-revisions-royal-decree-2019-05-12/p-52d8c04a67113936adb40c8c (cited), vat-revisions-royal-decree-2019-05-12/p-e3ed351bfb75f0106dbc99cf (context), vat-royal-decree-3/p-392b49c77b42e956c50feb21 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a625e791-c6c6-407b-9579-a9d77fd49399","kind":"financial","title":"Royal decree no. 3, art. 21ter (historical): regularising VAT deduction for the letting of buildings with VAT, for tax that became chargeable before 1 January 2019","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:"},{"id":"e2","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;"},{"id":"e3","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;"},{"id":"e4","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken."},{"id":"e5","sourceId":"vat-royal-decree-3","passageId":"p-efd438a3e1d9b1405cd8b5fd","quote":"§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid."},{"id":"e6","sourceId":"vat-royal-decree-3","passageId":"p-efd438a3e1d9b1405cd8b5fd","quote":"Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag."},{"id":"e7","sourceId":"vat-royal-decree-3","passageId":"p-c47642cb974816a28d4d756e","quote":"§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019."},{"id":"e8","sourceId":"vat-royal-decree-3","passageId":"p-45f75a697a916dd686ccc6e6","quote":"In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben."},{"id":"e9","sourceId":"vat-revisions-royal-decree-2019-05-12","passageId":"p-79854114c0816eb2d081423b","quote":"In afdeling VI van hetzelfde besluit wordt een artikel 21ter ingevoegd"},{"id":"e10","sourceId":"vat-revisions-royal-decree-2019-05-12","passageId":"p-52d8c04a67113936adb40c8c","quote":"Dit besluit treedt in werking op de datum van de bekendmaking in het Belgisch Staatsblad."},{"id":"e11","sourceId":"vat-royal-decree-3","passageId":"p-de2d5b6548d8408aeefc9434","quote":"werd ingevoegd met ingang van 27.05.2019"},{"id":"e12","sourceId":"vat-royal-decree-3","passageId":"p-45f75a697a916dd686ccc6e6","quote":"De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte"},{"id":"e13","sourceId":"vat-royal-decree-3","passageId":"p-45f75a697a916dd686ccc6e6","quote":"Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften."},{"id":"e14","sourceId":"vat-royal-decree-3","passageId":"p-45f75a697a916dd686ccc6e6","quote":"Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019."},{"id":"e15","sourceId":"vat-royal-decree-3","passageId":"p-bfc8a05ec8e3e1c104e6bf5f","quote":"Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt."}],"actor":{"text":"A taxable person who lets a building or part of a building under art. 44, § 3, 2°, d), of the VAT Code.","evidenceIds":["e1"]},"action":{"text":"Could exercise the right of deduction by regularisation for the tax listed in § 1 that gave no full right to deduct when it became chargeable.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Goods and services other than capital goods: they had not yet been used or consumed and were then used for that letting.","evidenceIds":["e2"]},{"text":"Capital goods that are the object of the letting or with which it is carried out: the period of art. 48, § 2, of the VAT Code had not expired.","evidenceIds":["e3","e4"]},{"text":"The regularisation depended on filing an inventory of the goods and services with the competent VAT office.","evidenceIds":["e5"]},{"text":"The inventory was drawn up in two copies, one of them for that office. It stated in detail the goods and services, the date and number of the purchase invoice or import document, the taxable amount and the amount to be regularised.","evidenceIds":["e6"]},{"text":"The article applied only to tax that became chargeable before 1 January 2019.","evidenceIds":["e7"]}],"exceptions":[{"text":"No payment order or equivalent operation took place for the periods of the first eleven monthly or first three quarterly returns of 2019.","evidenceIds":["e8"]}],"timing":[{"text":"Inserted by art. 6 of the royal decree of 12 May 2019, which entered into force on the day of its publication in the Gazette. FisconetPlus gives 27 May 2019.","evidenceIds":["e9","e10","e11"]},{"text":"The amount was set off in box 71 of the periodic return and a balance owed by the State was carried to later periods. What could not be set off in the first eleven monthly or first three quarterly returns of 2019 was stated in full in the twelfth monthly or fourth quarterly return of 2019.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"For capital goods the regularisation was the tax not deducted, reduced by one fifth or one fifteenth per year according to art. 9 and the nature or use of the goods. The years ran from 1 January of the year relevant for the deduction under arts. 2 and 9 to 31 December of the year before the letting began.","evidenceIds":["e15"]}],"limitations":["Arts. 3 and 9 of royal decree no. 3 and arts. 44 to 49 of the VAT Code were not examined for this record.","The detailed rules that the Minister of Finance could set under § 5 were not found in the archive and were not read.","Read in the archived FisconetPlus text and in the archived text of the royal decree of 12 May 2019. Flie does not calculate deductions or revisions.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Transitional rule for tax that became chargeable before 1 January 2019, with the last regularisation in the returns for the end of 2019."}}
```

## lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d

- inputSha256: `1ae2e42d4364adf7b39b470ebccaa69ecf3c7a3f1d3ef9cfbffb2e274a9fa3f9`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-dcae1563bd84283be0609ac2 (context), royal-decree-2007-12-27-gazette/p-f551df350a6a89b7f3ed3d9a (cited), royal-decree-2007-12-27-gazette/p-43d28745763067fdeb617e2b (context), royal-decree-2007-12-27-gazette/p-fc00c2c49022fdb24a8d0bef (context), royal-decree-2007-12-27-gazette/p-b74ad4a3ac742c2d167ca9b0 (cited), royal-decree-2007-12-27-gazette/p-7b8825f6ded670931aa1e7e7 (context), withholding-registration-royal-decree-2012-08-03/p-c04ea9a9b142e80d51723b61 (context), withholding-registration-royal-decree-2012-08-03/p-b1d1808fd998b4f680cf0380 (cited), withholding-registration-royal-decree-2012-08-03/p-c367fdfbff202daaca6c5b6c (cited), withholding-registration-royal-decree-2012-08-03/p-b6889dbf5302aa332e107e09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d","kind":"deadline","title":"Historical (until 31 August 2012): a one-partner company that took over the sole proprietorship of a registered contractor informed the registration commission within fifteen days (royal decree of 27 December 2007, art. 6, § 3)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-f551df350a6a89b7f3ed3d9a","quote":"§ 3. Lorsqu’un entrepreneur enregistré transforme son entreprise § 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt\nindividuelle en une société dans laquelle il est l’unique associé, tot een vennootschap waarin hij de enige vennoot is, moet die\ncette société doit en informer la commission d’enregistrement compé- vennootschap binnen vijftien dagen nadat de oprichtingsakte van de\ntente dans les quinze jours de l’acte de constitution de la société. vennootschap is verleden, de bevoegde registratiecommissie inlichten.\nCette information est considérée comme une demande d’enregistre- Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-\nment conformément à l’article 3. En attendant la décision de la eenkomstig artikel 3. In afwachting van een beslissing van de\ncommission, l’enregistrement initial est censé valoir dans le chef de la commissie wordt de oorspronkelijke registratie geacht geldig te blijven\nsociété. ten name van de vennootschap."},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-b74ad4a3ac742c2d167ca9b0","quote":"Le présent arrêté entre en vigueur le 1er janvier 2008"},{"id":"e3","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-b1d1808fd998b4f680cf0380","quote":"De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven."},{"id":"e4","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"Treden in werking op 1 september 2012 :"},{"id":"e5","sourceId":"withholding-registration-royal-decree-2012-08-03","passageId":"p-c367fdfbff202daaca6c5b6c","quote":"2° dit besluit."}],"actor":{"text":"The company into which a registered contractor converted the sole proprietorship and of which the contractor was the only partner.","evidenceIds":["e1"]},"action":{"text":"Had to inform the competent registration commission. That notice counted as an application for registration in accordance with art. 3 (the Dutch text says a new application). Pending the decision of the commission the original registration was deemed to be valid for the company.","evidenceIds":["e1"]},"timing":[{"text":"Within fifteen days after the deed of incorporation of the company.","evidenceIds":["e1"]},{"text":"Historical: art. 6 applied from 1 January 2008 (art. 43) until 31 August 2012. Arts. 1 to 18 were repealed by the royal decree of 3 August 2012 (art. 1) with effect from 1 September 2012 (art. 2, 2°).","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Read from the first publication in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition). The two columns are interleaved in the quotations, French first and then Dutch on each line.","Changes to this article between 2008 and 2012 were not found in a dated version and stay UNKNOWN.","The temporary validity lasted only until the decision; the article does not transfer the registration automatically.","Registration as a contractor no longer exists under this decree, so no present duty follows from this record.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Art. 6, § 3 was repealed from 1 September 2012 by the royal decree of 3 August 2012 (arts. 1 and 2, 2°). No successor rule on registration as a contractor was found in the decree."}}
```

## lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e

- inputSha256: `a6643fa1cda7266faa7104276355379c55f66e3c88a21f5a54959f06bb744fa5`
- dependencyDigests: `{}`
- passages: vat-code-art-53/p-4b6bc511c2674667e1628ab6 (cited), vat-code-art-53/p-2fb2125737c8db6ba3b6075f (cited), vat-code-art-53/p-f472cdf9aad9d7dcca40b304 (context), vat-code-art-53/p-b37a8ae52a92b6d48ac3a7f7 (cited), vat-code-art-53/p-bb38ce2692132d9bb30299fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e","kind":"obligation","title":"VAT Code, old art. 53, § 1 (historical, 1990 to 1992): joint liability of the customer for a missing or incorrect invoice","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"§ 1. De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk, waarvan het uitreiken is voorgeschreven door de artikelen 50 en 52 of door de ter uitvoering ervan gegeven regelen, niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt."},{"id":"e2","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen."},{"id":"e3","sourceId":"vat-code-art-53","passageId":"p-2fb2125737c8db6ba3b6075f","quote":"De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting."},{"id":"e4","sourceId":"vat-code-art-53","passageId":"p-4b6bc511c2674667e1628ab6","quote":"(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"},{"id":"e5","sourceId":"vat-code-art-53","passageId":"p-b37a8ae52a92b6d48ac3a7f7","quote":"(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"}],"actor":{"text":"The customer of a supplier of goods or services.","evidenceIds":["e1"]},"action":{"text":"Was jointly and severally liable with the supplier to the State for the VAT.","evidenceIds":["e1"]},"conditions":[{"text":"The invoice or equivalent document required by arts. 50 and 52 or their implementing rules was not issued. Or it was incorrect on the names and addresses of the parties, the nature or quantity of the goods or services, or the price or its accessories. Or it did not state the VAT due or stated it incorrectly.","evidenceIds":["e1"]}],"exceptions":[{"text":"A customer who proved the identity of the supplier and payment of the price and the VAT, or part of it, was released to that extent.","evidenceIds":["e2"]},{"text":"§ 1 did not apply where the customer was personally liable for the VAT under art. 52, last paragraph.","evidenceIds":["e3"]}],"timing":[{"text":"FisconetPlus shows this text from 1 January 1990 and says that art. 53 was replaced from 1 January 1993. These dates come from headings of the publisher.","evidenceIds":["e4","e5"]}],"limitations":["The Acts of 8 August 1980, 22 December 1989 and 28 December 1992 were not read. The dates and the exact start and end are therefore unverified.","Historical text. It says nothing about liability under the rules in force today.","Split on 23 December 2026 from lk-ad6c7175-a808-43e7-b654-1a6c4ad37849; this record states only the joint liability for a missing or incorrect invoice (old art. 53, § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","lifecycle":{"state":"HISTORICAL","reason":"Historical text of art. 53 of the VAT Code, shown by FisconetPlus from 1 January 1990 and replaced from 1 January 1993."},"relationships":[{"type":"SPLIT_FROM","target":"lk-ad6c7175-a808-43e7-b654-1a6c4ad37849","evidenceIds":["e1"],"note":"Atomic successor: the joint liability for a missing or incorrect invoice (old art. 53, § 1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### vat-code-art-53 p-2fb2125737c8db6ba3b6075f (cited by lk-0491fbb7-f536-4c65-bb54-4cd438ba8751, lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3, lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e)

```text
§ 1. De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk, waarvan het uitreiken is voorgeschreven door de artikelen 50 en 52 of door de ter uitvoering ervan gegeven regelen, niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt.
De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen.
De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting.
```

### vat-code-art-53 p-f472cdf9aad9d7dcca40b304 (cited by lk-0491fbb7-f536-4c65-bb54-4cd438ba8751, lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3, lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e)

```text
§ 2. Wanneer ten aanzien van goederen en diensten waarvoor de in artikel 59, § 2, bedoelde deskundige schatting kan worden gevorderd bevonden wordt dat de belasting werd voldaan over een onvoldoende maatstaf, is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld.
```

### vat-code-art-53 p-c2ca8ad68f1afd1350e766b5 (cited by lk-0491fbb7-f536-4c65-bb54-4cd438ba8751, lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3)

```text
§ 3. De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is. Deze belastingplichtige is hoofdelijk gehouden tot de betaling van de belasting.
De Koning bepaalt de toepassingsmodaliteiten voor de betaling van deze belasting.
[Top]
```

### vat-code-art-53 p-b37a8ae52a92b6d48ac3a7f7 (cited by lk-0491fbb7-f536-4c65-bb54-4cd438ba8751, lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3, lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e)

```text
Artikel 53
(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))
Belastingplichtigen, met uitzondering van degenen die geen enkel recht op aftrek hebben, zijn gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van hun werkzaamheid;
2° een factuur of een als zodanig geldend stuk uit te reiken voor de door hen verrichte leveringen van goederen en voor de door hen verstrekte diensten;
3° iedere maand aangifte te doen van het bedrag der in dit Wetboek bedoelde handelingen die zij hebben verricht of die aan hen werden verstrekt, gedurende de vorige maand in het kader van hun economische activiteit, van het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen, en van de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Europese Gemeenschappen uitgevaardigde reglementering inzake statistieken en om de controle op de toepassing van de belasting te verzekeren;
4° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 3° voorgeschreven aangifte.
In afwijking van het eerste lid zijn de in artikel 56, § 2, bedoelde belastingplichtigen gehouden tot de in 1° en 2° van dit lid bepaalde verplichtingen.
[Top]
```

### vat-code-art-53 p-4b6bc511c2674667e1628ab6 (cited by lk-0491fbb7-f536-4c65-bb54-4cd438ba8751, lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3, lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e)

```text
Artikel 53
(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))
```

### vat-code-art-53 p-bb38ce2692132d9bb30299fa (context by lk-0491fbb7-f536-4c65-bb54-4cd438ba8751, lk-3c5722f7-b08a-4cbe-8d5b-134302935ea3, lk-e1ba226d-8da3-4bd8-8adf-2b32939cd28e)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en die hem geen enkel recht op aftrek verlenen, is ertoe gehouden een factuur uit te reiken aan zijn medecontractant of ervoor te zorgen dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt :
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een in artikel 15, §§ 4 en 5, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
3° wanneer hij een in artikel 39bis, eerste lid, 2°, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer, vóór de levering van een goed of vóór de voltooiing van een dienst bedoeld in 1° en 2°, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, en 22, § 2;
5° wanneer, vóór een in artikel 39bis, eerste lid, 1° tot 3°, bedoelde levering, de prijs geheel of gedeeltelijk wordt ontvangen.
De uitreiking van facturen door de medecontractant wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de goederen levert of de diensten verstrekt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur en dient te worden uitgereikt door dezelfde persoon als degene die de oorspronkelijke factuur heeft uitgereikt.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de in België verrichte leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
[Top]
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (cited by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-7c945e4f62eed0315ba621c9 (cited by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9)

```text
Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met
deux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling
réception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de
jusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum
automatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende
aanvragen.
```

### royal-decree-2007-12-27-gazette p-1dfac0b7c655a82663d07e8d (context by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84)

```text
Art. 34. Par dérogation à l’article 18, § 2, les avis du groupe Art. 34. In afwijking van artikel 18, § 2, worden de in artikel 17, § 2,
d’impulsion visés à l’article 17, § 2 sont publiés au Moniteur belge bedoelde adviezen van de stuurgroep bekend gemaakt in het Belgisch
comme les décisions coulés en force de chose jugée visées à l’article 401, Staatsblad zoals de in kracht van gewijsde gegane uitspraken als
```

### royal-decree-2007-12-27-gazette p-fc00c2c49022fdb24a8d0bef (context by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 42. L’arrêté royal du 26 décembre 1998 portant exécution des Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering
articles 400, 401, 403, 404 et 406 du Code des impôts sur les revenus van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de
1992 et de l’article 30bis de la loi du 27 juin 1969 révisant l’arrêté-loi du inkomstenbelastingen 1992 en van artikel 30bis van de wet van
28 décembre 1944 concernant la sécurité sociale des travailleurs, est 27 juni 1969 tot herziening van de besluitwet van 28 december 1944
abrogé. betreffende de maatschappelijke zekerheid der arbeiders, wordt opge-
heven.
CHAPITRE IX. — Entrée en vigueur HOOFDSTUK IX. — Inwerkingtreding
```

### royal-decree-2007-12-27-gazette p-b74ad4a3ac742c2d167ca9b0 (cited by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 43. Le présent arrêté entre en vigueur le 1er janvier 2008 à Art. 43. Dit besluit treedt in werking op 1 januari 2008 met
l’exclusion des articles 2, § 5, 3, dernier alinéa et 9, § 1er, dernier alinéa uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, § 1, laatste lid, die
qui ne sont applicables qu’aux demandes qui sont soumises à partir de slechts van toepassing zijn op de aanvragen die worden ingediend
la date de la création de la commission centrale d’enregistrement visée vanaf de datum van oprichting van de centrale registratiecommissie als
à l’article 9, § 1er, dernier alinéa. bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27-gazette p-7b8825f6ded670931aa1e7e7 (context by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 44. Notre Ministre qui a les Finances dans ses attributions, Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister
Notre Ministre qui a la Banque-Carrefour des Entreprises dans ses die bevoegd is voor de Kruispuntbank van Ondernemingen, Onze
attributions, Notre Ministre qui a les Affaires sociales dans ses Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd
attributions, Notre Ministre qui a les Guichets d’entreprises dans ses is voor de Ondernemingsloketten en Onze Minister die bevoegd is voor
attributions et Notre Ministre qui a l’Emploi dans ses attributions sont Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit
chargés, chacun en ce qui le concerne, de l’exécution du présent arrêté. besluit.
Donné à Châteauneuf-de-Grasse, le 27 décembre 2007. Gegeven te Châteauneuf-de-Grasse, 27 december 2007.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Vice-Premier Ministre et Ministre des Finances, De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS D. REYNDERS
La Ministre de l’Economie, des Indépendants et de l’Agriculture, De Minister van Economie, Zelfstandigen en Landbouw,
Mme S. LARUELLE Mevr. S. LARUELLE
Le Ministre de l’Emploi, De Minister van Werk,
J. PIETTE J. PIETTE
La Ministre des Affaires sociales et de la Santé publique, De Minister van Sociale Zaken en Volksgezondheid,
Mme L. ONKELINX Mevr. L. ONKELINX
Moniteur belge, rue de Louvain 40-42, 1000 Bruxelles. − Belgisch Staatsblad, Leuvenseweg 40-42, 1000 Brussel.
Conseiller/Adviseur : A. VAN DAMME
```

### withholding-registration-royal-decree-2012-08-03 p-c04ea9a9b142e80d51723b61 (context by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Tekst
```

### withholding-registration-royal-decree-2012-08-03 p-b1d1808fd998b4f680cf0380 (cited by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Artikel 1. De artikelen 1 tot 18 van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 401, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden opgeheven.
```

### withholding-registration-royal-decree-2012-08-03 p-c367fdfbff202daaca6c5b6c (cited by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 2. Treden in werking op 1 september 2012 :
1° de artikelen 17, b), 18, 19 en 20 van de wet van 7 november 2011 houdende fiscale en diverse bepalingen;
2° dit besluit.
```

### withholding-registration-royal-decree-2012-08-03 p-b6889dbf5302aa332e107e09 (context by lk-09e75ae2-fdd2-4da0-9c27-cffa87ae8f84, lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9, lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 3. Onze Minister bevoegd voor Financiën, Onze Minister bevoegd voor Sociale Zaken en Onze Minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 3 augustus 2012.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
S. VANACKERE
De Vice-Eerste Minister en Minister van Sociale Zaken en Volksgezondheid,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
```

### foreign-workers-act-1999 p-086ec861b24246a8bd8064a6 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
2&#1040; de identiteit en het adres van de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in 1&#1040; heeft tewerkgesteld;
3&#1040; de plaats waar de illegaal verblijvende onderdanen van derde landen de prestaties bedoeld in 1&#1040; hebben geleverd;
4&#1040; de identiteit en het adres van de bestemmeling van de kennisgeving.
Een afschrift van deze kennisgeving wordt door de sociaal inspecteurs overgezonden aan de werkgever die de illegaal verblijvende onderdanen van derde landen bedoeld in het derde lid, 1&#1040;, heeft tewerkgesteld.]1
----------
(1)<Ingevoegd bij DDG 2023-03-27/17, art. 102, 015; Inwerkingtreding : 01-07-2023>
Art. 12/3_VLAAMS_GEWEST. [1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als ze [3 ...]3 :
1� een buitenlandse onderdaan Belgi� hebben laten binnenkomen om er te worden tewerkgesteld, of daaraan hebben bijgedragen, tenzij de buitenlandse onderdaan in het bezit is van een geldige arbeidskaart en met uitzondering van een buitenlandse onderdaan voor wie de werkgever na zijn aankomst in Belgi� een arbeidsvergunning kan verkrijgen om er te worden tewerkgesteld;
2� een buitenlandse onderdaan hebben beloofd, tegen betaling van welke vergoeding ook, hetzij een betrekking voor hem te zoeken, hetzij hem een betrekking te bezorgen, hetzij formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
3� van een buitenlandse onderdaan een vergoeding in welke vorm ook hebben [3 gevraagd]3 of aangenomen, hetzij om voor hem een betrekking te zoeken, hetzij om hem een betrekking te bezorgen, hetzij om formaliteiten te vervullen voor zijn tewerkstelling in Belgi�;
4� [5 zijn opgetreden tussen de volgende personen en autoriteiten en er daden zijn gesteld die die personen of autoriteiten op een dwaalspoor kunnen brengen:
a) een buitenlandse onderdaan en een werkgever;
b) een buitenlandse onderdaan en de autoriteiten die zijn belast met de toepassing van deze wet of de uitvoeringsbesluiten ervan of met de controle en het toezicht op deze wet of de uitvoeringsbesluiten ervan;
c) een werkgever en de autoriteiten, vermeld in punt b)]5.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De rechter kan bovendien de straffen, vermeld in artikel 12/5 en 12/6, uitspreken.
� 2. In afwijking van artikel 42, 1�, van het Strafwetboek kan de bijzondere verbeurdverklaring, die wordt opgelegd door de rechter, ook worden toegepast op de roerende goederen en op de onroerende goederen door incorporatie of door bestemming, die het voorwerp hebben uitgemaakt van een inbreuk op dit artikel of die gediend hebben tot of bestemd waren voor het plegen van de inbreuk, zelfs als die goederen niet behoren tot de eigendom van de overtreder.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 30, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 10, 016; Inwerkingtreding : 01-01-2024>
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc; excerpt; retrieve the complete passage with source.passages)

```text
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden een hoofdaannemer en een intermediaire aannemer, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden de volgende personen gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen :
1� de opdrachtgever, buiten het kader van een onderaanneming, als zijn aannemer een van de inbreuken, vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aanne
[... 2202 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc; excerpt; retrieve the complete passage with source.passages)

```text
[... 3874 characters before]
 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### foreign-workers-act-1999 p-5a3b1dfa4c688a1d5462a504 (context by lk-261193a7-00e0-47cc-a040-54a927cfaccc)

```text
Art. 12/5_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van ��n maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (context by lk-82ada32c-b579-4d47-bf7f-b7c3efdc4ce9)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### pc10602-cao-2023-09-22-time-credit-supplement p-01ca1646afa0a07d1d07c828 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Neerlegging-Dépôt: 17/10/2023
Regist.-Enregistr.: 31/10/2023
W: 183476/CO/106.02
Sous-commission paritaire de Paritair Subcomité voor
l'industrie du béton (SCP 106.02) de betonindustrie (PSC 106.02)
Convention collective de travail du 22/09/2023 Collectieve arbeidsovereenkomst van 22/09/2023
INDEMNITE COMPLEMENTAIRE EN CAS DE CREDIT- AANVULLENDE VERGOEDING BIJ TIJDSI<REDIET
TEMPS EMPLOI DE FIN DE CARRIERE LANDINGSBAAN
```

### pc10602-cao-2023-09-22-time-credit-supplement p-9edd99b640d33d146e6e504c (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 1- Champ d'application Artikell - Toepassingsgebied
La présente convention collective de travail Deze collectieve arbeidsovereenkomst is van
s'applique aux employeurs et aux ouvriers des toepassing op de werkgevers en op de arbeiders van
entreprises ressortissant à la Sous-commission de ondernemingen die ressorteren onder het Paritair
paritaire de l'industrie du béton (SCP 106.02). Subcomité voor de betonindustrie (PSC 106.02).
Par "ouvriers", on entend: les ouvriers et les Onder "arbeiders" wordt verstaan: de arbeiders en
ouvrières. de arbeidsters.
```

### pc10602-cao-2023-09-22-time-credit-supplement p-6d78e622b743edb9651aa83c (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 2 - Ayants-droits Artikel 2 - Rechthebbenden
Les ouvriers qui, en application de l'article 3 de la De arbeiders die, in toepassing van artikel 3 van de
convention collective de travail n° 170 du 30 mai collectieve arbeidsovereenkomst nr. 170 van 30 mei
2023, bénéficient d'une diminution de l/Seme ou 2023, genieten van een 1/se of 1/2e landingsbaan
1/2eme dans le cadre des emplois de fin de carrière met onderbrekingsuitkering (RVA) vanaf 55 jaar of
avec une allocation d'interruption (ONEM) à partir de later, hebben recht op een aanvullende vergoeding
55 ans ou au-delà, ont droit à une indemnité bij tijdskrediet landingsbaan betaald door het Sociaal
complémentaire en cas de crédit-temps fin de Fonds van de Betonindustrie.
carrière payée par le Fonds Social de l'Industrie du
Béton.
Les ouvriers qui, en application de l'article 8, § 1er de De arbeiders die, in toepassing van artikel 8, § 1 van
la convention collective de travail n° 103 du 27 juin de collectieve arbeidsovereenkomst nr. 103 van 27
2012, bénéficient d'une diminution de l/Seme ou juni 2012, genieten van een 1/se of 1/2e landingsbaan
1/2eme dans le cadre des emplois de fin de carrière met onderbrekingsuitkering (RVA) vanaf 60 jaar of
avec une allocation d'interruption (ONEM) à partir de later, hebben recht op een aanvullende vergoeding
60 ans ou au-delà, ont droit à une indemnité bij tijdskrediet landingsbaan betaald door het Sociaal
complémentaire en cas de crédit-temps fin de Fonds van de Betonindustrie.
carrière payée par le Fonds Social de l'Industrie du
Béton.
```

### pc10602-cao-2023-09-22-time-credit-supplement p-fb5c59fa05cf90029f17bd84 (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 3 - Montant et durée Artikel 3 - Bedrag en duur
L'indemnité complémentaire en cas de crédit-temps De aanvullende vergoeding bij tijdskrediet
fin de carrière s'élève à € 60,00 brut par mois en cas landingsbaan bedraagt € 60,00 bruto per maand in
d'une diminution de 1/5eme. het geval van een l/Se landingsbaan.
L'indemnité complémentaire en cas de crédit-temps De aanvullende vergoeding bij tijdskrediet
fin de carrière s'élève à € 80,00 brut par mois en cas landingsbaan bedraagt € 80,00 bruto per maand in
d'une diminution de 1/2eme. het geval van een 1/2e landingsbaan.
Si l'ouvrier reçoit pour le mois en question une prime Indien de arbeider voor de desbetreffende maand
de continuation du Fonds Social de l'Industrie du een blijfpremie ontvangt van het Sociaal Fonds van
Béton, le montant de l'indemnité complémentaire en de Betonindustrie, dan wordt het bedrag van de
cas de crédit-temps fin de carrière sera déduit du aanvullende vergoeding bij tijdskrediet landingsbaan
montant de cette prime de continuation. in mindering gebracht van het bedrag van deze
blijfpremie.
Cette indemnité complémentaire est accordée par Deze aanvullende vergoeding wordt toegekend per
mois calendrier complet à partir du mois de juillet volledige kalendermaand vanaf juli 2023 tot en met
2023 jusqu'au mois de juin 2025 à condition que juni 2025 voor zover de betrokken arbeider voor deze
l'ouvrier concerné remplisse les conditions pour ces kalendermaanden aan de voorwaarden voldoet.
mois calendrier.
```

### pc10602-cao-2023-09-22-time-credit-supplement p-1037dc27286a88177d66de28 (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 4 - Demande Artikel 4 - Aanvraag
L'ouvrier doit formuler sa demande concernant De arbeider dient zijn aanvraag voor een aanvullende
l'indemnité complémentaire en cas de crédit-temps vergoeding bij tijdskrediet landingsbaan schriftelijk in
emploi de fin de carrière par écrit auprès du Fonds te dienen bij het Sociaal Fonds van de Betonindustrie.
Social de l'Industrie du Béton.
Cette demande écrite est effectuée au moyen du Deze schriftelijke aanvraag gebeurt via het
formulaire prescrit en annexe, disponible sur le site voorgeschreven formulier in bijlage, beschikbaar op
internet du Fonds Social (www.fondsbeton.be). de website van het Sociaal Fonds
(www.fondsbeton.be).
L'ouvrier joint à la demande les documents De arbeider voegt bij zijn aanvraag de nodige
nécessaires, comme décrit dans le formulaire de documenten, zoals omschreven in het
demande. aanvraagformulier.
La demande doit être introduite avant le 31 De aanvraag moet worden ingediend voor 31
décembre 2025 (date limite). december 2025 (uiterste datum).
Le Fonds Social analyse si la demande satisfait aux Het Sociaal Fonds onderzoekt of de aanvraag voldoet
conditions. aan de voorwaarden.
```

### pc10602-cao-2023-09-22-time-credit-supplement p-0e9b2d9e223a832953dfda7e (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 5 - Paiement Artikel 5 - Betaling
Le Fonds Social de l'Industrie du Béton paye par mois Het Sociaal Fonds van de Betonindustrie betaalt de
l'indemnité complémentaire en cas de crédit-temps aanvullende vergoeding bij tijdskrediet landingsbaan
emploi de fin de carrière par virement sur le compte per maand op de bankrekening van de
de l'ayant-droit, au cours du mois qui suit le mois rechthebbende, in de loop van de maand volgend op
pour lequel il a droit à l'allocation d'interruption de maand waarop hij recht heeft op de
(ONEM). onderbrekingsuitkering (RVA).
```

### pc10602-cao-2023-09-22-time-credit-supplement p-d9f64e0ad79c8b8b213f6284 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 7 - Evaluation Artikel 7 - Evaluatie
Le conseil d'administration du Fonds Social de De raad van beheer van het Sociaal Fonds van de
l'Industrie du Béton évalue le fonctionnement et les Betonindustrie evalueert de werking en de
modalités pratiques de la présente convention praktische modaliteiten van deze collectieve
collective de travail. arbeidsovereenkomst.
```

### pc10602-cao-2023-09-22-time-credit-supplement p-6f634e2ec051e97bdc394348 (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Article 8 - Durée de validité Artikel 8 - Geldigheidsduur
La présente convention collective de travail entre en Deze collectieve arbeidsovereenkomst treedt in
vigueur le 1er juillet 2023 et cesse d'être en vigueur werking op ljuli 2023 en treedt buiten werking op 30
le 30 juin 2025, sauf les articles 1 et 4 qui cessent juni 2025, behoudens artikelen 1 en 4 die buiten
d'être en vigueur le 31 décembre 2025. werking treden op 31 december 2025.
Elle peut être dénoncée par chacune des parties Zij kan door elk van partijen opgezegd worden mits
moyennant un délai de préavis de trois mois, signifié een opzeggingstermijn van drie maanden wordt
par lettre recommandée adressée au président de la betekend, per aangetekende brief gericht aan de
Sous-commission paritaire de l'industrie du béton. voorzitter van het Paritair Subcomité voor de
betonindustrie.
Fait à Bruxelles, le 22/09/2023 Gedaan te Brussel, op 22/09/2023
,,/], SOCIAAL FONDS V.D. BETONINDUSTRIE
I<B/A.R. 15.3.1982
• FONDS
- BS/M.B.
SOCIAL DE L'INDUSTRIE
20.5.1982
OU BETON
Aanvraagformulier:
Aanvullende vergoeding tijdskrediet landingsbaan
```

### pc10602-cao-2023-09-22-time-credit-supplement p-de1bee2320a77ce0a600c781 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
A. DOOR DE ARBEID(ST)ER IN TE VULLEN (in drukletters)
Naam: Voornaam: .
Straat: Nr. : Bus: .
Postcode: Gemeente: .
Telefoon: E-mail: .
Geboortedatum: .1. ./ Rijksregisternummer : .
Bankrekeningnummer: IBAN : BIC: .
Verklaart hierbij dat hij/zij in 1/5* of 1/2* tijdskrediet landingsbaan is (*schrappen wat niet past)
vanaf .1. ./............. tot en met ./ ../. .
en aanvaardt dat, voor de maanden waarvoor hij/zij een blijfpremie ontvangt, het bedrag van de aanvullende vergoeding
in mindering wordt gebracht van het bedrag van deze blijfpremie.
Ik voeg bij deze aanvraag de beslissing van de RVA (C62) waardoor ik bewijs dat ik geniet van een RVA
onderbrekingsuitkering. Telkens ik een beslissing van de RVA ontvang (C62) stuur ik het onmiddellijk door naar het
Sociaal Fonds om mijn rechten te behouden. Ik verbind me ertoe onmiddellijk het Sociaal Fonds te verwittigen bij
wijzigingen aan het tijdskrediet landingsbaan (wijziging percentage, stopzetting, .... ) en aanvaard dat eventueel teveel
betaalde vergoedingen worden teruggevorderd .
... .. . ./ ./20 . Handtekening
Voorafgegaan door de vermelding
"echt en waarachtig verklaard"
B. DOOR DE WERKGEVER IN TE VULLEN (in drukletters)
```

### cao-deposit-notice-2023-12-15 p-df4c734ca63acd00e608a170 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
- geldigheidsduur : van 01/01/2023 tot 30/06/2025
- registratienummer : 183472/CO/1280000.
PARITAIR COMITE VOOR HET HUIDEN- EN LEDERBEDRIJF EN VERVANGINGSPRODUCTEN
Collectieve arbeidsovereenkomst gesloten op 18/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep 35 jaar
- uitvoering van overeenkomst nummer 059603 van 02/10/2001
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183473/CO/1280000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Syndicale telling, syndicale premie en syndicaal vormingsfonds
- uitvoering van overeenkomst nummer 110237 van 28/06/2012
- geldigheidsduur : m.i.v. 28/09/2023, voor onbepaalde duur
- registratienummer : 183474/CO/3260000.
PARITAIR COMITE VOOR HET GAS- EN ELEKTRICITEITSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 20/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183475/CO/3260000.
```

### cao-deposit-notice-2023-12-15 p-2b9f5b42008d2435eb0ce256 (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 22/09/2023, neergelegd op 17/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 183476/CO/1060200.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - zwaar beroep
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183477/CO/2200000.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE VOEDINGSNIJVERHEID
Collectieve arbeidsovereenkomst gesloten op 02/10/2023, neergelegd op 16/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Sociale programmatie 2023/2024
- geldigheidsduur : m.i.v. 01/10/2023, voor onbepaalde duur
- registratienummer : 183478/CO/2200000.
PARITAIR SUBCOMITE VOOR HET BEDRIJF VAN DE ZANDSTEEN- EN KWARTSIETGROEVEN OP HET GEHELE GRONDGEBIED VAN HET RIJK, UITGEZONDERD DE KWARTSIETGROEVEN VAN DE PROVINCIE WAALS-BRABANT
Collectieve arbeidsovereenkomst gesloten op 19/09/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Protocolakkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

### pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18 p-e242b9c5f3a34d9301d285b5 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
artikel 28;
Gelet op het verzoek van het Paritair Subcomité voor de betonin- Vu la demande de la Sous-commission paritaire de l’industrie du
dustrie; béton;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18 p-81c8e4b8700fe60a6a8744cf (cited by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 september 2023, du 22 septembre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Subcomité voor de betonindustrie, betreffende Sous-commission paritaire de l’industrie du béton, relative à l’indem-
de aanvullende vergoeding bij tijdskrediet landingsbaan. nité complémentaire en cas de crédit-temps emploi de fin de carrière.
28864 BELGISCH STAATSBLAD — 01.03.2024 — MONITEUR BELGE
```

### pc10602-cao-2023-09-22-time-credit-supplement-binding-royal-decree-2024-02-18 p-7e0b839fc9bdfd8fbaa272c4 (context by lk-a30cfe96-08d6-4b57-97de-5f3bfb5c0c02)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 18 februari 2024. Donné à Bruxelles, le 18 février 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Subcomité voor de betonindustrie Sous-commission paritaire de l’industrie du béton
Collectieve arbeidsovereenkomst van 22 september 2023 Convention collective de travail du 22 septembre 2023
Aanvullende vergoeding bij tijdskrediet landingsbaan (Overeenkomst Indemnité complémentaire en cas de crédit-temps emploi de fin de
geregistreerd op 31 oktober 2023 onder het num- carrière (Convention enregistrée le 31 octobre 2023 sous le
mer 183476/CO/106.02) numéro 183476/CO/106.02)
```

### royal-decree-2007-12-27-gazette p-b6c670d025bef6268a6f6ee6 (context by lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb)

```text
5° le fait qu’il est devenu employeur; 5° het feit dat hij werkgever is geworden;
6° le renouvellement de l’agrément d’une entreprise déconomie 6° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 6°, van
sociale, visée à l’article 5, § 1er, 6°; een sociale economiebedrijf;
7° le retrait de l’agrément d’une entreprise d’économie sociale, visée 7° de intrekking van de erkenning bedoeld in artikel 5, § 1, 6°, van
à l’article 5, § 1er, 6°; een sociale economiebedrijf;
8° le renouvellement de l’agrément d’une entreprise d’interim de 8° de hernieuwing van de erkenning bedoeld in artikel 5, § 1, 8°, van
construction, visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
9° le retrait de l’agrément d’une entreprise d’interim de construction, 9° de intrekking van de erkenning bedoeld in artikel 5, § 1, 8°, van
visée à l’article 5, § 1er, 8°; een uitzendkantoor in de bouwsector;
10° la transformation d’une entreprise d’insertion enregistrée en 10° de omvorming van een geregistreerd inschakelingsbedrijf tot een
société à finalité sociale. vennootschap met een sociaal oogmerk.
La prise de connaissance par la commission d’enregistrement De kennisneming door de bevoegde registratiecommissie van de in
compétente des informations visées à l’alinéa 1er, 4° et 10°, via la het eerste lid, 4° en 10°, vermelde inlichtingen via de Kruispuntbank
Banque-carrefour des Entreprises, via d’autres bases de données de van Ondernemingen, via enige andere voor de registratiecommissies
services publics accessibles pour les commissions d’enregistrement ou toegankelijke gegevensbank van openbare diensten of ten gevolge van
suite à la communication de l’entrepreneur, est considérée comme une de kennisgeving door de aannemer geldt als een nieuwe aanvraag tot
nouvelle demande d’enregistrement conformément à l’article 3. registratie overeenkomstig artikel 3. In afwachting van een nieuwe
En attendant une nouvelle décision de la commission, l’enregistrement beslissing van de commissie blijft de oorspronkelijke registratie van
initial reste en vigueur. kracht.
```

### royal-decree-2007-12-27-gazette p-dcae1563bd84283be0609ac2 (cited by lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
§ 2. Lorsqu’un entrepreneur enregistré cesse ses activités et que ces § 2. Wanneer een geregistreerde aannemer zijn werkzaamheden
activités sont continuées par le conjoint ou par un ou plusieurs héritiers stopzet en die werkzaamheden worden voortgezet door de echtgenoot
ou successibles en ligne directe de cet entrepreneur, celui qui continue of door één of meer erfgenamen of erfgerechtigden in de rechte lijn van
les activités doit en informer dans les quinze jours la commission die aannemer, moet degene die de werkzaamheden voortzet daarvan
d’enregistrement compétente. Cette information est considérée comme binnen vijftien dagen kennis geven aan de bevoegde registratie-
une demande d’enregistrement conformément à l’article 3. En atten- commissie. Die kennisgeving geldt als een aanvraag tot registratie
dant la décision de la commission, l’enregistrement initial est censé overeenkomstig artikel 3. In afwachting van een beslissing van de
valoir dans le chef de la personne qui continue les activités. commissie wordt de oorspronkelijke registratie geacht geldig te blijven
ten name van degene die de werkzaamheden voortzet.
```

### royal-decree-2007-12-27-gazette p-f551df350a6a89b7f3ed3d9a (cited by lk-a5852833-3e19-4d0c-a0b1-ef41055c94cb, lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
§ 3. Lorsqu’un entrepreneur enregistré transforme son entreprise § 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt
individuelle en une société dans laquelle il est l’unique associé, tot een vennootschap waarin hij de enige vennoot is, moet die
cette société doit en informer la commission d’enregistrement compé- vennootschap binnen vijftien dagen nadat de oprichtingsakte van de
tente dans les quinze jours de l’acte de constitution de la société. vennootschap is verleden, de bevoegde registratiecommissie inlichten.
Cette information est considérée comme une demande d’enregistre- Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-
ment conformément à l’article 3. En attendant la décision de la eenkomstig artikel 3. In afwachting van een beslissing van de
commission, l’enregistrement initial est censé valoir dans le chef de la commissie wordt de oorspronkelijke registratie geacht geldig te blijven
société. ten name van de vennootschap.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66281
Section 4. — Radiation de l’enregistrement Afdeling 4. — Schrapping van de registratie
```

### vat-royal-decree-3 p-de2d5b6548d8408aeefc9434 (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Artikel 21ter
(De tekst van KB nr. 3, artikel 21ter, werd ingevoegd met ingang van 27.05.2019 (Art. 6, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443). Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4) (*))
[historiek]
```

### vat-royal-decree-3 p-bfc8a05ec8e3e1c104e6bf5f (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 1. Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:
1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;
2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;
3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken.
Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt.
Deze regularisatie gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
```

### vat-royal-decree-3 p-efd438a3e1d9b1405cd8b5fd (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid.
Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
```

### vat-royal-decree-3 p-45f75a697a916dd686ccc6e6 (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 3. De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften. Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019.
In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben.
```

### vat-royal-decree-3 p-c47642cb974816a28d4d756e (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019.
```

### vat-royal-decree-3 p-fb248562aa689b69141f5ab2 (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.
(*) Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4)
[Top]
```

### vat-revisions-royal-decree-2019-05-12 p-5fc6eb2cbb9bfd0a5d253eba (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Art. 5. In artikel 21bis, § 1, tweede lid, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 9 januari 2012, worden de woorden "artikel 9, § 1" vervangen door de woorden "artikel 9".
```

### vat-revisions-royal-decree-2019-05-12 p-79854114c0816eb2d081423b (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Art. 6. In afdeling VI van hetzelfde besluit wordt een artikel 21ter ingevoegd, luidende:
"Art. 21ter. § 1. Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:
1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;
2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;
3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken.
Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt.
Deze regularisatie gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid.
Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
§ 3. De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften. Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019.
In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben.
§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019.
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.".
```

### vat-revisions-royal-decree-2019-05-12 p-e9929b409a6ae0e0583979d4 (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Art. 7. In afdeling VI van hetzelfde besluit wordt een artikel 21quater ingevoegd, luidende:
"Art. 21quater. Wanneer een belastingplichtige die een gebouw of een gedeelte van een gebouw verhuurt met toepassing van artikel 44, § 3, 2°, d), van het Wetboek, dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:
1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;
2° worden eventuele herzieningen met betrekking tot de oorspronkelijk in aftrek gebrachte belasting met betrekking tot dat goed die voortvloeien uit gebruikswijzigingen na de overdracht van het goed of na de overdracht of wederoverdracht van een zakelijk recht op dat goed, uitsluitend verricht in hoofde van de overnemer van dat goed.".
```

### vat-revisions-royal-decree-2019-05-12 p-a5b2eea4771183055b2031ea (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Art. 9. Artikel 9, § 1, van het voormeld koninklijk besluit nr. 3, zoals gewijzigd bij artikel 1 van dit besluit, is van toepassing op de bedrijfsmiddelen waarvoor het recht op aftrek van de btw geheven van die bedrijfsmiddelen ten vroegste op 1 januari 2019 voor de eerste keer is ontstaan.
De bedrijfsmiddelen waarvan het recht op aftrek van de btw geheven van die bedrijfsmiddelen is ontstaan vóór 1 januari 2019, blijven onderworpen aan artikel 9, § 1, van het voormeld koninklijk besluit nr. 3 in de versie van kracht vóór de inwerkingtreding van dit besluit.
```

### vat-revisions-royal-decree-2019-05-12 p-52d8c04a67113936adb40c8c (cited by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Art. 10. Dit besluit treedt in werking op de datum van de bekendmaking in het Belgisch Staatsblad.
```

### vat-revisions-royal-decree-2019-05-12 p-e3ed351bfb75f0106dbc99cf (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
Art. 11. De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad:
Wet van 3 juli 1969, Belgisch Staatsblad van 17 juli 1969;
Wet van 14 oktober 2018, Belgisch Staatsblad van 25 oktober 2018;
- Koninklijk besluit nr. 3 van 10 december 1969, Belgisch Staatsblad van 12 december 1969;
- Koninklijk besluit nr. 14 van 3 juni 1970, Belgisch Staatsblad van 5 juni 1970;
- Koninklijk besluit van 31 maart 1978, Belgisch Staatsblad van 11 april 1978;
- Koninklijk besluit van 25 februari 1996, Belgisch Staatsblad van 5 maart 1996;
- Koninklijk besluit van 19 december 2010, Belgisch Staatsblad van 24 december 2010;
- Koninklijk besluit van 9 januari 2012, Belgisch Staatsblad van 23 januari 2012;
- Koninklijk besluit van 30 april 2013, Belgisch Staatsblad van 8 mei 2013;
- Gecoördineerde wetten op de Raad van State, koninklijk besluit van 12 januari 1973, Belgisch Staatsblad van 21 maart 1973.
```

### vat-royal-decree-3 p-392b49c77b42e956c50feb21 (context by lk-a625e791-c6c6-407b-9579-a9d77fd49399)

```text
§ 4. Door of vanwege de Minister van Financiën worden de toepassingsmodaliteiten van de herziening en de wijze bepaald waarop deze wordt verricht.
[Top]
```

### royal-decree-2007-12-27-gazette p-43d28745763067fdeb617e2b (context by lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d)

```text
Art. 7. La commission d’enregistrement visée à la section 5 ci-après Art. 7. De in afdeling 5 hierna bedoelde registratiecommissie kan in
peut décider la radiation de l’enregistrement dans les cas suivants : de navolgende gevallen beslissen dat de registratie wordt geschrapt :
1° lorsqu’il se produit un fait, autre que ceux visés à l’article 8, 1° wanneer zich een ander feit dan de in artikel 8 bedoelde feiten,
qui aurait constitué un empêchement à l’octroi de l’enregistrement en voordoet dat een beletsel zou zijn geweest voor het verlenen van de
application de l’article 2 s’il s’était produit auparavant; registratie bij toepassing van artikel 2, mocht het zich tevoren hebben
voorgedaan;
2° lorsque l’intéressé néglige de fournir aux organismes compétents, 2° wanneer de betrokkene nalaat gegevens nodig voor de berekening
dans les délais prescrits et conformément aux prescriptions du pays van de bijdragen voor sociale zekerheid, binnen de voorgeschreven
concerné, les données nécessaires au calcul des cotisations à la sécurité termijnen aan de bevoegde instellingen te bezorgen volgens de
sociale; voorschriften van het betrokken land;
3° lorsque l’intéressé accuse un retard de plus de trois mois dans le 3° wanneer de betrokkene meer dan drie maanden ten achteren is
dépôt de ses déclarations en matière de précompte professionnel ou de met het indienen van zijn aangiften inzake bedrijfsvoorheffing of
taxe sur la valeur ajoutée; belasting over de toegevoegde waarde;
4° lorsqu’un ensemble de circonstances fait apparaître que l’on peut 4° wanneer uit een geheel van omstandigheden blijkt dat er een
sérieusement craindre que l’intéressé ne remplira pas ses obligations ernstig gevaar bestaat dat de betrokkene zijn fiscale of sociale
fiscales ou sociales; verplichtingen niet zal nakomen;
5° lorsque l’intéressé s’est abstenu de donner suite à l’invitation qui 5° wanneer de betrokkene heeft nagelaten gevolg te geven aan de
lui a été adressée en vertu de l’article 10, § 2; verzoeken die krachtens artikel 10, § 2, aan hem worden gericht;
6° lorsque les prescriptions de l’article 6 du présent arrête ne sont pas 6° wanneer het bepaalde in artikel 6 van dit besluit niet wordt
observées; nageleefd;
```

