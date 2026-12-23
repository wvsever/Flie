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
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.4,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff

- inputSha256: `c3f12feb44fdb19b69b2775c4df4f11dafdd182159acb392908968aa00b25012`
- dependencyDigests: `{"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9": "7d3131486ea0dba7c85ee0c6985622028239ca454ae965139e313d60fddf2597", "lk-886536e8-1d87-4ceb-ba59-5147768b4eb7": "8b8ec71b9cc306d1b83027661b4fb02dab52caf179ce61ee6a5062fd1714e876", "lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d": "b15a1c85df89fec4fee6234ab59f8c19c8ecec9dddee8554b910b54f779fa734"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-3774fafcbc0b9839e628f5ac (context), brussels-pesticides-ordinance-2013-06-20/p-2e55146f8688f0cda92cdeec (cited), brussels-pesticides-ordinance-2013-06-20/p-424575264146dd2b902e9266 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff","kind":"prohibition","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 22, b): whoever does not respect the training conditions prescribed in arts. 13 to 16 of the ordinance and its implementing decrees is punished with the penalty of art. 31, § 1 of the Brussels environmental enforcement code, without prejudice to the federal powers to control phytolicences","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;"},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid"},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"Whoever does not respect the training conditions prescribed in arts. 13 to 16 and the implementing decrees.","evidenceIds":["e1"]},"action":{"text":"Is punished with the penalty of art. 31, § 1 of the Brussels Code of inspection, prevention, establishment and punishment of environmental offences and environmental liability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without prejudice to the federal powers to control phytolicences.","evidenceIds":["e1"]}],"timing":[{"text":"According to Justel's note on art. 22, the reference to art. 31, § 1 of that code comes from art. 132 of the ordinance of 8 May 2014 and is in force since 1 January 2015; the note also refers to art. 159 of that ordinance, which was not read.","evidenceIds":["e3"]},{"text":"Arts. 13 to 16, whose training conditions are punished, entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e4","e5"]}],"limitations":["Art. 31, § 1 of the code is not archived and was not read; the penalty's level and any amendment of it are UNKNOWN.","Arts. 132 and 159 of the Brussels ordinance of 8 May 2014 (ORD 2014-05-08/54) are not archived and were not read. The date 1 January 2015 rests on the publisher's note only; any commencement or transitional condition in art. 159 is UNKNOWN.","Art. 24, § 1, 3° of the same ordinance added an offence in the same words to art. 33 of the ordinance of 25 March 1999 on environmental offences (new 23°; read in passage p-6a6d9eca9c5cf9649730bca8). Whether that provision still exists, and how it relates to art. 22, is UNKNOWN.","The text punishes breach of 'de voorwaarden ... inzake de opleiding' (training conditions) prescribed in arts. 13 to 16. Whether this also covers lacking the knowledge of art. 13, § 1, first paragraph itself (lk-c17e11fe-48b9-4d5b-b170-4d412109012e), or breach of the examination and proof rules of arts. 13, § 1, second and third paragraphs, and 14, § 1 (lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609), is not stated and stays UNKNOWN. The training rules are in lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d and lk-886536e8-1d87-4ceb-ba59-5147768b4eb7.","Art. 22, a) and c) (use, handling and storage rules) are outside this record.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7).","LR5 improvement 2026-12-23, second pass (findings of claude-20261223-r217a): attributed the date to Justel and named the unread art. 159, mentioned the parallel offence of art. 24, § 1, 3°, and linked art. 15. This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: the offence of art. 22, b)."},{"type":"DEPENDS_ON","target":"lk-886536e8-1d87-4ceb-ba59-5147768b4eb7","evidenceIds":["e1"],"note":"Art. 13, § 1, fourth paragraph and art. 16 are among the training conditions punished."},{"type":"DEPENDS_ON","target":"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9","evidenceIds":["e1"],"note":"Art. 14, § 2 is among the training conditions punished."},{"type":"DEPENDS_ON","target":"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d","evidenceIds":["e1"],"note":"Training conditions of art. 15."}]}
```

## lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609

- inputSha256: `a8ab38bf1fecd221ab5c2206502507910ad7eecc9695d0693bba056363b1683f`
- dependencyDigests: `{"lk-c17e11fe-48b9-4d5b-b170-4d412109012e": "e1039bff6f44d1871d62116a57de049103479c8eee8033dbc9b241f6c5f05b54"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-34a0f060d14d5696b9b7cb32 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-3b29656c30d8fcd8d5f76907 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-8500c178114b0084da7cbfeb (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, arts. 13, § 1, second and third paragraphs, and 14, § 1 (in force 19 May 2017): except for the P2s licence (specific professional use), thorough knowledge is shown by passing the basic examination in the six years before the phytolicence application; holders of the diplomas of art. 31 of the royal decree of 19 March 2013 that are less than six years old are also deemed to have it; there is a separate basic examination for each of the P3, P2, NP and P1 licences","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik)."},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie."},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :"},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"A person subject to the knowledge requirement of art. 13, § 1, first paragraph who applies for a P3, P2, NP or P1 phytolicence.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Shows the thorough knowledge of the annex II subjects by passing the basic examination of art. 14 for the licence type concerned, or is deemed to have it as holder of a diploma referred to in art. 31 of the royal decree of 19 March 2013.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Examination: passed in the six years before the phytolicence application is filed.","evidenceIds":["e1"]},{"text":"Diploma: dates from less than six years ago.","evidenceIds":["e2"]},{"text":"Passing the basic examination for the type concerned gives access to the P3 (distribution/advice), P2 (professional use), NP (distribution/advice of products for non-professional use) or P1 (assistant professional use) licence; one examination is organised per type.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The P2s licence (specific professional use) is excepted from proof by the basic examination, not from the knowledge requirement; the federal decree provides an examination before a jury for that licence.","evidenceIds":["e1","e5","e6"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Six years: maximum age of the passed examination at the application, and age the diploma must be below.","evidenceIds":["e1","e2"]}],"limitations":["P2s route: the ordinance names none. The federal royal decree of 19 March 2013, art. 32 (wording in force 15 April 2019), requires for that licence an examination before a jury and an existing P2 or P3 licence, among other conditions; stated in lk-b3abddd1-7d2e-4d94-9039-8a706817e531.","The ordinance does not state the date from which the age of the diploma is counted; UNKNOWN. Federal art. 31 also accepts an older examination or diploma with proof of art. 38 training activities; the Brussels text read here has no such rule, and how the two relate is not resolved here.","Passing gives access to the licence, not the licence itself: grant is federal (lk-b3abddd1-7d2e-4d94-9039-8a706817e531). Organisation of the examination and the 70 % pass mark: lk-12a93317-035f-45da-97e2-b21706992adc.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: how the knowledge is shown (arts. 13, § 1, second and third paragraphs, and 14, § 1)."},{"type":"DEPENDS_ON","target":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","evidenceIds":["e5"],"note":"The proof rule shows the knowledge required by art. 13, § 1, first paragraph."}]}
```

## lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f

