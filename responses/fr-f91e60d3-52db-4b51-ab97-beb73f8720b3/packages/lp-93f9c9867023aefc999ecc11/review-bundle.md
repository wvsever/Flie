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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 0fe81de033cae4fab7fdeaca4080ea97050c04c3"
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

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 19. § 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, § 1, 1° tot 6° van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, § 1, lid2 en § 3, en 16, §§ 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
§ 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van § 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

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

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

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

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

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

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-0e0dd44d-9a86-4044-8ddf-b057b54de8ff, lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 13. § 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
§ 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (cited by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 14. § 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
§ 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
§ 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (context by lk-73f428fb-1dc6-4c67-9c08-18b470c2ddf9, lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van geïntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-pesticides-ordinance-2013-06-20 p-74b40278815c609a3ff994c2 (cited by lk-886536e8-1d87-4ceb-ba59-5147768b4eb7)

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

