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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 }
]
```

## lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff

- inputSha256: `159102352ae9f9aec57ad66e9eb897ac92ea44fe0db72c0178958ad4edc20576`
- dependencyDigests: `{"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9": "41032b32016a4c6307b3f4ede2a364a0c1db811e54b0a255bfbe659dab3fd184", "lk-886536e8-1d87-4ceb-ba59-5147768b4eb7": "acfd5cbfcd6af2d2390b109db3a52a3ee32cc6cc70ebdebc22f63ec5f5340a67"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-3774fafcbc0b9839e628f5ac (context), brussels-pesticides-ordinance-2013-06-20/p-2e55146f8688f0cda92cdeec (cited), brussels-pesticides-ordinance-2013-06-20/p-424575264146dd2b902e9266 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff","kind":"prohibition","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 22, b): whoever does not respect the training conditions prescribed in arts. 13 to 16 of the ordinance and its implementing decrees is punished with the penalty of art. 31, § 1 of the Brussels environmental enforcement code, without prejudice to the federal powers to control phytolicences","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;"},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"de straf voorzien in artikel 31, § 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid"},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"Inwerkingtreding : 01-01-2015;"},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e5","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"Whoever does not respect the training conditions prescribed in arts. 13 to 16 and the implementing decrees.","evidenceIds":["e1"]},"action":{"text":"Is punished with the penalty of art. 31, § 1 of the Brussels Code of inspection, prevention, establishment and punishment of environmental offences and environmental liability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Without prejudice to the federal powers to control phytolicences.","evidenceIds":["e1"]}],"timing":[{"text":"The reference to art. 31, § 1 of that code dates from the ordinance of 8 May 2014, in force 1 January 2015.","evidenceIds":["e3"]},{"text":"Arts. 13 to 16, whose training conditions are punished, entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e4","e5"]}],"limitations":["Art. 31, § 1 of the code is not archived and was not read; the penalty's level and any amendment of it are UNKNOWN.","The text punishes breach of 'de voorwaarden ... inzake de opleiding' (training conditions). Whether this also covers lacking the knowledge of art. 13, § 1, first paragraph itself (lk-c17e11fe-48b9-4d5b-b170-4d412109012e) is not stated and stays UNKNOWN. The training rules are in lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d and lk-886536e8-1d87-4ceb-ba59-5147768b4eb7.","Art. 22, a) and c) (use, handling and storage rules) are outside this record.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: the offence of art. 22, b)."},{"type":"DEPENDS_ON","target":"lk-886536e8-1d87-4ceb-ba59-5147768b4eb7","evidenceIds":["e1"],"note":"Art. 13, § 1, fourth paragraph and art. 16 are among the training conditions punished."},{"type":"DEPENDS_ON","target":"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9","evidenceIds":["e1"],"note":"Art. 14, § 2 is among the training conditions punished."}]}
```

## lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609

- inputSha256: `a8ab38bf1fecd221ab5c2206502507910ad7eecc9695d0693bba056363b1683f`
- dependencyDigests: `{"lk-c17e11fe-48b9-4d5b-b170-4d412109012e": "e1039bff6f44d1871d62116a57de049103479c8eee8033dbc9b241f6c5f05b54"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-34a0f060d14d5696b9b7cb32 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-3b29656c30d8fcd8d5f76907 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-8500c178114b0084da7cbfeb (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, arts. 13, § 1, second and third paragraphs, and 14, § 1 (in force 19 May 2017): except for the P2s licence (specific professional use), thorough knowledge is shown by passing the basic examination in the six years before the phytolicence application; holders of the diplomas of art. 31 of the royal decree of 19 March 2013 that are less than six years old are also deemed to have it; there is a separate basic examination for each of the P3, P2, NP and P1 licences","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik)."},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie."},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e6","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-3b29656c30d8fcd8d5f76907","quote":"De grondige kennis wordt aangetoond door middel van slagen voor een examen voor de jury, samengesteld uit tenminste :"},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"A person subject to the knowledge requirement of art. 13, § 1, first paragraph who applies for a P3, P2, NP or P1 phytolicence.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Shows the thorough knowledge of the annex II subjects by passing the basic examination of art. 14 for the licence type concerned, or is deemed to have it as holder of a diploma referred to in art. 31 of the royal decree of 19 March 2013.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Examination: passed in the six years before the phytolicence application is filed.","evidenceIds":["e1"]},{"text":"Diploma: dates from less than six years ago.","evidenceIds":["e2"]},{"text":"Passing the basic examination for the type concerned gives access to the P3 (distribution/advice), P2 (professional use), NP (distribution/advice of products for non-professional use) or P1 (assistant professional use) licence; one examination is organised per type.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The P2s licence (specific professional use) is excepted from proof by the basic examination, not from the knowledge requirement; the federal decree provides an examination before a jury for that licence.","evidenceIds":["e1","e5","e6"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Six years: maximum age of the passed examination at the application, and age the diploma must be below.","evidenceIds":["e1","e2"]}],"limitations":["P2s route: the ordinance names none. The federal royal decree of 19 March 2013, art. 32 (wording in force 15 April 2019), requires for that licence an examination before a jury and an existing P2 or P3 licence, among other conditions; stated in lk-b3abddd1-7d2e-4d94-9039-8a706817e531.","The ordinance does not state the date from which the age of the diploma is counted; UNKNOWN. Federal art. 31 also accepts an older examination or diploma with proof of art. 38 training activities; the Brussels text read here has no such rule, and how the two relate is not resolved here.","Passing gives access to the licence, not the licence itself: grant is federal (lk-b3abddd1-7d2e-4d94-9039-8a706817e531). Organisation of the examination and the 70 % pass mark: lk-12a93317-035f-45da-97e2-b21706992adc.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: how the knowledge is shown (arts. 13, § 1, second and third paragraphs, and 14, § 1)."},{"type":"DEPENDS_ON","target":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","evidenceIds":["e5"],"note":"The proof rule shows the knowledge required by art. 13, § 1, first paragraph."}]}
```

## lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9

- inputSha256: `41032b32016a4c6307b3f4ede2a364a0c1db811e54b0a255bfbe659dab3fd184`
- dependencyDigests: `{"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d": "b15a1c85df89fec4fee6234ab59f8c19c8ecec9dddee8554b910b54f779fa734"}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (context), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (cited), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 14, § 2 (in force 19 May 2017): a person who fails the basic examination for a phytolicence can take it again after regularly following the basic training of art. 15","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd."},{"id":"e2","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"A person who did not pass the basic examination.","evidenceIds":["e1"]},"action":{"text":"Follows the basic training of art. 15 before taking the basic examination again.","evidenceIds":["e1"]},"conditions":[{"text":"The basic training was followed regularly ('op regelmatige wijze').","evidenceIds":["e1"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e2","e3"]}],"limitations":["The ordinance does not define 'regularly'. Attendance needed for the initial-training certificate, its three-year validity and the two examination attempts it allows are in art. 7 of the decree of 31 March 2017 (lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a). Art. 3, § 1 of that decree admits first-time candidates without the training.","The federal rule for a failed candidate (royal decree of 19 March 2013, art. 31) is in lk-b3abddd1-7d2e-4d94-9039-8a706817e531.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: retaking the examination (art. 14, § 2)."},{"type":"DEPENDS_ON","target":"lk-d1a9c8d4-876f-458b-b9ab-ce1bf258586d","evidenceIds":["e1"],"note":"The training to follow is the basic training of art. 15."}]}
```

## lk-886536e8-1d87-4ceb-ba59-5147768b4eb7

- inputSha256: `acfd5cbfcd6af2d2390b109db3a52a3ee32cc6cc70ebdebc22f63ec5f5340a67`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-29747dbceda005b4fced097f (context), brussels-pesticides-ordinance-2013-06-20/p-74b40278815c609a3ff994c2 (cited), brussels-pesticides-ordinance-2013-06-20/p-acaa02186817accef6ca22f7 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-886536e8-1d87-4ceb-ba59-5147768b4eb7","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, arts. 13, § 1, fourth paragraph, and 16 (in force 19 May 2017): renewal of a phytolicence is conditional on following the continuing training, which means taking part in 6 training activities for P3, 4 for P2, 2 for NP and 3 for P1 on one or more annex II subjects","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen."},{"id":"e3","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e4","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"The holder of a phytolicence who wants it renewed.","evidenceIds":["e1"]},"action":{"text":"Follows the continuing training of art. 16 as a condition for renewal.","evidenceIds":["e1"]},"conditions":[{"text":"For the P3, P2, NP and P1 licences the continuing training means taking part in the set number of training activities, each on one or more annex II subjects.","evidenceIds":["e2"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Training activities: P3 6, P2 4, NP 2, P1 3.","evidenceIds":["e2"]}],"limitations":["Art. 16 gives no number for the P2s licence. Federal art. 38 does (two activities) and sets the same numbers for the other types; that rule, the six-year validity and the renewal deadline are in lk-656adefd-04f1-472c-b156-3cbf7e990400.","The ordinance text read here does not itself say within which period the activities must be followed. Duration and certificates of the activities: lk-95436492-a47d-419d-b285-34ff51bfdea3.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: continuing training for renewal (arts. 13, § 1, fourth paragraph, and 16)."}]}
```

## lk-c17e11fe-48b9-4d5b-b170-4d412109012e

- inputSha256: `e1039bff6f44d1871d62116a57de049103479c8eee8033dbc9b241f6c5f05b54`
- dependencyDigests: `{}`
- passages: brussels-pesticides-ordinance-2013-06-20/p-fcf60ad5f67b7a31a5c4e123 (context), brussels-pesticides-ordinance-2013-06-20/p-b81bd6728fdef4afde4ea0b3 (cited), brussels-pesticides-ordinance-2013-06-20/p-9406d15d23043023038ec0c3 (context), brussels-pesticides-ordinance-2013-06-20/p-94f415f804cd415240b43158 (cited), brussels-pesticides-ordinance-2013-06-20/p-bf2dd94b6642619e7a4bf07d (cited), brussels-pesticides-ordinance-2013-06-20/p-0a1f19539edb0305a8de14f4 (cited), brussels-pesticides-ordinance-2013-06-20/p-25e3f72f67a680327647333f (context), brussels-pesticides-ordinance-2013-06-20/p-9df7df5c1615dade78606365 (context), brussels-phytolicence-training-decree-2017-03-31/p-0f8ef8b8f8f1efb1529573a1 (context), brussels-phytolicence-training-decree-2017-03-31/p-9bd8e2752f934a4d4d173f0c (cited), brussels-phytolicence-training-decree-2017-03-31/p-40450270baa224038ede532b (context), brussels-phytolicence-training-decree-2017-03-31/p-c8be8a7016bceef5f11026e2 (context), brussels-phytolicence-training-decree-2017-03-31/p-3728ec2b5358a99326993861 (cited), brussels-phytolicence-training-decree-2017-03-31/p-db9afd23bcf9039e29eff470 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c17e11fe-48b9-4d5b-b170-4d412109012e","kind":"obligation","title":"Brussels ordinance of 20 June 2013 on pesticide use, art. 13, § 1, first paragraph (with arts. 2 and 3, 9° and 13°; in force 19 May 2017): professional users of plant protection products, distributors and advisers who carry out their activity or are established in the Brussels-Capital Region must have thorough knowledge of the annex II subjects, taking into account the responsibilities and tasks of the phytolicence concerned; managers of public spaces count as professional users","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;"},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-0a1f19539edb0305a8de14f4","quote":"elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;"},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e6","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"}],"actor":{"text":"Professional users (anyone who uses the products in the course of a professional activity, including operators, technicians, employers, the self-employed and their respective subcontractors, in agriculture or any other sector), distributors and advisers who carry out their activity or are established in the Brussels-Capital Region. Managers of public spaces are deemed professional users: public services in charge of the upkeep and protection of plants in public spaces, and natural or legal persons providing such services on their behalf.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Must have thorough knowledge of the subjects of annex II, taking into account the specific responsibilities and tasks of the phytolicence concerned.","evidenceIds":["e1"]},"conditions":[{"text":"The ordinance applies to pesticides that are plant protection products in the sense of art. 3, 4°, a); biocides are outside it.","evidenceIds":["e5"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e6","e7"]}],"limitations":["The knowledge requirement does not except the P2s licence; only the examination route of the second paragraph does (lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609).","How the knowledge is shown: lk-0f2bcb88-7abd-432d-ab3d-4d6fd41c9609. Which licence a professional user needs is federal (lk-1e8885a9-388a-47ef-940a-b6c3cc909f87).","The text does not define when a company established elsewhere that works on one Brussels site 'carries out its activity' in the Region; this stays UNKNOWN. The Government may add subjects to annex II (art. 13, § 2); no such addition was researched beyond the two decrees read.","Quoted from the Dutch Justel consolidation of the Brussels ordinance of 20 June 2013 (text updated to 18 June 2014, one archived version, no version dates, so evidence is UNDATED). The French text was not compared. The yearly Justel lists checked on 10 December 2026 show no later ordinance naming it in its title; an amendment inside an ordinance with another title is not excluded, and the authentic Gazette text was not read. Of the 17 implementing decrees Justel lists, only those of 31 March 2017 and 6 June 2024 are archived and read. Currency beyond this stays UNKNOWN.","LR5 improvement 2026-12-23: created as an atomic successor of lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed, which joined six rules with different triggers and consequences (ATOMICITY findings of chatgpt-20261220-1725-6d3e and chatgpt-20261220-1731-b8d7). Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site or person is covered. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","evidenceIds":["e1"],"note":"Atomic successor: the knowledge requirement of art. 13, § 1, first paragraph."}]}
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