- inputSha256: `6baf72ac6bcb6f29e21e1060fe6a8c13e45d70299692e1daf77765beaa15b838`
- dependencyDigests: `{"lk-4f776419-81c0-4918-bfe4-8fea15da2a5e": "2c9ef09ae44e75348878aa8c37c007b50f15dc8d12e0f046ada3f0bd984d5631"}`
- passages: flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (cited), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (cited), flemish-energy-decree-2010/p-85daf17d88995287cf939e5b (context), flemish-energy-decree-2010/p-51d683d8f4c314a7dd6c2361 (context), flemish-energy-decree-2010/p-8c2cdcb4d7ca3ae3c2a7a52d (cited), flemish-energy-decree-2010/p-59417556b25cdc167823278c (cited), flemish-energy-decree-2010/p-bc0da296426a1749fd7bc91a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f","kind":"deadline","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 8.5.1, § 7 (version from 8 January 2026): an installer's certificate of competence is valid for seven years and is extended by seven years after refresher training and an exam","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-81420ea41c11bbcbad85f728","versionId":"1536406","versionStart":"2026-01-08","quote":"§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-51982e1c55cac822aa1c2207","versionId":"1536406","versionStart":"2026-01-08","quote":"§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"§ 7. Het certificaat van bekwaamheid is zeven jaar geldig. Het certificaat van bekwaamheid wordt met zeven jaar verlengd wanneer de aanvrager ten vroegste vierentwintig maanden voor het verstrijken van de geldigheid van het certificaat:"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"1° bijscholing voor die categorie heeft gevolgd bij een door het VEKA erkende opleidingsinstelling die erkend is voor de opleiding die aanleiding geeft tot het certificaat van bekwaamheid voor die categorie. Deze bijscholing wordt afgerond voorafgaand aan het verstrijken van de geldigheidsduur van het certificaat. De minister kan nadere regels bepalen betreffende de inhoud van die bijscholing;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"2° beschikt over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor een examen over de materie behandeld in de bijscholing vermeld in 1°, dat afgeleverd werd door een door het VEKA erkende exameninstelling die erkend is voor het examen dat aanleiding geeft tot het certificaat van bekwaamheid voor die categorie."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"Wanneer de aanvrager aan de voorwaarden vermeld in het eerste lid voldoet, neemt de instantie, vermeld in paragraaf 2, binnen een termijn van dertig dagen na ontvangst van de aanvraag de beslissing tot verlenging. De verlenging gaat in de kalenderdag volgend op de laatste dag van de geldigheidsduur van het certificaat waarvoor verlenging werd aangevraagd, tenzij het certificaat al verstreken is op het ogenblik dat de verlenging wordt toegekend. In dat laatste geval gaat de verlenging in vanaf de datum van de toekenning ervan."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"De kandidaat legt het examen, vermeld in 2° van het eerste lid, af na het volgen van de bijscholing, vermeld in 1° van het eerste lid. Op het moment van het examen beschikt de kandidaat nog over een geldig certificaat van bekwaamheid voor de desbetreffende categorie, als vermeld in paragraaf1."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"Een kandidaat die niet voor het examen, vermeld in 2° van het eerste lid, slaagt, kan zich voor die categorie eenmaal opnieuw inschrijven voor een nieuw examen, op voorwaarde dat hij nog steeds beschikt over een geldig certificaat van bekwaamheid. Als de kandidaat niet slaagt voor dit examen volgt de kandidaat eerst opnieuw de bijscholing, vermeld in 1° van het eerste lid, voor hij het examen opnieuw aflegt."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-59417556b25cdc167823278c","versionId":"1536406","versionStart":"2026-01-08","quote":"In afwijking van het eerste lid, wordt het certificaat van bekwaamheid voor de categorie vermeld in paragraaf 1, eerste lid 5°, van rechtswege verlengd tot en met 31 december 2025 als het certificaat van bekwaamheid is vervallen is vóór 31 december 2025."}],"actor":{"text":"A natural person who holds a certificate of competence for a category of art. 8.5.1, § 1 and applies for its extension. The certificate is granted to a natural person only, not to the contracting company, and the scheme is voluntary.","evidenceIds":["e1","e2","e4"]},"action":{"text":"To have the certificate extended by a further seven years, meets both conditions of § 7, first paragraph: completed refresher training and a certificate of passing the exam on it.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Refresher training for that category, at a training institution recognised by VEKA for the training that leads to the certificate in that category, completed before the certificate expires.","evidenceIds":["e5"]},{"text":"An attestation of passing an exam on the refresher material for that category, issued by an exam institution recognised by VEKA for the exam that leads to that certificate.","evidenceIds":["e6"]},{"text":"The exam is taken after the refresher training, and at the time of the exam the candidate still holds a valid certificate for that category.","evidenceIds":["e8"]},{"text":"A candidate who fails may register once more for a new exam, provided the certificate is still valid; after a second failure the refresher training must be followed again first.","evidenceIds":["e9"]}],"exceptions":[{"text":"Certificates for category 5° (biomass boilers) that lapsed before 31 December 2025 were extended by operation of law up to and including 31 December 2025. This is a past extension, not a current one.","evidenceIds":["e10"]}],"timing":[{"text":"The certificate is valid for seven years. The conditions for extension are met at the earliest twenty-four months before it expires.","evidenceIds":["e4"]},{"text":"The authorised body decides on the extension within thirty days after receiving the application.","evidenceIds":["e7","e3"]},{"text":"The extension starts on the calendar day after the last day of validity. If the certificate has already expired when the extension is granted, it starts on the date of grant.","evidenceIds":["e7"]}],"quantities":[{"text":"Validity: seven years; extension: seven years; window: twenty-four months; decision: thirty days.","evidenceIds":["e4","e7"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","A lapsed certificate has its own route in § 7 (separate record). The minimum training content and pass mark are in the ministerial decree of 28 December 2018 (lk-4f776419-81c0-4918-bfe4-8fea15da2a5e).","This record does not state when a certificate is needed for a premium or another rule; the certificate itself is voluntary under § 1. Suspension or withdrawal is outside this record.","Not settled: whether the application itself must be filed before expiry. The text requires the training and the exam before expiry and provides a start date for an extension granted after expiry."],"relationships":[{"type":"DEPENDS_ON","target":"lk-4f776419-81c0-4918-bfe4-8fea15da2a5e","evidenceIds":["e5","e6"],"note":"The ministerial decree sets the content of the refresher training and the exam rules for this extension."}]}
```

## lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9

- inputSha256: `7d3131486ea0dba7c85ee0c6985622028239ca454ae965139e313d60fddf2597`
- dependencyDigests: `{"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d": "b15a1c85df89fec4fee6234ab59f8c19c8ecec9dddee8554b910b54f779fa734", "lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a": "c6bf5650f3de852282acb5e84c755f4702ef11742eccfd7c5809e274afb95a86"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (context), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-874708e72f4ec2427d98fd3a (context), brussels-phytolicence-training-decree-2017-03-31/p-c69e80e0b357dccf5427faa9 (cited), brussels-phytolicence-training-decree-2017-03-31/p-88df21327b582f3c6df7a416 (context), brussels-phytolicence-training-decree-2017-03-31/p-81bd01c709688749b61ccbf2 (context), brussels-phytolicence-training-decree-2017-03-31/p-8eb81eccb9cea10ef83fe3c7 (cited), brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 14, § 2, with art. 3, § 1, 2° of the decree of 31 March 2017 (in force 19 May 2017): a person who fails the basic examination for a phytolicence can take it again after regularly following the basic training of art. 15, holding a valid basic-training certificate for the same phytolicence type","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"zij die in het bezit zijn van een geldig attest van basisopleiding voor hetzelfde type fytolicentie."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-c69e80e0b357dccf5427faa9","quote":"zij die het voor de eerste maal afleggen zonder de bijhorende basisopleiding te hebben gevolgd; of"},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-8eb81eccb9cea10ef83fe3c7","quote":"Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de datum van afgifte en laat de houder toe om twee maal het basisexamen af te leggen."}],"actor":{"text":"A person who did not pass the basic examination.","evidenceIds":["e1"]},"action":{"text":"Must have followed the basic training of art. 15, and hold a valid certificate of it, before taking the basic examination again.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The basic training was followed regularly ('op regelmatige wijze').","evidenceIds":["e1"]},{"text":"The candidate holds a valid basic-training certificate for the same phytolicence type; the only other admission route is a first attempt without the training.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"The certificate is valid for 3 years from its issue and allows two attempts at the basic examination.","evidenceIds":["e6"]}],"limitations":["The ordinance does not define 'regularly'. The attendance needed for the certificate is in art. 7 of the decree of 31 March 2017 (lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a).","Reading of art. 14, § 2 together with arts. 3, § 1 and 7 of the decree: the text does not ask for new training after every failure. Someone who already followed the training and failed once can use the second attempt while the certificate is valid. How attempts are counted beyond art. 7's 'twee maal' is not stated and stays UNKNOWN.","The text permits a new attempt under a condition; it obliges nobody to retake the examination. The record keeps the kind 'obligation' because the schema has no kind for a permission.","The federal rule for a failed candidate (royal decree of 19 March 2013, art. 31) is in lk-b3abddd1-7d2e-4d94-9039-8a706817e531.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7).","LR5 improvement 2026-12-23, second pass (findings of claude-20261223-r217a): added the valid certificate for the same phytolicence type (decree, art. 3, § 1, 2°), its validity and attempts, and the note that a new attempt is a permission. This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: retaking the examination (art. 14, § 2)."},{"type":"DEPENDS_ON","target":"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d","evidenceIds":["e1"],"note":"The training to follow is the basic training of art. 15."},{"type":"DEPENDS_ON","target":"lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a","evidenceIds":["e4","e6"],"note":"Issue, validity and attempts of the basic-training certificate (decree of 31 March 2017, art. 7)."}]}
```

## lk-886536e8-1d87-4ceb-ba59-5147768b4eb7

- inputSha256: `8b8ec71b9cc306d1b83027661b4fb02dab52caf179ce61ee6a5062fd1714e876`
- dependencyDigests: `{"lk-c17e11fe-48b9-4d5b-b170-4d412109012e": "e1039bff6f44d1871d62116a57de049103479c8eee8033dbc9b241f6c5f05b54"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), brussels-pesticides-ordinance-2013-06-20/p-74b40278815c609a3ff994c2 (cited), brussels-pesticides-ordinance-2013-06-20/p-acaa02186817accef6ca22f7 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context), brussels-phytolicence-training-decree-2017-03-31/p-8eb81eccb9cea10ef83fe3c7 (context), brussels-phytolicence-training-decree-2017-03-31/p-75afc7f5ea0733a8392447ae (cited), brussels-phytolicence-training-decree-2017-03-31/p-7b942d8ef2f499bf175b2c02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-886536e8-1d87-4ceb-ba59-5147768b4eb7","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, arts. 13, § 1, fourth paragraph, and 16 (in force 19 May 2017): renewal of a phytolicence is conditional, at least for persons who carry out their activity or are established in the Brussels-Capital Region, on following the continuing training, which means taking part in 6 training activities for P3, 4 for P2, 2 for NP and 3 for P1 on one or more annex II subjects","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest"},{"id":"e6","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-75afc7f5ea0733a8392447ae","quote":"ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest en voldoet aan de voorwaarden opgenomen in artikel 16 van de ordonnantie van 20 juni 2013;"}],"actor":{"text":"The holder of a phytolicence who wants it renewed and who, as a professional user, distributor or adviser, carries out the activity or is established in the Brussels-Capital Region (art. 13, § 1, first paragraph). The fourth paragraph, on renewal, does not itself name the holders it covers.","evidenceIds":["e1","e5"]},"action":{"text":"Follows the continuing training of art. 16 as a condition for renewal.","evidenceIds":["e1"]},"conditions":[{"text":"For the P3, P2, NP and P1 licences the continuing training means taking part in the set number of training activities, each on one or more annex II subjects.","evidenceIds":["e2"]},{"text":"The continuing training covers the annex II subjects, taking into account the tasks and responsibilities of the holder of the phytolicence concerned.","evidenceIds":["e6"]},{"text":"A continuing-training activity under the decree of 31 March 2017 is organised in the Brussels-Capital Region and meets art. 16 of the ordinance.","evidenceIds":["e7"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Training activities: P3 6, P2 4, NP 2, P1 3.","evidenceIds":["e2"]}],"limitations":["The link to the Region is read from the first paragraph of art. 13, § 1. Whether the fourth paragraph also reaches a holder without that link, whose federal licence is renewed under federal art. 38, is not stated and stays UNKNOWN.","Whether activities followed outside the Brussels-Capital Region count for a holder who works in Brussels is not stated in the texts read and stays UNKNOWN. The other conditions of art. 8, § 1 of the decree are not restated here.","Art. 16 gives no number for the P2s licence. Federal art. 38 does (two activities) and sets the same numbers for the other types; that rule, the six-year validity and the renewal deadline are in lk-656adefd-04f1-472c-b156-3cbf7e990400.","The ordinance text read here does not itself say within which period the activities must be followed. Duration and certificates of the activities: lk-95436492-a47d-419d-b285-34ff51bfdea3.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7).","LR5 improvement 2026-12-23, second pass (findings of claude-20261223-r217a): added the link to the Brussels-Capital Region, art. 16, second paragraph, and the place of the activities (decree, art. 8, § 1, 1°). This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: continuing training for renewal (arts. 13, § 1, fourth paragraph, and 16)."},{"type":"DEPENDS_ON","target":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","evidenceIds":["e5"],"note":"Persons covered by art. 13, § 1, first paragraph."}]}
```

## lk-c17e11fe-48b9-4d5b-b170-4d412109012e

- inputSha256: `e1039bff6f44d1871d62116a57de049103479c8eee8033dbc9b241f6c5f05b54`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-94f415f804cd415240b43158 (cited), brussels-pesticides-ordinance-2013-06-20/p-bf2dd94b6642619e7a4bf07d (cited), brussels-pesticides-ordinance-2013-06-20/p-0a1f19539edb0305a8de14f4 (cited), brussels-pesticides-ordinance-2013-06-20/p-25e3f72f67a680327647333f (context), brussels-pesticides-ordinance-2013-06-20/p-9df7df5c1615dade78606365 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 13, § 1, first paragraph (with arts. 2 and 3, 9° and 13°; in force 19 May 2017): professional users of plant protection products, distributors and advisers who carry out their activity or are established in the Brussels-Capital Region must have thorough knowledge of the annex II subjects, taking into account the responsibilities and tasks of the phytolicence concerned; managers of public spaces count as professional users","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;"},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"Professional users (anyone who uses the products in the course of a professional activity, including operators, technicians, employers, the self-employed and their respective subcontractors, in agriculture or any other sector), distributors and advisers who carry out their activity or are established in the Brussels-Capital Region. Managers of public spaces are deemed professional users: public services in charge of the upkeep and protection of plants in public spaces, and natural or legal persons providing such services on their behalf.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must have thorough knowledge of the subjects of annex II, taking into account the specific responsibilities and tasks of the phytolicence concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The ordinance applies to pesticides that are plant protection products in the sense of art. 3, 4°, a); biocides are outside it.","evidenceIds":["e5"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e6","e7"]}],"limitations":["The knowledge requirement does not except the P2s licence; only the examination route of the second paragraph does (lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609).","How the knowledge is shown: lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609. Which licence a professional user needs is federal (lk-1e8885a9-388a-47ef-940a-b6c3cc909f87).","The text does not define when a company established elsewhere that works on one Brussels site 'carries out its activity' in the Region; this stays UNKNOWN. The Government may add subjects to annex II (art. 13, § 2); no such addition was researched beyond the two decrees read.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: the knowledge requirement of art. 13, § 1, first paragraph."}]}
```

## lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80

- inputSha256: `cf5a22e47225908ac3bdcaabfda3361ef0689e57035248031d4aae78afd56b70`
- dependencyDigests: `{"lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f": "6baf72ac6bcb6f29e21e1060fe6a8c13e45d70299692e1daf77765beaa15b838"}`
- passages: flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (cited), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (context), flemish-energy-decree-2010/p-51d683d8f4c314a7dd6c2361 (context), flemish-energy-decree-2010/p-8c2cdcb4d7ca3ae3c2a7a52d (cited), flemish-energy-decree-2010/p-59417556b25cdc167823278c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 8.5.1, § 7, tenth to fifteenth paragraphs (version from 8 January 2026): new certificate of competence for an installer whose certificate lapsed no more than two years ago","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-51982e1c55cac822aa1c2207","versionId":"1536406","versionStart":"2026-01-08","quote":"§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"De natuurlijke persoon van wie het certificaat van bekwaamheid niet meer dan twee jaar vervallen is en die niet voldoet aan de voorwaarde, vermeld in het eerste lid, 1°, wordt opnieuw gecertificeerd als de aanvrager:"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"1° bijscholing voor die categorie heeft gevolgd bij een door het VEKA erkende opleidingsinstelling die erkend is voor de opleiding die aanleiding geeft tot het certificaat van bekwaamheid voor die categorie. De minister kan nadere regels bepalen voor de inhoud van die bijscholing;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"2° beschikt over een getuigschrift dat niet ouder is dan twaalf maanden en waaruit blijkt dat de aanvrager voor die categorie geslaagd is voor een examen over de materie die behandeld is in de bijscholing, vermeld in 1°, dat afgeleverd is door een door het VEKA erkende exameninstelling die erkend is voor het examen dat aanleiding geeft tot het certificaat van bekwaamheid voor die categorie."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"Als de aanvrager aan de voorwaarden, vermeld in het tiende lid voldoet, neemt de instantie, vermeld in paragraaf 2, binnen een termijn van dertig dagen na de ontvangst van de aanvraag de beslissing om van een nieuw certificaat van bekwaamheid uit te reiken. Het nieuwe certificaat is zeven jaar geldig."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"De kandidaat legt het examen, vermeld in het tiende lid, 2°, binnen het jaar af na het volgen van de bijscholing, vermeld in het tiende lid, 1°."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-8c2cdcb4d7ca3ae3c2a7a52d","versionId":"1536406","versionStart":"2026-01-08","quote":"Als de kandidaat niet slaagt voor het examen, vermeld in het tiende lid, 2°, volgt de kandidaat eerst opnieuw de bijscholing, vermeld in het tiende lid, 1°, voor de kandidaat het examen opnieuw aflegt."}],"actor":{"text":"A natural person whose certificate of competence lapsed no more than two years ago and who does not meet the condition of § 7, first paragraph, 1° (refresher training completed in time).","evidenceIds":["e1","e3"]},"action":{"text":"To be certified again, follows the refresher training for the category and passes the exam on it.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Refresher training for that category at a training institution recognised by VEKA for that training.","evidenceIds":["e4"]},{"text":"An attestation, not older than twelve months, of passing an exam on the refresher material, issued by an exam institution recognised by VEKA.","evidenceIds":["e5"]},{"text":"A candidate who fails the exam must first follow the refresher training again before retaking it.","evidenceIds":["e8"]}],"timing":[{"text":"The certificate lapsed no more than two years ago.","evidenceIds":["e3"]},{"text":"The exam is taken within one year after the refresher training.","evidenceIds":["e7"]},{"text":"The authorised body decides on the new certificate within thirty days after receiving the application. The new certificate is valid for seven years.","evidenceIds":["e6","e2"]}],"quantities":[{"text":"Lapse: at most two years; attestation: at most twelve months old; decision: thirty days; new validity: seven years.","evidenceIds":["e3","e5","e6"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","§ 7 states no route for a certificate that lapsed more than two years ago. Whether the full first certification of § 3 then applies is not said there and is not settled here.","The text does not say at which moment the two years are measured (training, exam or application).","Whether the ministerial rules on refresher content written for the extension also cover this route was not established."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f","evidenceIds":["e3","e4"],"note":"This route is for a person who did not meet the training condition for the ordinary extension in the first paragraph of § 7."}]}
```

## lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d

- inputSha256: `b15a1c85df89fec4fee6234ab59f8c19c8ecec9dddee8554b910b54f779fa734`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (cited), brussels-pesticides-ordinance-2013-06-20/p-74b40278815c609a3ff994c2 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d","kind":"threshold","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 15 (in force 19 May 2017): the basic training lasts at least 120 hours for the P3 phytolicence, 60 for P2, 16 for NP and 16 for P1, and covers the annex II subjects","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-29747dbceda005b4fced097f","quote":"De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-29747dbceda005b4fced097f","quote":"Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-29747dbceda005b4fced097f","quote":"De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie."},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"The basic training for a P3, P2, NP or P1 phytolicence, organised by the Brussels Government, which determines its content per type.","evidenceIds":["e1","e3"]},"action":{"text":"Lasts at least the number of hours set for the licence type and covers the annex II subjects, taking into account the tasks and responsibilities of the licence holder.","evidenceIds":["e1","e2"]},"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Minimum hours: P3 120, P2 60, NP 16, P1 16.","evidenceIds":["e1"]}],"limitations":["The hours are minimums. Art. 15 sets none for the P2s licence.","The text sets the duration of the training; it does not say that every candidate must follow it. When a failed candidate must: lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9. Recognition of training bodies and the training programme (decree of 31 March 2017, arts. 5, 6 and 10 to 12) are not stated here.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: minimum duration of the basic training (art. 15)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-pesticides-ordinance-2013-06-20 p-3774fafcbc0b9839e628f5ac (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff)

```text
Art. 21. § 1. De Regering stelt de lijst op van de risico-indicatoren bedoeld om het gebruik van pesticiden op te volgen.
§ 2. Ze wijst met name de prioritaire punten aan, zoals werkzame stoffen, teelten, gebieden of praktijken die een specifieke aandacht vereisten, net als de goede praktijken die als voorbeeld genoemd kunnen worden om de doelstellingen van deze ordonnantie te bereiken.
HOOFDSTUK 8. - Strafsancties
```

### brussels-pesticides-ordinance-2013-06-20 p-2e55146f8688f0cda92cdeec (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff)

```text
Art. 22.Wordt bestraft [1 de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
a) de artikelen 6 tot en met 12 van de ordonnantie en de uitvoeringsbesluiten schendt;
b) onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;
c) de voorschriften niet naleeft inzake de hantering en opslag van pesticiden, net als de verwerking van de verpakking en restanten van producten gedefinieerd in de artikelen 19 en 20 van de ordonnantie en de uitvoeringsbesluiten.
----------
(1)<ORD 2014-05-08/54, art. 132, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
HOOFDSTUK 9. - Vergoedingen
```

### brussels-pesticides-ordinance-2013-06-20 p-424575264146dd2b902e9266 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff)

```text
Art. 23. De Regering kan een vergoeding opleggen bedoeld tot dekking voor de werkelijke kosten voor de organisatie van het basisexamen en de opleidingen bedoeld in de artikelen 13 tot en met 16 van deze ordonnantie en de uitvoeringsbesluiten.
HOOFDSTUK 10. - Wijzigings-, opheffings- en slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Art. 19. § 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, § 1, 1° tot 6° van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Art. 21. De minister die bevoegd is voor Leefmilieu, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Opleidingsprogramma.
(Beeld niet opgenomen om technische redenen, zie B.St. van 09-05-2017, p. 55602)
Art. N2. Bijlage 2. - Modaliteiten voor de organisatie van basisopleidingen en aanvullende opleidingsactiviteiten
Deel A. - Opstellen van het lesmateriaal 1. Het Instituut stelt voor elk type fytolicentie een syllabus samen die de stof opgenomen in het bijhorende opleidingsprogramma behandelt.
2. De syllabus wordt op een zodanige manier opgesteld dat elke themamodule apart gestudeerd kan worden; de syllabi voor module P3 zijn evenwel opgemaakt als aanvulling op de modules P2. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van het type fytolicentie in kwestie. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
3. Het Instituut voorziet ook aanvullend didactisch materiaal, zoals slideshows en multimediapresentaties, die de inhoud uit de syllabi op een overzichtelijke en visuele wijze voorstellen.
4. Voorts zal het Instituut de syllabi en al het didactisch materiaal regelmatig actualiseren, in functie van de ontwikkelingen binnen de betreffende materie en in het bijzonder van de wetenschappelijke en technische vooruitgang. Desgevallend licht het de opleidingsinstellingen erover in dat er een nieuwe versie van de syllabi en van het didactisch materiaal beschikbaar is.
5. Het Instituut stelt de syllabi en het bijhorende didactische materiaal vrij ter beschikking op zijn website.
Deel B. - Organisatie van de basisopleidingen 1. De opleidingsinstelling gebruikt uitsluitend de syllabi die het Instituut aanbiedt op zijn website. Die syllabi waarborgen de eenvormigheid van de inhoud van de basisopleidingen erkend door het Brussels Hoofdstedelijk Gewest en mogen niet gewijzigd worden.
2. De opleidingsinstelling mag wel het didactisch materiaal dat het Instituut aanbiedt, aanpassen. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling mag, op uitnodiging van het Instituut, suggereren welke aanpassingen ze eventueel als nodig acht aan de syllabi en aan het didactisch materiaal dat haar ter beschikking is gesteld.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele opleiding, door herhaaldelijk en op de manier die zij als de meest efficiënte beschouwt, de aanwezigheden op te nemen.
5. De opleidingsinstelling mag de opleidingen P2 "Professioneel gebruik" en P3 "Distributie/Voorlichting" gelijktijdig organiseren voor de gemeenschappelijke modules.
Deel C. - Organisatie van aanvullende opleidingsactiviteiten 1. De opleidingsinstelling maakt schriftelijk lesmateriaal op voor de opleidingsactiviteit die ze inricht. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van de activiteit. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
2. Bij herhaling van een activiteit met naleving van de erkenningsvoorwaarden, houdt de opleidingsinstelling het schriftelijk lesmateriaal actueel, teneinde rekening te houden met de ontwikkelingen binnen de materie, in het bijzonder met de wetenschappelijke en technische vooruitgang. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling stelt het schriftelijke lesmateriaal ter beschikking van de deelnemers voorafgaand aan en uiterlijk bij het begin van de activiteit. Bijkomend schriftelijk materiaal, zoals verslagen van gesprekken of handelingen van colloquia, kunnen tevens ter beschikking worden gesteld van de deelnemers tot 60 werkdagen na de activiteit.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele activiteit, door de aanwezigheden op te nemen bij het begin en het einde ervan, op de manier die zij als de meest efficiënte beschouwt.
5. De opleidingsinstelling bezorgt een kopie van het schriftelijke lesmateriaal aan het Instituut, dat het ter beschikking stelt op zijn website.
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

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

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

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

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van geïntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 13. § 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
§ 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-c17e11fe-48b9-4d5b-b170-4d412109012e, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Art. 14. § 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
§ 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
§ 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-34a0f060d14d5696b9b7cb32 (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 31. Om in aanmerking te komen voor een toekenning van een fytolicentie " Distributie/Voorlichting producten voor niet-professioneel gebruik ", " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ", moet de aanvrager de volgende voorwaarden verenigen :
1° een natuurlijk persoon zijn;
2° meerderjarig zijn;
3° een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de bepaalde fytolicentie omvat.
De grondige kennis wordt aangetoond door middel van slagen voor een examen dat deze onderwerpen omhelst of door middel van het behalen van een diploma of getuigschrift dat deze onderwerpen omhelst.
Een persoon die niet slaagt voor het examen kan zich slechts opnieuw voor dit examen aanbieden nadat hij de in artikel 33 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
Indien het succesvol afgelegde examen of het behaalde diploma of getuigschrift langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een bepaalde fytolicentie werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten, naargelang de fytolicentie die wordt aangevraagd, aan te tonen.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-3b29656c30d8fcd8d5f76907 (cited by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 32.[1 Om in aanmerking te komen voor een toekenning van een fytolicentie " Specifiek professioneel gebruik ", moet de aanvrager de volgende voorwaarden verenigen :
1° een natuurlijk persoon zijn;
2° minstens eenentwintig jaar oud zijn;
3° een grondige kennis bezitten van de onderwerpen in bijlage 3, rekening houdend met de specifieke taken en verantwoordelijkheden die de fytolicentie " Specifiek professioneel gebruik " omvat;
4° beschikken over een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :
a) een ambtenaar van de Federale Overheidsdienst Volksgezondheid, Veiligheid van de Voedselketen en Leefmilieu;
b) een ambtenaar van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze jury kan een beroep doen op de medewerking van andere bevoegde personen.
De Dienst regelt de inrichting, de samenstelling en de werking van de jury alsmede de wijze waarop het examen verloopt.
Indien het succesvol afgelegde examen langer dan zes jaar voorafgaand aan de aanvraag tot toekenning van een fytolicentie " Specifiek professioneel gebruik " werd behaald, dient de aanvrager tevens de deelname aan het in artikel 38 bedoelde aantal vormingsactiviteiten aan te tonen.]1
----------
(1)<KB 2019-02-27/20, art. 11, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-8500c178114b0084da7cbfeb (context by lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609)

```text
Art. 33.[1 De basisopleiding betreffende de fytolicentie "Distributie/Voorlichting producten voor niet-professioneel gebruik", "Assistent professioneel gebruik", "Professioneel gebruik", of "Distributie/Voorlichting" duurt respectievelijk minimaal zestien, zestien, zestig en honderdtwintig uur en omvat minstens de onderwerpen in bijlage 3, rekening houdend met de taken en de verantwoordelijkheden van de houder van de fytolicentie.]1
----------
(1)<KB 2019-02-27/20, art. 12, 002; Inwerkingtreding : 15-04-2019>
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (cited by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (cited by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-decree-2010 p-85daf17d88995287cf939e5b (context by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f)

```text
§ 4. ...
```

### flemish-energy-decree-2010 p-51d683d8f4c314a7dd6c2361 (context by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
§ 6. De minister kan nadere regels bepalen betreffende de vorm en inhoud van het certificaat van bekwaamheid.
```

### flemish-energy-decree-2010 p-8c2cdcb4d7ca3ae3c2a7a52d (cited by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
§ 7. Het certificaat van bekwaamheid is zeven jaar geldig. Het certificaat van bekwaamheid wordt met zeven jaar verlengd wanneer de aanvrager ten vroegste vierentwintig maanden voor het verstrijken van de geldigheid van het certificaat:
1° bijscholing voor die categorie heeft gevolgd bij een door het VEKA erkende opleidingsinstelling die erkend is voor de opleiding die aanleiding geeft tot het certificaat van bekwaamheid voor die categorie. Deze bijscholing wordt afgerond voorafgaand aan het verstrijken van de geldigheidsduur van het certificaat. De minister kan nadere regels bepalen betreffende de inhoud van die bijscholing;
2° beschikt over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor een examen over de materie behandeld in de bijscholing vermeld in 1°, dat afgeleverd werd door een door het VEKA erkende exameninstelling die erkend is voor het examen dat aanleiding geeft tot het certificaat van bekwaamheid voor die categorie. De minister kan nadere regels bepalen met betrekking tot de vorm van het examen en kan de evaluatiemodaliteiten en minimale voorwaarden om te slagen bepalen, met inbegrip van een minimaal te behalen resultaat.
Wanneer de aanvrager aan de voorwaarden vermeld in het eerste lid voldoet, neemt de instantie, vermeld in paragraaf 2, binnen een termijn van dertig dagen na ontvangst van de aanvraag de beslissing tot verlenging. De verlenging gaat in de kalenderdag volgend op de laatste dag van de geldigheidsduur van het certificaat waarvoor verlenging werd aangevraagd, tenzij het certificaat al verstreken is op het ogenblik dat de verlenging wordt toegekend. In dat laatste geval gaat de verlenging in vanaf de datum van de toekenning ervan.
Een erkende opleidingsinstelling maakt bij het geven van de bijscholing, vermeld in 1° van het eerste lid, gebruik van de aanbevelingen, de praktische ondersteuning en het lesmateriaal die de gemachtigde instantie, vermeld in § 2, ter beschikking stelt. Een erkende opleidingsinstelling mag het verstrekte handboek niet aanpassen of wijzigen.
De kandidaat legt het examen, vermeld in 2° van het eerste lid, af na het volgen van de bijscholing, vermeld in 1° van het eerste lid. Op het moment van het examen beschikt de kandidaat nog over een geldig certificaat van bekwaamheid voor de desbetreffende categorie, als vermeld in paragraaf1.
Het examen, vermeld in het eerste lid, 2°, is gebaseerd op de aanbevelingen en praktische ondersteuning die de gemachtigde instantie, vermeld in paragraaf 2, ter beschikking stelt.
Minstens tien werkdagen voor het examen, vermeld in het eerste lid, 2°, plaatsvindt meldt de erkende exameninstelling de datum van het examen aan de gemachtigde instantie, vermeld in paragraaf 2. De gemachtigde instantie stelt de examenvragen ter beschikking van de erkende exameninstelling.
De erkende exameninstelling verstrekt de geslaagde kandidaat een getuigschrift binnen de vijftien werkdagen na het examen, vermeld in het eerste lid, 2°. Een model van het getuigschrift wordt door de gemachtigde instantie, vermeld in paragraaf 2, aan de exameninstellingen bezorgd. De exameninstelling gebruikt dit model bij de uitgifte van het getuigschrift.
Een kandidaat die niet voor het examen, vermeld in 2° van het eerste lid, slaagt, kan zich voor die categorie eenmaal opnieuw inschrijven voor een nieuw examen, op voorwaarde dat hij nog steeds beschikt over een geldig certificaat van bekwaamheid. Als de kandidaat niet slaagt voor dit examen volgt de kandidaat eerst opnieuw de bijscholing, vermeld in 1° van het eerste lid, voor hij het examen opnieuw aflegt.
Het VEKA kan alle informatie over de bijscholing, vermeld in punt 1 van het eerste lid, en het examen, vermeld in punt 2 van het eerste lid, opvragen. Het VEKA of een instantie die het aanduidt, kan de bijscholing en het examen bijwonen.
De natuurlijke persoon van wie het certificaat van bekwaamheid niet meer dan twee jaar vervallen is en die niet voldoet aan de voorwaarde, vermeld in het eerste lid, 1°, wordt opnieuw gecertificeerd als de aanvrager:
1° bijscholing voor die categorie heeft gevolgd bij een door het VEKA erkende opleidingsinstelling die erkend is voor de opleiding die aanleiding geeft tot het certificaat van bekwaamheid voor die categorie. De minister kan nadere regels bepalen voor de inhoud van die bijscholing;
2° beschikt over een getuigschrift dat niet ouder is dan twaalf maanden en waaruit blijkt dat de aanvrager voor die categorie geslaagd is voor een examen over de materie die behandeld is in de bijscholing, vermeld in 1°, dat afgeleverd is door een door het VEKA erkende exameninstelling die erkend is voor het examen dat aanleiding geeft tot het certificaat van bekwaamheid voor die categorie. De minister kan nadere regels bepalen voor de vorm van het examen en kan de evaluatiemodaliteiten en de minimale voorwaarden om te slagen bepalen, met inbegrip van een minimaal te behalen resultaat.
Als de aanvrager aan de voorwaarden, vermeld in het tiende lid voldoet, neemt de instantie, vermeld in paragraaf 2, binnen een termijn van dertig dagen na de ontvangst van de aanvraag de beslissing om van een nieuw certificaat van bekwaamheid uit te reiken. Het nieuwe certificaat is zeven jaar geldig.
Een erkende opleidingsinstelling maakt bij het geven van de bijscholing, vermeld in het tiende lid, 1°, gebruik van de aanbevelingen, de praktische ondersteuning en het lesmateriaal die de gemachtigde instantie, vermeld in paragraaf 2, ter beschikking stelt. Een erkende opleidingsinstelling mag het verstrekte handboek niet aanpassen of wijzigen.
De kandidaat legt het examen, vermeld in het tiende lid, 2°, binnen het jaar af na het volgen van de bijscholing, vermeld in het tiende lid, 1°. Het examen, vermeld in het tiende lid, 2°, is gebaseerd op de aanbevelingen en praktische ondersteuning die de gemachtigde instantie, vermeld in paragraaf 2, ter beschikking stelt.
Minstens tien werkdagen voor het examen, vermeld in het tiende lid, 2°, plaatsvindt, meldt de erkende exameninstelling de datum van het examen aan de gemachtigde instantie, vermeld in paragraaf 2. De gemachtigde instantie stelt de examenvragen ter beschikking van de erkende exameninstelling.
De erkende exameninstelling verstrekt de geslaagde kandidaat een getuigschrift binnen vijftien werkdagen na het examen, vermeld in het tiende lid, 2°. Een model van het getuigschrift wordt door de gemachtigde instantie, vermeld in paragraaf 2, aan de exameninstellingen bezorgd. De exameninstelling gebruikt dat model bij de uitgifte van het getuigschrift.
Als de kandidaat niet slaagt voor het examen, vermeld in het tiende lid, 2°, volgt de kandidaat eerst opnieuw de bijscholing, vermeld in het tiende lid, 1°, voor de kandidaat het examen opnieuw aflegt.
```

### flemish-energy-decree-2010 p-59417556b25cdc167823278c (cited by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f, lk-d0fb0067-3e49-43d3-acf2-8b65930b1b80)

```text
Het VEKA kan alle informatie over de bijscholing, vermeld in het tiende lid, 1°, en het examen, vermeld in het tiende lid, 2° opvragen. Het VEKA of een instantie die het aanwijst, kan de bijscholing en het examen bijwonen.
In afwijking van het eerste lid, wordt het certificaat van bekwaamheid voor de categorie vermeld in paragraaf 1, eerste lid 5°, van rechtswege verlengd tot en met 31 december 2025 als het certificaat van bekwaamheid is vervallen is vóór 31 december 2025.
```

### flemish-energy-decree-2010 p-bc0da296426a1749fd7bc91a (context by lk-5c13ee01-b543-44a3-ac9a-d26f3b2ddb1f)

```text
§ 1. Het energieprestatiecertificaat residentiële gebouwen wordt opgemaakt door een energiedeskundige type A en bevat minstens de volgende gegevens :
1° de datum van opmaak van het energieprestatiecertificaat;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van het kengetal residentieel met aanduiding van referentiewaarden;
5° de unieke code;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat residentiële gebouwen.
```

### brussels-phytolicence-training-decree-2017-03-31 p-874708e72f4ec2427d98fd3a (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 2. In de uitoefening van de opdrachten waar voorliggend besluit in voorziet, wordt het Instituut vertegenwoordigd door zijn leidend ambtenaar en adjunct-leidend ambtenaar.
HOOFDSTUK II. - Het basisexamen
```

### brussels-phytolicence-training-decree-2017-03-31 p-c69e80e0b357dccf5427faa9 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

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

### brussels-phytolicence-training-decree-2017-03-31 p-88df21327b582f3c6df7a416 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Art. 4. Wanneer de kandidaat een resultaat van minstens 70% behaalt op het basisexamen, dan levert het Instituut een geldig attest van welslagen af voor het betreffende type fytolicentie, en dit binnen de 20 werkdagen na afloop van het examen.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
HOOFDSTUK III. - Basis- en aanvullende opleidingen
Deel 1. - Het opleidingsprogramma
```

### brussels-phytolicence-training-decree-2017-03-31 p-81bd01c709688749b61ccbf2 (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9)

```text
Het Instituut mag een basisopleiding inrichten, voor een of meerdere types fytolicenties, mits naleving van de voorwaarden waarvan sprake in de eerste paragraaf van dit artikel.
```

### brussels-phytolicence-training-decree-2017-03-31 p-8eb81eccb9cea10ef83fe3c7 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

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

### brussels-phytolicence-training-decree-2017-03-31 p-75afc7f5ea0733a8392447ae (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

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

### brussels-pesticides-ordinance-2013-06-20 p-74b40278815c609a3ff994c2 (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d)

```text
Art. 16. De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
HOOFDSTUK 5. - Voorlichting en sensibilisering
```

### brussels-pesticides-ordinance-2013-06-20 p-acaa02186817accef6ca22f7 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 17. Het gewestelijk reductieprogramma voor pesticiden voorziet in de nodige maatregelen om zowel de professionele als de niet-professionele gebruikers te informeren, om voorlichtings- en sensibiliseringsprogramma's te bevorderen en te faciliteren, en om de geïntegreerde gewasbescherming en het gebruik van niet-chemische alternatieve methoden te bevorderen. De ter beschikking gestelde informatie betreft met name :
1° de risico's en eventuele acute en chronische gevolgen van het gebruik van pesticiden voor de gezondheid van de mens, de niet beoogde organismen, het grondwater dat gebruikt wordt of gebruikt kan worden voor de distributie van drinkwater en voor het leefmilieu;
2° de keuze en het gebruik van geïntegreerde gewasbescherming en niet-chemische alternatieve methodes; en
3° de reductie van de risico's bij de opslag en het gebruik van pesticiden.
```

### brussels-phytolicence-training-decree-2017-03-31 p-7b942d8ef2f499bf175b2c02 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 9. § 1. Elke opleidingsinstelling die een erkende aanvullende opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is gemachtigd om een attest van aanvullende opleiding af te leveren voor hetzelfde type fytolicentie.
De opleidingsinstelling levert het genoemde attest af aan het einde van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft bijgewoond, binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
§ 2. Indien een module van de basisopleiding ook erkend wordt als aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede lid van voorliggend besluit, dan zal er geen attest van aanvullende opleiding worden afgeleverd aan de personen die de genoemde module gevolgd hebben in het kader van hun basisopleiding.
§ 3. Onverminderd de bepalingen uit § 1 van dit artikel, levert elke opleidingsinstelling met een erkende aanvullende opleidingsactiviteit die dieper ingaat op de toepasbare wetgeving binnen het Brussels Hoofdstedelijk Gewest betreffende het gebruik en de vermindering van pesticiden (module waarvan sprake in artikel 5, § 1, 1° van voorliggend besluit), een attest af van goede kennis van de Brusselse wetgeving, en dit binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
De minister bevoegd voor Leefmilieu bepaalt de vorm en de minimale inhoud van dit attest.
Deel 4. - Erkenning
```

### brussels-pesticides-ordinance-2013-06-20 p-94f415f804cd415240b43158 (cited by lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 2. Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3, 4°, a).
```

### brussels-pesticides-ordinance-2013-06-20 p-bf2dd94b6642619e7a4bf07d (cited by lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Art. 3. Voor de toepassing van deze ordonnantie wordt verstaan onder :
1° " verordening nr. 1107/2009/EG " : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2° " Regering " : de Brusselse Hoofdstedelijke Regering;
3° " Instituut " : het Brussels Instituut voor Milieubeheer;
4° " pesticiden " :
a) de gewasbeschermingsmiddelen gedefinieerd in 5° van dit artikel;
b) de biociden gedefinieerd in 6° van dit artikel;
5° " gewasbeschermingsmiddelen " : de gewasbeschermingsmiddelen in de zin van verordening nr. 1107/2009/EG, namelijk : de middelen, in de vorm waarin ze aan de gebruiker geleverd worden, die geheel of gedeeltelijk bestaan uit werkzame stoffen, beschermstoffen of synergisten, en die bestemd zijn voor een van de volgende toepassingen :
a) de bescherming van planten of plantaardige producten tegen alle schadelijke organismen of het verhinderen van de werking van dergelijke organismen, tenzij deze middelen worden beschouwd als middelen die vooral om hygiënische redenen worden gebruikt veeleer dan ter bescherming van planten of plantaardige producten;
b) het beïnvloeden van de levensprocessen van planten, zoals het beïnvloeden van hun groei, voor zover het niet gaat om nutritieve stoffen;
c) de bewaring van plantaardige producten, voor zover die stoffen of middelen niet onder bijzondere communautaire bepalingen inzake bewaarmiddelen vallen;
d) de vernietiging van ongewenste planten of delen van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
e) de beperking of voorkoming van de ongewenste groei van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
6° " biociden " : de biociden zoals gedefinieerd in Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden, namelijk : werkzame stoffen en preparaten die, in de vorm waarin ze aan de gebruiker worden geleverd, een of meer werkzame stoffen bevatten en bestemd zijn om een schadelijk organisme te vernietigen, af te schrikken, onschadelijk te maken, de effecten daarvan te voorkomen of het op andere wijze langs chemische of biologische weg te bestrijden;
7° " pesticiden voor professioneel gebruik " : pesticiden goedgekeurd voor professioneel gebruik;
8° " pesticiden voor niet-professioneel gebruik " : pesticiden goedgekeurd voor amateurgebruik;
9° " professioneel gebruiker " : iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;
10° " niet-professioneel gebruiker " : iedereen die pesticiden gebruikt maar niet onder de definitie van 9° valt;
11° " distributeur " : iedere natuurlijke persoon of rechtspersoon die een pesticide op de markt brengt, onder anderen groothandelaars, kleinhandelaars, verkopers en leveranciers;
12° " voorlichter " : iedereen die voldoende kennis heeft verworven en advies verstrekt over de plaagbestrijding en het gebruik van pesticiden in alle veiligheid, ofwel in hoofde van zijn beroep, ofwel in het kader van een commerciële dienstverlening, onder anderen zelfstandige private adviesdiensten en openbare adviesdiensten, commerciële medewerkers, producenten van levensmiddelen en kleinhandelaars, indien van toepassing;
```

### brussels-pesticides-ordinance-2013-06-20 p-0a1f19539edb0305a8de14f4 (cited by lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
13° " beheerders van openbare ruimten " : elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;
14° " openbare ruimten " :
a) de parken en plantsoenen;
b) de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;
c) de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;
d) de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;
e) de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt, met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;
15° " plan voor het gebruik van pesticiden in openbare ruimten " : een programma uitgewerkt door een beheerder van openbare ruimten die pesticiden wenst te gebruiken conform de bepalingen van deze ordonnantie;
16° " gewasbedreigende organismen " : organismen die schadelijk zijn voor de planten en culturen en bestreden worden met pesticiden;
17° " geïntegreerde gewasbescherming " : de zorgvuldige afweging van alle beschikbare gewasbeschermingsmethoden, gevolgd door de integratie van passende maatregelen die de ontwikkeling van populaties van schadelijke organismen tegengaan, het gebruik van gewasbeschermingsmiddelen en andere vormen van interventie tot economisch en ecologisch verantwoorde niveaus beperkt houden en het risico voor de gezondheid van de mens en voor het milieu tot een minimum beperken. Bij de geïntegreerde gewasbescherming ligt de nadruk op de groei van gezonde gewassen, waarbij de landbouwecosystemen zo weinig mogelijk worden verstoord en natuurlijke plaagbestrijding wordt aangemoedigd;
18° " niet-chemische alternatieve methoden " : alle methoden die een alternatief vormen voor chemische pesticiden voor gewasbescherming en plaagbestrijding, zoals onder meer fysische, mechanische of biologische bestrijdingsmethoden en elke preventiemethode die het gebruik van chemische pesticiden overbodig maken;
19° " invasieve soorten " : de soorten gedefinieerd in artikel 3, 45° van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
20° " apparatuur voor de toepassing van pesticiden " : apparaat dat specifiek is bestemd voor de toepassing van pesticiden, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
21° " bufferzone " : een zone met passende afmetingen waarin de opslag en toepassing van gewasbeschermingsmiddelen verboden is;
22° " onverbouwbare terreinen met bedekking " : oppervlakken bedekt met tegels, beton, gestabiliseerd zand, dolomiet, grind of ballast, zoals onder meer trottoirs, pleinen, bermen, spoorwegen, wegen;
23° " mulle terreinen die permanent onverbouwd blijven " : mulle oppervlakken die niet voor de landbouw bestemd zijn en die niet ingezaaid of beplant worden op korte termijn, dit is gedurende een periode van 6 tot 12 maanden;
24° de termen " oppervlaktewater " en " grondwater " hebben dezelfde betekenis als in de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid;
25° " kwetsbare groepen " : de personen gedefinieerd in artikel 3, 14) van verordening nr. 1107/2009/EG, namelijk : personen die specifieke aandacht behoeven als het gaat om de beoordeling van acute en chronische gevolgen van gewasbeschermingsmiddelen voor de gezondheid. Maken deel uit van deze groepen : zwangere en zogende vrouwen, ongeboren kinderen, zuigelingen en kinderen, senioren en werknemers en inwoners die sterk aan pesticiden blootgesteld worden op lange termijn;
26° " fytolicentie " : een certificaat uitgereikt door de federale autoriteit voor professioneel gebruik of distributie van of voorlichting over pesticiden, conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
27° " risico-indicatoren " : het resultaat van een berekeningsmethode gebruikt om na te gaan welke risico's pesticiden vertegenwoordigen voor de gezondheid van de mens en/of het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-25e3f72f67a680327647333f (context by lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
HOOFDSTUK 2. - Gewestelijk reductieprogramma voor pesticiden
```

### brussels-pesticides-ordinance-2013-06-20 p-9df7df5c1615dade78606365 (context by lk-c17e11fe-48b9-4d5b-b170-4d412109012e)

```text
Artikel 1. Deze ordonnantie regelt een materie bedoeld in artikel 39 van de Grondwet en is de omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
Deze ordonnantie beoogt de risico's en de effecten van het gebruik van pesticiden voor de menselijke gezondheid en het milieu te verminderen, met name door het gebruik van de gevaarlijkste pesticiden te verbieden, door erop toe te zien dat het gebruik van pesticiden gebeurt zonder aantasting van de menselijke gezondheid en het milieu, en door het gebruik van geïntegreerde gewasbescherming en alternatieve benaderingswijzen of technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen.
De Regering mag de pesticiden bepalen waarvan het gebruik is verboden vanwege de risico's die ze inhouden voor de menselijke gezondheid of voor het leefmilieu.
```

