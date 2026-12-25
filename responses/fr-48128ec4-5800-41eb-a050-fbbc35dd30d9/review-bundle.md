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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000014

- inputSha256: `309377ebdd5a1f8960e20859492467204a01489c54abb09542a67ffa938974cf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-01beb889e46389217186c73a (context), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (cited), flemish-vlarem-ii-1995/p-6b41eed069b5a47e27bb2daf (context), flemish-vlarem-ii-1995/p-337827fe9dae6d188f07784f (context), flemish-vlarem-ii-1995/p-01029e15d16140f16eb77eac (cited), flemish-vlarem-ii-1995/p-be04d3b20dba75e729fa86ff (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-66200e048a640e2254cbcc43 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-77c33c10ba9f06c961dc6a53 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ee58551e5493dd62c3d3d24c (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c405b5bbe2091de542d5b089 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-dd125486a7d3556d02415b21 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-82eff6ac6394d0cc9800c120 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000014","kind":"obligation","title":"VLAREM II art. 5.3.2.2 (classified installations of rubric 3, chapter 5.3): industrial wastewater (not domestic wastewater, cooling water or dewatering water) discharged into the public sewer is first pretreated at least as far as needed for the five listed purposes, without prejudice to the emission limit values of VLAREM II","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dbb91123f49de3b3af9b78c6","quote":"Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:\n1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;\n2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;\n3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;\n4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;\n5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01029e15d16140f16eb77eac","quote":"De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-77c33c10ba9f06c961dc6a53","quote":"5.3.2.2. (... - ...)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-dd125486a7d3556d02415b21","versionStart":"2026-12-12","quote":"- \"bedrijfsafvalwater\" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia."}],"actor":{"text":"Operator of a classified installation of rubric 3 (discharge of wastewater and cooling water) that discharges industrial wastewater (bedrijfsafvalwater) into the public sewer. The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Before the discharge into a collecting system or into a treatment plant for urban wastewater, give the industrial wastewater at least the pretreatment needed to: 1° protect the health of the staff working at the collecting systems and the treatment plants; 2° ensure that the collecting system, the treatment plant and the related equipment are not damaged; 3° ensure that the operation of the treatment plant and the treatment of the sludge are not hindered; 4° ensure that discharges from the treatment plants do not harm the environment and do not prevent the receiving waters from meeting the environmental quality objectives set by VLAREM II; 5° ensure that the sludge can be disposed of safely in an environmentally sound way.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.3 applies to the installations of rubric 3 of the classification list (art. 5.3.0.1). Rubric 3 covers the discharge of wastewater and cooling water other than in the ways referred to in rubrics 52 and 54 (annex 1, version from 3 November 2026).","evidenceIds":["e2","e4"]},{"text":"The duty concerns discharges of industrial wastewater (bedrijfsafvalwater) into the public sewer: all wastewater that is not domestic wastewater, cooling water or dewatering water (art. 1.1.2, version from 12 December 2026).","evidenceIds":["e1","e5"]},{"text":"The duty applies without prejudice to the emission limit values imposed by VLAREM II; meeting the pretreatment duty does not replace them.","evidenceIds":["e1"]}],"exceptions":[{"text":"Dewatering water (bemalingswater) is not industrial wastewater under art. 1.1.2, so this pretreatment duty does not cover it. Other rules apply to its discharge.","evidenceIds":["e5"]},{"text":"Not classified under rubric 3, so outside chapter 5.3: the discharge of dewatering water that is exempted in rubric 53, of flushing water from the mechanical regeneration of groundwater wells for thermal energy storage, and of washing water from cleaning tunnel walls if the detergents are fully biodegradable under Regulation (EC) 648/2004 (annex 1, rubric 3, remark 2, h) to j), version from 3 November 2026).","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"The archived Codex lists art. 5.3.2.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.3.2.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Rubric 3 has its own subrubrics and classes, which are not restated here and must be checked for the installation concerned. Its remark 2 also lists domestic discharges, separators and a discharge into a watercourse; only the points that can concern water other than domestic wastewater discharged into a sewer are stated.","The emission limit values, the general discharge conditions for the public sewer (art. 5.3.1.1 refers to chapters 4.2 and 7.2) and permit conditions were not read for this record. The record does not establish that a discharge into the public sewer is permitted.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e5","e4","e1","e2","e3"],"note":"Latest start among the quoted parts: the definition of industrial wastewater in art. 1.1.2 is archived in its version from 12 December 2026; rubric 3 of the classification list is quoted in the version from 3 November 2026. The archived text gives arts. 5.3.0.1 and 5.3.2.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-77af8bae-1566-44b4-b304-d689b8d51c01

- inputSha256: `9203efda2d401eda772431b821c5cd801e170c6afe1fbcf541728a6f802017e9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995/p-77af8bae1566e4b42304d689 (cited), flemish-vlarem-ii-1995/p-53fc571570c220c1f8f84a0f (context), flemish-vlarem-ii-1995/p-53d61e938403160fc3bc4f73 (context), flemish-vlarem-ii-1995/p-2f91c361fbce73a003fb4f2c (cited), flemish-vlarem-ii-1995/p-146b0ed64f112bf2900e4e93 (context), flemish-vlarem-ii-1995/p-7b9d6126ee335ba1bc7b91de (context), flemish-vlarem-ii-1995/p-b9d4d0c0805f76d64ee9ecb0 (cited), flemish-vlarem-ii-1995/p-d7c83a726afd55c39ffcdfa4 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-edef6a60f6b88f6b416fff8a (context), flemish-vlarem-ii-1995/p-96140621710067d00ca0a8dd (cited), flemish-vlarem-ii-1995/p-262808132d8c877f99e19a36 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-ebce4aa5304a1412d91801fa (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-64f65492eda843ba1e93ba7c (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-28a82f0cdacfd69ec5296dfa (context), flemish-vlarem-ii-1995/p-c749b790fd9add3f1ecd0c3c (context), flemish-vlarem-ii-1995/p-54d64f82e86b7399593eed56 (cited), flemish-vlarem-ii-1995/p-f9da3b740a92953872ee2c61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77af8bae-1566-44b4-b304-d689b8d51c01","kind":"obligation","title":"VLAREM II art. 5.32.3.9 (Part 5, section 5.32.3 spectacle halls: halls of rubric 32.1.2° and, of rubric 32.2, cinemas, theatres, variety theatres and party halls with a performance area, halls for sports events and multipurpose halls hosting those activities): without prejudice to chapter 4.5, the necessary measures are taken to prevent noise coming from the hall from disturbing the neighbours","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77af8bae1566e4b42304d689","quote":"Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f91c361fbce73a003fb4f2c","versionStart":"2014-10-04","quote":"§1. Deze afdeling is van toepassing op schouwspelzalen als vermeld in rubriek 32.1.2° van de indelingslijst en de volgende schouwspelzalen, vermeld in rubriek 32.2 van de indelingslijst:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f91c361fbce73a003fb4f2c","versionStart":"2014-10-04","quote":"1° bioscopen;\n2° schouwburgen, variététheaters en feestzalen met een speelruimte;\n3° zalen voor sportmanifestaties;\n4° polyvalente zalen waarin een activiteit als vermeld in punt 1°, 2° en 3°, plaatsvindt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9d4d0c0805f76d64ee9ecb0","quote":"Afdeling 5.32.3. Schouwspelzalen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96140621710067d00ca0a8dd","quote":"DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"32.1. | 2° | | | feestzalen, schouwspelzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 95 dB(A) LAeq,15min is | | | | | | | | 2 | T"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-ebce4aa5304a1412d91801fa","versionId":"1553169","versionStart":"2026-11-03","quote":"32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 5.32.2.2.bis, §1, 4°, artikel 5.32.3.10, §4, en artikel 6.7.3, §3, van dit besluit, vallen hier niet onder."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-64f65492eda843ba1e93ba7c","versionId":"1553169","versionStart":"2026-11-03","quote":"32.2. | andere schouwspelzalen dan de zalen, vermeld in rubriek 32.1, 2°:"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-64f65492eda843ba1e93ba7c","versionId":"1553169","versionStart":"2026-11-03","quote":"32.2. | 1° | bioscopen | | | | | | | | | | 3"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-64f65492eda843ba1e93ba7c","versionId":"1553169","versionStart":"2026-11-03","quote":"32.2. | 2° | schouwburgen, variététheaters, andere zalen voor sportmanifestaties dan de zalen, vermeld in punt 3°, polyvalente zalen en feestzalen met een speelruimte | | | | | | | | | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-64f65492eda843ba1e93ba7c","versionId":"1553169","versionStart":"2026-11-03","quote":"32.2. | 3° | zalen voor gemotoriseerde sportmanifestaties met gebruik van verbrandingsmotoren, bijvoorbeeld indoorkarting en dergelijke | | | | | | | | | | 2 | T"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54d64f82e86b7399593eed56","versionStart":"2019-10-01","quote":"Als het college van burgemeester en schepenen de muziekactiviteit toelaat overeenkomstig punt 2°, b), zijn de bepalingen vermeld in hoofdstuk 4.5 niet van toepassing."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54d64f82e86b7399593eed56","versionStart":"2019-10-01","quote":"b) gekoppeld is aan een bijzondere gelegenheid en doorgaat in een schouwspelzaal waarin cumulatief aan de volgende criteria wordt voldaan :\n1) maximaal 12 gelegenheden per jaar;\n2) maximaal 2 gelegenheden per maand;\n3) de sommatie van deze gelegenheden mag zich maximaal over 24 kalenderdagen per jaar spreiden"}],"actor":{"text":"Operator of a classified spectacle hall within section 5.32.3 (art. 5.32.3.1, § 1). The article is worded passively and does not name the responsible person.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Takes the necessary measures to prevent noise coming from the hall from disturbing the neighbours.","evidenceIds":["e1"]},"conditions":[{"text":"Without prejudice to chapter 4.5.","evidenceIds":["e1"]},{"text":"Section 5.32.3 applies to spectacle halls of rubric 32.1.2° of the classification list and to the following spectacle halls of rubric 32.2: cinemas; theatres, variety theatres and party halls with a performance area; halls for sports events; multipurpose halls in which such an activity takes place (art. 5.32.3.1, § 1, version from 4 October 2014).","evidenceIds":["e2","e3","e4"]},{"text":"Rubric 32.1.2° covers party halls, spectacle halls and other rooms open to the public where music is produced and the maximum sound level in the establishment exceeds 95 dB(A) LAeq,15min. Rubric 32.2 covers the other spectacle halls: 1° cinemas, 2° theatres, variety theatres, halls for sports events, multipurpose halls and party halls with a performance area, 3° halls for motorised sports events with combustion engines (annex 1, version from 3 November 2026).","evidenceIds":["e7","e9","e10","e11","e12"]},{"text":"Part 5 sets sectoral conditions for classified installations (art. 3.1.1, § 1). Negative case: on this text a hall that is not such a classified spectacle hall, for example a warehouse or workshop hall, is not covered.","evidenceIds":["e5","e6","e2"]}],"exceptions":[{"text":"Establishments with music activities that hold a permission as referred to in art. 5.32.2.2bis § 1, 4°, art. 5.32.3.10 § 4 or art. 6.7.3 § 3 do not fall under rubric 32.1.2° (annex 1, version from 3 November 2026). The text does not say that such a hall leaves rubric 32.2.","evidenceIds":["e8","e9"]},{"text":"Chapter 4.5 (noise), which the article leaves untouched, does not apply where the municipal executive allows a music activity in a hall of rubric 32.2.2° for a special occasion under art. 5.32.3.10 § 4, 2°, b) (at most 12 occasions a year, 2 a month and 24 calendar days a year). That paragraph does not set aside art. 5.32.3.9.","evidenceIds":["e13","e14"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); art. 5.32.3.9 is listed there without a version date, and the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording. The authentic Belgian Official Gazette text was not checked.","Chapter 4.5 (noise) is referred to but not stated in this record; what measures are 'necessary' is not specified by the article.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e9","e2","e1"],"note":"Latest start among the quoted parts: rubric 32 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.32.3.1 stands in its version from 4 October 2014, art. 3.1.1 in that from 23 February 2017 and art. 5.32.3.10 in that from 1 October 2019. The archived text gives art. 5.32.3.9 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9015a31a-d351-4358-b66c-825f6ded6318

- inputSha256: `e00fed4d997b48cc1d9b3d5f39bc389636111648c37248e6050c6bab1deb95b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9015a31a-d351-4358-b66c-825f6ded6318","kind":"prohibition","title":"VLAREM II art. 5.36.0.2 § 1, first sentence (classified rubber installations, rubric 36): in rooms where rubber or rubber articles are stored, wall and ceiling coverings of easily flammable materials or of materials that give off toxic gases in a fire are prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 1° meer dan 10 ton in een lokaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 2° meer dan 100 ton in openlucht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | met een geïnstalleerde totale drijfkracht:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36) with rooms in which rubber or rubber articles are stored. The sentence names no addressee; the operator is inferred from the third sentence of the paragraph, which names the 'exploitant', and from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not make wall or ceiling coverings in rooms where rubber or rubber articles are stored of easily flammable materials or of materials that give off toxic gases in a fire.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). The rule concerns rooms in which rubber or rubber articles are stored; such storage is classified on its own as subrubric 36.4 above 10 tonnes in a room or 100 tonnes in the open air, except stores of rubric 48 (annex 1, version from 3 November 2026).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Besides stores (36.4), rubric 36 covers the production of synthetic rubber (36.1), tyre factories (36.2), and the manufacture and treatment of products based on elastomers with a total installed driving power of 5 kW or more (36.3). A place that reaches none of these subrubrics, such as a store of 10 tonnes or less in a room, is not a classified installation of rubric 36.","evidenceIds":["e8","e9","e10","e11","e12","e13","e4","e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The other parts of art. 5.36.0.2 § 1 are separate records: the self-extinguishing condition for porous materials (lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9) and the certificate (lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975). § 2 (electrical installations) is held in lk-5e15ae5c-27fd-4b32-bf04-beae1d834248 and lk-8e8f155e-d451-4942-ad8e-1d1913385c4b.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000076","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 1, covering ban (first sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Latest start among the quoted parts: rubric 36 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The archived text gives arts. 5.36.0.1 and 5.36.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9

- inputSha256: `6826197cdaa590a407def1232618124c0bf8d0b11831ccc47a620f64be0563a7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9","kind":"prohibition","title":"VLAREM II art. 5.36.0.2 § 1, second sentence (classified rubber installations, rubric 36): in rooms where rubber or rubber articles are stored, porous materials may be used only if they are self-extinguishing (NBN S21-203)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 1° meer dan 10 ton in een lokaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 2° meer dan 100 ton in openlucht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | met een geïnstalleerde totale drijfkracht:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36) with rooms in which rubber or rubber articles are stored. The sentence names no addressee; the operator is inferred from the third sentence of the paragraph, which names the 'exploitant', and from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not use porous materials in rooms where rubber or rubber articles are stored unless they are self-extinguishing according to standard NBN S21-203 (the category is printed as 'AO' in the archived text).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). The rule concerns rooms in which rubber or rubber articles are stored; such storage is classified on its own as subrubric 36.4 above 10 tonnes in a room or 100 tonnes in the open air, except stores of rubric 48 (annex 1, version from 3 November 2026).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Besides stores (36.4), rubric 36 covers the production of synthetic rubber (36.1), tyre factories (36.2), and the manufacture and treatment of products based on elastomers with a total installed driving power of 5 kW or more (36.3). A place that reaches none of these subrubrics, such as a store of 10 tonnes or less in a room, is not a classified installation of rubric 36.","evidenceIds":["e8","e9","e10","e11","e12","e13","e4","e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The sentence follows the ban on wall and ceiling coverings in the same paragraph and does not itself say whether it is limited to coverings.","Standard NBN S21-203 is not archived; its categories were not read.","The other parts of art. 5.36.0.2 § 1 are separate records: the covering ban (lk-9015a31a-d351-4358-b66c-825f6ded6318) and the certificate (lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975). § 2 (electrical installations) is held in lk-5e15ae5c-27fd-4b32-bf04-beae1d834248 and lk-8e8f155e-d451-4942-ad8e-1d1913385c4b.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000076","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 1, self-extinguishing condition for porous materials (second sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Latest start among the quoted parts: rubric 36 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The archived text gives arts. 5.36.0.1 and 5.36.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975

- inputSha256: `5dcb2e8c166b0e44eac74e5c5f3ed695cd3ef0d16660517324ab851bb3b6be87`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (cited), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 1, third sentence (classified rubber installations, rubric 36): the operator keeps a certificate issued by an expert, the supplier or the installer available for inspection by the supervising official","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7129ccafae14db76a2b47a44","quote":"Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 1° meer dan 10 ton in een lokaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-8c8f4a37d3cee0bcfccd9a14","versionId":"1553169","versionStart":"2026-11-03","quote":"36.4. | 2° meer dan 100 ton in openlucht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | met een geïnstalleerde totale drijfkracht:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3"}],"actor":{"text":"Operator (exploitant) of a classified rubber installation (rubric 36) with rooms in which rubber or rubber articles are stored.","evidenceIds":["e1","e2"]},"action":{"text":"Keep a certificate, issued by an expert, the supplier or the installer, available for inspection by the supervising official.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). The rule concerns rooms in which rubber or rubber articles are stored; such storage is classified on its own as subrubric 36.4 above 10 tonnes in a room or 100 tonnes in the open air, except stores of rubric 48 (annex 1, version from 3 November 2026).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},{"text":"Besides stores (36.4), rubric 36 covers the production of synthetic rubber (36.1), tyre factories (36.2), and the manufacture and treatment of products based on elastomers with a total installed driving power of 5 kW or more (36.3). A place that reaches none of these subrubrics, such as a store of 10 tonnes or less in a room, is not a classified installation of rubric 36.","evidenceIds":["e8","e9","e10","e11","e12","e13","e4","e5","e6"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The sentence does not say what the certificate must attest. It follows the sentence on porous materials in the paragraph on wall and ceiling coverings, so it appears to concern those materials; that is a reading of the context, not a stated rule.","The other parts of art. 5.36.0.2 § 1 are separate records: the covering ban (lk-9015a31a-d351-4358-b66c-825f6ded6318) and the self-extinguishing condition for porous materials (lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9). § 2 (electrical installations) is held in lk-5e15ae5c-27fd-4b32-bf04-beae1d834248 and lk-8e8f155e-d451-4942-ad8e-1d1913385c4b.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000076","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 1, certificate-keeping duty (third sentence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Latest start among the quoted parts: rubric 36 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The archived text gives arts. 5.36.0.1 and 5.36.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-19fe197a-73fa-4052-b2f2-6faf6cd24217

- inputSha256: `6cc9ce238a2f87189702573d7050887581131b2575d7f4d7b42022075fb794d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5f94ecf74dfc42f2e39a0f6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19fe197a-73fa-4052-b2f2-6faf6cd24217","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 1° (classified steam installations, rubric 39): steam equipment and its accessories are built to a code of good practice and withstand the mechanical, thermal or chemical influences of use, confirmed by a certificate from a recognised environmental expert, a competent person or the manufacturer stating that they can be used safely within the operating conditions set by the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:\n1° | 25 l tot en met 500 l"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:\n1° | 300 l tot en met 5000 l"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:\n1° | 25 l tot en met 5000 l"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"1° | 1 tot en met 100 MW | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:\n1° | 1 tot en met 50 MW"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:\n1° | 10 tot en met 200 kW"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Ensure that the equipment and its accessories are built to a code of good practice and withstand the mechanical, thermal or chemical influences they may undergo in use, and that this is confirmed by a certificate issued by an environmental expert recognised in the discipline of pressure equipment and installations (toestellen en installaties onder druk), by a competent person (bevoegd persoon) or by the manufacturer (constructeur); the certificate states unambiguously that the equipment can be used safely within the operating conditions laid down by the operator.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"Lower limits of rubric 39 (version from 3 November 2026): steam generators other than low-pressure ones from 25 l each (39.1); steam vessels from 300 l each (39.2); low-pressure steam generators from 300 l each (39.3); other heat exchangers with a secondary space from 25 l each, not those for dwellings connected to a steam distribution network (39.4); steam engines from 1 MW in total (39.5); industrial installations for producing hot water from 1 MW in total (39.6) and for transporting steam or hot water, transport pipelines excepted, from 10 kW in total (39.7). Equipment below these limits, or that is not fixed, is not classified under rubric 39.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","Only the lower limits of subrubrics 39.1 to 39.7 are stated; the classes are not.","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article names no code of good practice and does not define 'competent person'; neither was read.","The other points of art. 5.39.0.2 are separate records: the siting requirement (lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0) and the use requirement (lk-d1755266-21f6-430e-b7cc-ba24f0f50168).","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 1° (construction and certificate)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Latest start among the quoted parts: rubric 39 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.39.0.1 stands in its version from 4 October 2014. The archived text gives art. 5.39.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0

- inputSha256: `7e7be2ea3cd7b37b19f1b16423c98923124509db1b8c4b900a77885bb041c06f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5f94ecf74dfc42f2e39a0f6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 2° (classified steam installations, rubric 39): steam equipment is set up so that the danger to the neighbourhood is kept to a minimum","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:\n1° | 25 l tot en met 500 l"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:\n1° | 300 l tot en met 5000 l"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:\n1° | 25 l tot en met 5000 l"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"1° | 1 tot en met 100 MW | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:\n1° | 1 tot en met 50 MW"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:\n1° | 10 tot en met 200 kW"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Set up the steam equipment in such a way that the danger to the neighbourhood is kept to a minimum.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"Lower limits of rubric 39 (version from 3 November 2026): steam generators other than low-pressure ones from 25 l each (39.1); steam vessels from 300 l each (39.2); low-pressure steam generators from 300 l each (39.3); other heat exchangers with a secondary space from 25 l each, not those for dwellings connected to a steam distribution network (39.4); steam engines from 1 MW in total (39.5); industrial installations for producing hot water from 1 MW in total (39.6) and for transporting steam or hot water, transport pipelines excepted, from 10 kW in total (39.7). Equipment below these limits, or that is not fixed, is not classified under rubric 39.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","Only the lower limits of subrubrics 39.1 to 39.7 are stated; the classes are not.","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article sets no distance or other measure for the siting.","The other points of art. 5.39.0.2 are separate records: the construction and certificate requirement (lk-19fe197a-73fa-4052-b2f2-6faf6cd24217) and the use requirement (lk-d1755266-21f6-430e-b7cc-ba24f0f50168).","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 2° (siting)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Latest start among the quoted parts: rubric 39 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.39.0.1 stands in its version from 4 October 2014. The archived text gives art. 5.39.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d1755266-21f6-430e-b7cc-ba24f0f50168

- inputSha256: `fd298aa3eb36bb71aa03b4201944dafa8eef90f90b80bde7bee610781b8b2eff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (cited), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (context), flemish-vlarem-ii-1995/p-6d8fa7bc6ab0389cdf071752 (context), flemish-vlarem-ii-1995/p-d25580ed3c8f07b72ee4ba64 (cited), flemish-vlarem-ii-1995/p-a6e1e05f5b24ba14551f84e4 (cited), flemish-vlarem-ii-1995/p-4caf786bf97270becf1ac12d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a7b82c57e34332381c34067 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e3d8ec3d1a1e46e654697d0f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3da4e42ba44ebed6afd165d0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5f94ecf74dfc42f2e39a0f6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1755266-21f6-430e-b7cc-ba24f0f50168","kind":"obligation","title":"VLAREM II art. 5.39.0.2, 3° (classified steam installations, rubric 39): steam equipment and its accessories are used so that no danger or excessive nuisance from fumes, dust, odour, noise or vibrations arises","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0aef514b6026299a0c0026b","quote":"3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d25580ed3c8f07b72ee4ba64","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a6e1e05f5b24ba14551f84e4","versionStart":"2014-10-04","quote":"§ 2. ..."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.39. STOOMTOESTELLEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"5.39.0.2. (... - ...)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:\n1° | 25 l tot en met 500 l"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:\n1° | 300 l tot en met 5000 l"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:\n1° | 25 l tot en met 5000 l"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e3d8ec3d1a1e46e654697d0f","versionStart":"2026-11-03","quote":"39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"1° | 1 tot en met 100 MW | 2"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:\n1° | 1 tot en met 50 MW"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3da4e42ba44ebed6afd165d0","versionStart":"2026-11-03","quote":"39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:\n1° | 10 tot en met 200 kW"}],"actor":{"text":"Operator of a classified installation of rubric 39 (chapter 5.39, steam equipment). The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e3"]},"action":{"text":"Use the equipment and its accessories in such a way that no danger or excessive nuisance from fumes (uitwasemingen), dust, odour, noise or vibrations arises.","evidenceIds":["e2"]},"conditions":[{"text":"Chapter 5.39 applies to the installations of rubric 39 of the classification list (art. 5.39.0.1 § 1, version from 4 October 2014); the chapter is headed steam equipment (stoomtoestellen). § 2 of art. 5.39.0.1 is archived only as '...', so its content is unknown. Rubric 39 (annex 1, version from 3 November 2026) covers fixed steam and hot-water equipment, its terms following the royal decree of 18 October 1991 on steam equipment, in subrubrics 39.1 to 39.7, each with its own content or power thresholds.","evidenceIds":["e3","e4","e5","e7"]},{"text":"Lower limits of rubric 39 (version from 3 November 2026): steam generators other than low-pressure ones from 25 l each (39.1); steam vessels from 300 l each (39.2); low-pressure steam generators from 300 l each (39.3); other heat exchangers with a secondary space from 25 l each, not those for dwellings connected to a steam distribution network (39.4); steam engines from 1 MW in total (39.5); industrial installations for producing hot water from 1 MW in total (39.6) and for transporting steam or hot water, transport pipelines excepted, from 10 kW in total (39.7). Equipment below these limits, or that is not fixed, is not classified under rubric 39.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15"]},{"text":"The requirement applies without prejudice to the royal decree of 18 October 1991 on steam equipment with regard to occupational safety.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.39.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. So the start of the article itself is not recorded; legalValidity gives the day from which all quoted parts are proven to apply together.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.39.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Art. 5.39.0.1 § 2 (version from 4 October 2014) is archived only as '...'; a possible exclusion or limit of the chapter scope is unknown.","Only the lower limits of subrubrics 39.1 to 39.7 are stated; the classes are not.","The royal decree of 18 October 1991 on steam equipment, to which art. 5.39.0.2 and rubric 39 refer, is not archived; its content and current status are unknown.","The article sets no limit value; 'excessive nuisance' is not defined in it.","The other points of art. 5.39.0.2 are separate records: the construction and certificate requirement (lk-19fe197a-73fa-4052-b2f2-6faf6cd24217) and the siting requirement (lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0).","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000077","evidenceIds":["e1"],"note":"Atomic successor: art. 5.39.0.2, point 3° (use)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e3","e8","e9","e10","e11","e12","e13","e14","e15"],"note":"Latest start among the quoted parts: rubric 39 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. The scope article 5.39.0.1 stands in its version from 4 October 2014. The archived text gives art. 5.39.0.2 no start date. There, articles amended after 2005 carry a dated version, so this wording appears to be older. That is an inference, not a recorded date. For the main rule the date is therefore later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20

- inputSha256: `f4ea4f63e2b1a91bd07fccfd29a4e78d9136da715975b4fd345164393fcf9eff`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (cited), flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-cf1c83f46003809e659f3c55 (context), flemish-vlarem-ii-1995/p-f401d51052aba3bdf5c5faac (cited), flemish-vlarem-ii-1995/p-97b518794857b1f03b30c4d3 (context), flemish-vlarem-ii-1995/p-10a22a0672646e788f6c412d (context), flemish-vlarem-ii-1995/p-92258e43f5ff47c7fb951c34 (cited), flemish-vlarem-ii-1995/p-2e0849718f2fbe97451bcd28 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20","kind":"obligation","title":"VLAREM II art. 5.53.6.1.5 (construction dewatering): the required groundwater lowering is not kept longer than needed for the project phase; if the project is idle for more than four weeks through unforeseen circumstances, the dewatering is adjusted on the basis of an action plan approved by an expert and kept available for the supervisor, without prejudice to art. 6 of the Environmental Permit Decree of 25 April 2014","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"ART 5.53.6.1.5. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f401d51052aba3bdf5c5faac","versionStart":"2025-04-08","quote":"ART 6.9.1.4. (vanaf 2025-04-08)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-92258e43f5ff47c7fb951c34","versionStart":"2025-04-08","quote":"§4. De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.\nDe bemaling mag nooit langer dan veertien dagen actief zijn. De exploitant neemt de vereiste maatregelen naar stabiliteit van de uitgraving en aanwezige constructies om de bemaling altijd te kunnen stopzetten na veertien dagen."},{"id":"e12","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-29bbad36c11baa6c20d044f3","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e13","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60"},{"id":"e14","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"8 april 2025"}],"actor":{"text":"Operator of a dewatering of subrubric 53.2 (dewatering technically necessary for carrying out works or laying utilities), to which subsection 5.53.6.1 applies (art. 5.53.6.1.1). The article is worded passively and names no party.","evidenceIds":["e1","e3","e5"]},"action":{"text":"(1) At all times, keeps the required lowering of the groundwater level no longer than needed for the phase the project for which the dewatering was installed is in (first paragraph). (2) Only in the case of the condition below, adjusts the dewatering judiciously on the basis of an action plan approved by an expert, and keeps that action plan available to the supervisor (second paragraph).","evidenceIds":["e3","e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for carrying out works or laying utilities (annex 1, version from 3 November 2026).","evidenceIds":["e1","e5"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, must be considered as a whole under the definition of environmental-technical unit (art. 1.1.2), not the flow of a single extraction, pump or well.","evidenceIds":["e8"]},{"text":"Trigger for limb (2) only: the project for which the dewatering is needed lies idle for more than four weeks through unforeseen circumstances. Limb (1) does not depend on this condition.","evidenceIds":["e4"]}],"exceptions":[{"text":"Not classified, so outside subrubric 53.2, when located outside protection zone type III: a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out for an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up (annex 1, rubric 53, exception d, version from 3 November 2026). These flow limits are not counted per extraction: the flows of all groundwater extractions that belong to one environmental-technical unit are added together. Several dewaterings in one unit that each stay below a limit but together exceed it are therefore not exempt.","evidenceIds":["e6","e7","e8"]},{"text":"A dewatering that is not classified is not free of limits. Art. 6.9.1.4, § 4 (version from 8 April 2025) also forbids keeping the lowering longer than the project phase needs, and adds that the dewatering may never be active for longer than fourteen days. That paragraph has no rule on an action plan during a standstill.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Limb (2) threshold: an unforeseen standstill of more than four weeks; exactly four weeks does not trigger it.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995): art. 5.53.6.1.5 is shown in its version 'vanaf 2025-04-08'. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-d352e3741225042b87b71233) shows the same text in that version. The Belgian Official Gazette text was not compared.","Subrubric 53.2 was read in annex 1 to VLAREM II, rubrics 46-56, version from 3 November 2026 (flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03); the archived later version from 26 September 2027 has the same rubric 53 exception text and the same subrubric 53.2 description. The classes of subrubric 53.2 depend on the net pumped volume, the daily volume and the drawdown; they are not restated here.","The second paragraph is without prejudice to art. 6 of the Environmental Permit Decree of 25 April 2014. In the archived Codex copy of that decree (flemish-permit-decree-2014, version from 3 November 2020, p-a988ff2ba70d9badaf727b30), art. 6 forbids carrying out or operating a project subject to a permit duty without a prior environmental permit, or a project subject to a notification duty without a prior express or tacit acknowledgement. The expert-approved action plan is neither a permit nor an acknowledgement and does not replace one.","Which experts qualify ('een deskundige') is not defined in this passage.","Flie's planning data could flag a long standstill to the office as a reminder; it cannot decide whether the circumstances were unforeseen.","Whether several dewaterings on or around a site form one environmental-technical unit depends on the facts and is not decided here; the definition in art. 1.1.2 is not quoted. Art. 6.9.1.4 is quoted here only to show what applies outside subrubric 53.2; its §§ 1 to 3 are not stated here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e5","e6","e7","e8","e10","e12","e13","e14"],"note":"Latest start among the quoted parts: rubric 53 of the classification list is archived in the version from 3 November 2026. Later than strictly necessary: arts. 5.53.6.1.1, 5.53.6.1.5 and 6.9.1.4 apply in this wording from 8 April 2025, and so does exception d of rubric 53 (art. 55, 6° of the Flemish decree of 21 June 2024, with the start set by the ministerial decree of 30 September 2024). The introduction on the total capacity of all extractions is only proven in the archive from 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of rubric 53 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c

- inputSha256: `b8c08e31f72e0d056bc893909155b4cf849431b2bccfdee56351b5584465df64`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context), flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (cited), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c","kind":"obligation","title":"VLAREM II art. 5.53.6.1.6 (classified construction dewatering of subrubric 53.2, version from 8 April 2025; not for installations started or filters switched on before 1 July 2025): unless the permit states otherwise, the dewatering water is sampled and analysed by a VLAREL-recognised water laboratory after installing and clearing filters or extraction points on, or less than 20 m from, a parcel that is risk land, had a decree soil investigation, had a damage incident or is under groundwater-use restrictions; sampling is at the outlet of the installation, which may only be put into use once the results are available; the parameters depend on the ground for the analysis; exempt if representative piezometer analyses of at most three years before the construction of the dewatering exist","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"ART 5.53.6.1.6. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:\n1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.\nDe bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:\n1° pH, geleidbaarheid en temperatuur;\n2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);\n3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;\n4° minerale olie;\n5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;\n6° vinylchloride."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f054f2a5d17fb7103ac511b","versionStart":"2025-04-08","quote":"De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek."}],"actor":{"text":"Operator of a classified construction dewatering (subrubric 53.2) with a filter or extraction point on or less than 20 m from a parcel with one of the four listed soil or groundwater characteristics. The article is worded passively and names no operator.","evidenceIds":["e1","e3"]},"action":{"text":"Has the dewatering water sampled and analysed by a recognised laboratory and does not start the installation before the results are available.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to subrubric 53.2: dewatering technically necessary for carrying out works or laying utilities, including returning the water to the ground and useful use of up to 5000 m³ a year (art. 5.53.6.1.1; annex 1, version from 3 November 2026).","evidenceIds":["e1","e13"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, must be considered as a whole under the definition of environmental-technical unit (art. 1.1.2), not the flow of a single extraction, pump or well.","evidenceIds":["e10"]},{"text":"Filters or extraction points lie wholly or partly on, or less than 20 m from, a parcel that is risk land under the Soil Decree (unless the soil investigation for that activity was done), had a decree soil investigation, had a damage incident, or is under government restrictions on groundwater use for pollution.","evidenceIds":["e3"]},{"text":"Sampling at the point where the water leaves the installation, including sand filter, aeration or settling tank.","evidenceIds":["e4"]},{"text":"A new sampling is needed when an extra qualifying filter more than 20 m from an already analysed one is switched on; it need not wait for the result.","evidenceIds":["e5"]}],"exceptions":[{"text":"Not classified, so outside subrubric 53.2, when located outside protection zone type III: a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out for an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up (annex 1, rubric 53, exception d). These flow limits are not counted per extraction: the flows of all extractions that belong to one environmental-technical unit are added together.","evidenceIds":["e11","e12","e10"]},{"text":"The environmental permit for operating the classified installation may provide otherwise.","evidenceIds":["e3"]},{"text":"Not applicable if, at most three years before the start of the construction of the dewatering, a recognised water laboratory analysed the parameters required by the fifth and sixth paragraphs on representative piezometers: within 20 m of the installation and with a filter at a comparable depth.","evidenceIds":["e7"]},{"text":"Not applicable to installations started (first to third subparagraphs) or filters switched on (other subparagraphs) before 1 July 2025.","evidenceIds":["e8"]}],"timing":[{"text":"Before putting the installation into use; analyses made more than three years before the start of the construction of the dewatering do not qualify for the exemption.","evidenceIds":["e4","e7"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Minimum parameters for risk land, parcels with a decree soil investigation and parcels with a damage incident: pH, conductivity and temperature; lead, zinc, cadmium, copper, nickel, arsenic, mercury, chromium 3+; benzene, toluene, ethylbenzene, xylene; mineral oil; eleven listed volatile chlorinated hydrocarbons; vinyl chloride. For parcels under groundwater-use restrictions: the pollutants for which the restrictions were announced. Other parameters may be added if the preliminary investigation shows that they are relevant.","evidenceIds":["e6","e9","e14"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.6 is shown in its version from 8 April 2025, also in the archived copy with the versions in force on 13 December 2026. Later amendments and the Belgian Official Gazette text were not checked.","Whether several dewaterings on or around a site form one environmental-technical unit depends on the facts and is not decided here. Dewatering that is not classified has its own rules in arts. 6.9.1.4 and 6.2.2.1.2 § 5, which are not stated here. The permit or notification for the site was not read.","The 'damage incident' criterion cites a 'VLAREBO-besluit van 27 oktober 2006', which appears to be the Soil Decree date; the reference is reproduced as written.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e12","e13","e1","e2","e8"],"note":"Latest start among the quoted parts: rubric 53 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Later than strictly necessary: arts. 5.53.6.1.1 and 5.53.6.1.6 stand in their versions from 8 April 2025, and the duties reach only installations started, and filters switched on, from 1 July 2025 (last paragraph)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-63fb698c-da21-4678-a46c-2ede884c6efd

- inputSha256: `3334f0e006bb57ef2e270a6742b6a6cae8cd2aed4a5c3950e5b16577c085b513`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63fb698c-da21-4678-a46c-2ede884c6efd","kind":"obligation","title":"VLAREM II art. 5.55.1.2, first paragraph, first and second sentences (chapter 5.55, borings of rubric 55, version from 6 October 2024): the boring is carried out according to the rules of good workmanship in the code of good practice for drilling, operating and closing groundwater wells of annex 5.53.1, and any pollution of the groundwater is avoided during construction and operation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"ART. 5.55.1.1. (vanaf 2012-03-31)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified boring of rubric 55, and the company that carries out the boring. The article names no addressee; both are inferred.","evidenceIds":["e2","e4"]},"action":{"text":"Carries out the boring according to the rules of good workmanship in the code of good practice of annex 5.53.1 and avoids any pollution of the groundwater, both during construction and during operation.","evidenceIds":["e4"]},"conditions":[{"text":"Chapter 5.55 applies to the installations of rubric 55 (borings) of the classification list (art. 5.55.1.1, first paragraph, version from 31 March 2012).","evidenceIds":["e2","e3"]},{"text":"Rubric 55 covers vertical borings other than those of rubrics 52, 53, 54 and 55.3 (55.1), borings from a depth of 500 m that are not classified in rubric 53.6.3 (55.2), and borings for the storage of nuclear waste from a depth of 100 m (55.3) (annex 1, version from 3 November 2026). A boring for a groundwater extraction of rubric 53 is therefore not a boring of rubric 55.1.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not classified under rubric 55.1, so outside chapter 5.55: borings for monitoring wells for soil and groundwater analyses or to meet environmental conditions, borings to meet legal obligations, foundation borings, and geotechnical borings for ground stability up to 2.5 m below ground level. Outside protection zone type III also: deeper geotechnical borings for ground stability, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies. Art. 6.9.1.1 imposes the same code of good practice on borings that are not classified, so this is no exemption from the code. The sentence on avoiding all groundwater pollution is not repeated there.","evidenceIds":["e5","e8","e9"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…): art. 5.55.1.2 in its version from 6 October 2024 and art. 5.55.1.1 in its version from 31 March 2012; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read.","The article names no addressee; the actor is inferred from chapter 5.55 (operator of the classified installation) and from the activity (the drilling company). Art. 5.55.1.1, second paragraph (ban on such installations deeper than 2.5 m in protection zones type I or II) was read and is not claimed here. Non-classified borings follow arts. 6.9.1.1 and 6.9.1.2 instead.","Annex 5.53.1 is only partly archived as text (chapters 3 to 5 inside the amendment list of the consolidation); its full content was not compared. The parallel rule for non-classified borings is lk-1eae5233-c357-4937-8091-eec7f4db8996 (art. 6.9.1.1).","The other rules of art. 5.55.1.2 are the separate records lk-7535fbb8-0f35-422e-98fe-82fa10096346 (recognised drilling company), lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c (top seal), lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214 (aquifer connection ban).","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d","evidenceIds":["e4"],"note":"Atomic successor: art. 5.55.1.2, first paragraph, first and second sentences (code of good practice, no groundwater pollution)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e3"],"note":"Latest start among the quoted parts: rubric 55 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Art. 5.55.1.2 itself stands in its version from 6 October 2024 and the scope article 5.55.1.1 in that from 31 March 2012, so for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7535fbb8-0f35-422e-98fe-82fa10096346

- inputSha256: `39f52da63045c55fcc7d319cdcda8b8d695bc866f567000b99f9a1079626b768`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7535fbb8-0f35-422e-98fe-82fa10096346","kind":"obligation","title":"VLAREM II art. 5.55.1.2, first paragraph, third sentence (chapter 5.55, borings of rubric 55, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the construction in a borehole and taking a boring out of service may only be done by a drilling company recognised under VLAREL for the relevant discipline of its art. 6, 7°, a), unless the activity is excluded from the scope of a drilling company under that provision (Soil Decree borings, foundation borings, drainage, hand borings and horizontal borings not subject to a permit)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"ART. 5.55.1.1. (vanaf 2012-03-31)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"}],"actor":{"text":"Whoever has a classified boring of rubric 55 carried out, its borehole construction built or changed, or the boring taken out of service; the work itself may only be done by a recognised drilling company. The article does not name who must ensure this.","evidenceIds":["e2","e4"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e4"]},"conditions":[{"text":"Chapter 5.55 applies to the installations of rubric 55 (borings) of the classification list (art. 5.55.1.1, first paragraph, version from 31 March 2012).","evidenceIds":["e2","e3"]},{"text":"Rubric 55 covers vertical borings other than those of rubrics 52, 53, 54 and 55.3 (55.1), borings from a depth of 500 m that are not classified in rubric 53.6.3 (55.2), and borings for the storage of nuclear waste from a depth of 100 m (55.3) (annex 1, version from 3 November 2026). A boring for a groundwater extraction of rubric 53 is therefore not a boring of rubric 55.1.","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Does not apply to an activity excluded from the scope of a drilling company under VLAREL art. 6, 7°, a): in the archived VLAREL (version from 11 December 2026 to 31 December 2026; the version from 1 January 2027, p-ae87c213ab2f86a7df251f40, has the same wording) these are borings carried out under the Soil Decree and its implementing decrees, foundation borings, drainage, hand borings and horizontal borings in so far as these are not subject to a permit.","evidenceIds":["e4","e5","e11"]},{"text":"Not classified under rubric 55.1, so outside chapter 5.55: borings for monitoring wells for soil and groundwater analyses or to meet environmental conditions, borings to meet legal obligations, foundation borings, and geotechnical borings for ground stability up to 2.5 m below ground level. Outside protection zone type III also: deeper geotechnical borings for ground stability, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies. Art. 6.9.1.1 reserves borings that are not classified to a recognised drilling company as well, with the same exclusions, so this is no exemption in substance.","evidenceIds":["e6","e9","e10"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…): art. 5.55.1.2 in its version from 6 October 2024 and art. 5.55.1.1 in its version from 31 March 2012; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read.","The article names no addressee; the actor is inferred from chapter 5.55 (operator of the classified installation) and from the activity (the drilling company). Art. 5.55.1.1, second paragraph (ban on such installations deeper than 2.5 m in protection zones type I or II) was read and is not claimed here. Non-classified borings follow arts. 6.9.1.1 and 6.9.1.2 instead.","VLAREL art. 6, 7°, a) lists the drilling-company disciplines (dewatering, other groundwater extractions, stability and geotechnical borings, vertical borings, other borings); they are recorded in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b. Whether horizontal borings are the only borings that the words 'voor zover die niet vergunningsplichtig zijn' qualify is not stated. The parallel rule for non-classified borings is lk-c13acc08-3737-4e12-88ab-5babd6f4b188 (art. 6.9.1.1); the annex 5.53.1 rule for geotechnical borings is lk-13ad73d3-237a-4805-87bd-f5a3e969304b.","The other rules of art. 5.55.1.2 are the separate records lk-63fb698c-da21-4678-a46c-2ede884c6efd (good practice), lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c (top seal), lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214 (aquifer connection ban).","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d","evidenceIds":["e4"],"note":"Atomic successor: art. 5.55.1.2, first paragraph, third sentence (recognised drilling company)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-11","evidenceIds":["e5","e11","e6","e1","e3"],"note":"Latest start among the quoted parts: the exclusions of VLAREL art. 6, 7°, a) are quoted from the version of 11 to 31 December 2026. Rubric 55 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Art. 5.55.1.2 itself stands in its version from 6 October 2024 and the scope article 5.55.1.1 in that from 31 March 2012, so for the main rule the date is later than strictly necessary. The date of 1 January 2015 in the article is the original start of the reservation to recognised companies."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted VLAREL version ends on 31 December 2026, but the archived version from 1 January 2027 repeats the quoted words. The quoted version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c

- inputSha256: `7aa9292aaf0e6c19235fbbfb4b362609aa940fd8a2bdef244c3e0fdb57691640`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c","kind":"obligation","title":"VLAREM II art. 5.55.1.2, second paragraph (chapter 5.55, borings of rubric 55, version from 6 October 2024): the borehole is sealed at the top to prevent pollution of the aquifers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"ART. 5.55.1.1. (vanaf 2012-03-31)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht."}],"actor":{"text":"Operator of a classified boring of rubric 55, and the company that drills or builds it. The article names no addressee; both are inferred.","evidenceIds":["e2","e4"]},"action":{"text":"Seals the borehole at the top to prevent pollution of the aquifers.","evidenceIds":["e4"]},"conditions":[{"text":"Chapter 5.55 applies to the installations of rubric 55 (borings) of the classification list (art. 5.55.1.1, first paragraph, version from 31 March 2012).","evidenceIds":["e2","e3"]},{"text":"Rubric 55 covers vertical borings other than those of rubrics 52, 53, 54 and 55.3 (55.1), borings from a depth of 500 m that are not classified in rubric 53.6.3 (55.2), and borings for the storage of nuclear waste from a depth of 100 m (55.3) (annex 1, version from 3 November 2026). A boring for a groundwater extraction of rubric 53 is therefore not a boring of rubric 55.1.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not classified under rubric 55.1, so outside chapter 5.55: borings for monitoring wells for soil and groundwater analyses or to meet environmental conditions, borings to meet legal obligations, foundation borings, and geotechnical borings for ground stability up to 2.5 m below ground level. Outside protection zone type III also: deeper geotechnical borings for ground stability, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies. Art. 6.9.1.2 imposes the same seal on borings that are not classified, so this is no exemption in substance.","evidenceIds":["e5","e8","e9"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…): art. 5.55.1.2 in its version from 6 October 2024 and art. 5.55.1.1 in its version from 31 March 2012; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read.","The article names no addressee; the actor is inferred from chapter 5.55 (operator of the classified installation) and from the activity (the drilling company). Art. 5.55.1.1, second paragraph (ban on such installations deeper than 2.5 m in protection zones type I or II) was read and is not claimed here. Non-classified borings follow arts. 6.9.1.1 and 6.9.1.2 instead.","The parallel rule for non-classified borings is lk-a68ef47a-b686-4444-8550-3d3484e6b414 (art. 6.9.1.2).","The other rules of art. 5.55.1.2 are the separate records lk-63fb698c-da21-4678-a46c-2ede884c6efd (good practice), lk-7535fbb8-0f35-422e-98fe-82fa10096346 (recognised drilling company), lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214 (aquifer connection ban).","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d","evidenceIds":["e4"],"note":"Atomic successor: art. 5.55.1.2, second paragraph (sealing the top)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e3"],"note":"Latest start among the quoted parts: rubric 55 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Art. 5.55.1.2 itself stands in its version from 6 October 2024 and the scope article 5.55.1.1 in that from 31 March 2012, so for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214

- inputSha256: `51e30ede3a45c0828f3565900e5cd6c0158d9351760883d43cdd0fe748b55f64`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-9d87b1d3bdb3d85ebd6f1ecc (context), flemish-vlarem-ii-1995/p-b006366cb1108faae43652c3 (cited), flemish-vlarem-ii-1995/p-f23aefc5662f85a6e11b0703 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214","kind":"prohibition","title":"VLAREM II art. 5.55.1.2, third paragraph (chapter 5.55, borings of rubric 55, version from 6 October 2024): different aquifers may not be connected with each other; in particular clay plugs are placed at the level of the separating layers or the space at those layers is cemented","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b006366cb1108faae43652c3","versionStart":"2012-03-31","quote":"ART. 5.55.1.1. (vanaf 2012-03-31)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."}],"actor":{"text":"Operator of a classified boring of rubric 55, and the company that drills or builds it. The article names no addressee; both are inferred.","evidenceIds":["e2","e4"]},"action":{"text":"Does not bring different aquifers into connection with each other; in particular places clay plugs at the level of the separating layers or cements the space at the level of the separating layers.","evidenceIds":["e4"]},"conditions":[{"text":"Chapter 5.55 applies to the installations of rubric 55 (borings) of the classification list (art. 5.55.1.1, first paragraph, version from 31 March 2012).","evidenceIds":["e2","e3"]},{"text":"Rubric 55 covers vertical borings other than those of rubrics 52, 53, 54 and 55.3 (55.1), borings from a depth of 500 m that are not classified in rubric 53.6.3 (55.2), and borings for the storage of nuclear waste from a depth of 100 m (55.3) (annex 1, version from 3 November 2026). A boring for a groundwater extraction of rubric 53 is therefore not a boring of rubric 55.1.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not classified under rubric 55.1, so outside chapter 5.55: borings for monitoring wells for soil and groundwater analyses or to meet environmental conditions, borings to meet legal obligations, foundation borings, and geotechnical borings for ground stability up to 2.5 m below ground level. Outside protection zone type III also: deeper geotechnical borings for ground stability, and borings for borehole thermal energy storage no deeper than the depth criterion on the map of annex 2quinquies. Art. 6.9.1.2 also bans connecting aquifers for borings that are not classified, so this is no exemption in substance.","evidenceIds":["e5","e8","e9"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…): art. 5.55.1.2 in its version from 6 October 2024 and art. 5.55.1.1 in its version from 31 March 2012; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists the same versions as current with the same wording. The Belgian Official Gazette text was not read.","The article names no addressee; the actor is inferred from chapter 5.55 (operator of the classified installation) and from the activity (the drilling company). Art. 5.55.1.1, second paragraph (ban on such installations deeper than 2.5 m in protection zones type I or II) was read and is not claimed here. Non-classified borings follow arts. 6.9.1.1 and 6.9.1.2 instead.","'Inzonderheid' presents the clay plugs or cementing as the particular means; whether other means satisfy the ban is not stated. The parallel rules for non-classified borings are lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f and lk-52f0c7f1-9955-4fc7-9b24-14893652ffce (art. 6.9.1.2).","The other rules of art. 5.55.1.2 are the separate records lk-63fb698c-da21-4678-a46c-2ede884c6efd (good practice), lk-7535fbb8-0f35-422e-98fe-82fa10096346 (recognised drilling company), lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c (top seal).","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d","evidenceIds":["e4"],"note":"Atomic successor: art. 5.55.1.2, third paragraph (aquifer connection ban)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e3"],"note":"Latest start among the quoted parts: rubric 55 of the classification list (annex 1 of VLAREM II) is archived in its version from 3 November 2026. Art. 5.55.1.2 itself stands in its version from 6 October 2024 and the scope article 5.55.1.1 in that from 31 March 2012, so for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"The quoted version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted parts; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

### flemish-vlarem-ii-1995 p-6b41eed069b5a47e27bb2daf (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.4.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de rubrieken 4 en 21 van de indelingslijst, zoals nader gepreciseerd in de hierna volgende afdelingen. De bepalingen van dit hoofdstuk zijn niet van toepassing op de drooginstallaties die een integrerend deel uitmaken van de spuitcabine met als enig doel het drogingsproces te activeren en waarvan de objecttemperatuur de 100°C niet overschrijdt.
```

### flemish-vlarem-ii-1995 p-337827fe9dae6d188f07784f (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.2.5.4.6. (vanaf )
[... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004)]
```

### flemish-vlarem-ii-1995 p-01029e15d16140f16eb77eac (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtingen bedoeld in rubriek 3 van de inde­lings­lijst.
```

### flemish-vlarem-ii-1995 p-be04d3b20dba75e729fa86ff (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
ART. 5.3.1.1. (vanaf )
Onverminderd de algemene lozings­voor­waarden voor lozing van afvalwater in de open­bare riolering en kunstmatige afvoerwe­gen voor hemelwa­ter, bepaald in de hoofdstukken 4.2. en 7.2., zijn voor de lozin­gen van stedelijk afvalwater via een opvang­sys­teem dat niet is aangesloten op een afval­waterbe­hande­lingsin­stallatie, geen specifieke emis­siegrens­waarden van toe­passing.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66200e048a640e2254cbcc43 (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-77c33c10ba9f06c961dc6a53 (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
5.3.1.4.
5.3.1.4. (01/06/2012 - ...)
Afdeling 5.3.2. Bedrijfsafvalwaters
5.3.2.1.
5.3.2.2.
5.3.2.2. (... - ...)
5.3.2.3.
5.3.2.3. (01/06/2012 - ...)
5.3.2.4.
5.3.2.4. (26/11/2022 - ...)
HOOFDSTUK 5.4. BEDEKKINGSMIDDELEN (VERVEN, VERNISSEN, INKTEN, EMAILS, METAALPOEDERS EN ANALOGE PRODUKTEN, AFBIJT- EN BEITSMIDDELEN), KLEURSTOFFEN EN PIGMENTEN
Afdeling 5.4.1. Algemene bepalingen
5.4.1.1.
5.4.1.1. (... - ...)
5.4.1.2.
5.4.1.2. (05/09/2016 - ...)
5.4.1.3.
5.4.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ee58551e5493dd62c3d3d24c (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
5.4.1.4.
5.4.1.4. (20/09/2013 - ...)
5.4.1.5.
5.4.1.5. (23/02/2017 - ...)
5.4.1.6.
5.4.1.6. (01/06/2015 - ...)
5.4.1.7.
5.4.1.7. (01/06/2015 - ...)
Afdeling 5.4.2. Produktie van lak, verf, drukinkten, kleur¬stof¬fen en/of pigmenten
5.4.2.1.
5.4.2.1. (... - ...)
5.4.2.2.
5.4.2.2. (01/06/2015 - ...)
5.4.2.3.
5.4.2.3. (05/09/2016 - ...)
5.4.2.3bis.
5.4.2.3bis. (23/02/2017 - ...)
5.4.2.4.
5.4.2.4. (... - ...)
5.4.2.5.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c405b5bbe2091de542d5b089 (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
De begrippen en definities, vermeld in artikel 1.1.3, § 2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de definities, vermeld in artikel 2 van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer zijn ook van toepassing op dit besluit.
ALGEMEEN
- "estuarium": het overgangsgebied aan de monding van een rivier, tussen zoet water en kustwateren;
- "hemelwater": verzamelnaam voor regen, sneeuw en hagel, met inbegrip van dooiwater;
- "bemalingswater": opgepompt grond- en bodemwater bij een bemaling;
- "bodemwater": het water aanwezig in de onverzadigde zone tussen het aardoppervlak en de grondwatertafel;
- "lozing van afvalwater": de emissie van afvalwater door daartoe bestemde afvoerkanalen;
- "gewone oppervlaktewateren": alle oppervlaktewateren met uitzondering van de kunstmatige afvoerwegen voor hemelwater en de openluchtgreppels, behorend tot de openbare riolering;
- "openbare riolering": het geheel van openbare leidingen en openluchtgreppels bestemd voor het opvangen en transporteren van afvalwater;
- "gescheiden riolering": een dubbel stelsel van leidingen of openluchtgreppels waarvan het ene stelsel bestemd is voor het opvangen en transporteren van afvalwater en het andere stelsel bestemd is voor de afvoer van hemelwater;
- "collector(en)": de bovengemeentelijke openbare leidingen die bestemd zijn om de openbare riolering te verbinden met een openbare afvalwaterzuiveringsinstallatie en die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "openbare afvalwaterzuiveringsinstallatie": een openbare installatie waarin afvalwater wordt gezuiverd; hiermee worden gelijkgesteld de installaties die beheerd worden door de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap;
- "kunstmatige afvoerweg voor hemelwater": de greppels, grachten, duikers en leidingen bestemd voor het afvoeren van hemelwater, bodemwater, grondwater, bemalingswater en desgevallend ook afvalwater, behandeld conform de van toepassing zijnde wetgeving;
- "'individuele voorbehandelingsinstallatie' : septische putten of gelijkaardige inrichtingen voor de behandeling van huishoudelijk afvalwater ter verwijdering van vetstoffen, bezinkbare en drijvende stoffen;
- "septisch materiaal: bijzondere afvalstoffen afkomstig van septische putten resulterend uit bezinkingsprocessen en biologische omzettingsprocessen;
- "eutrofiëring": aanrijking van het oppervlaktewater door voedingsstoffen, vooral stikstof- en fosforverbindingen, die leidt tot een versnelde groei van algen en hogere plantaardige levensvormen met als gevolg een ongewenste verstoring van het evenwicht tussen de verschillende in het water aanwezige organismen en verslechtering van de waterkwaliteit;
- "sanering" :
het ondernemen van alle acties nodig voor de organisatie en de uitvoering van het opvangen, transporteren, collecteren en zuiveren van afvalwater;
- "het centrale gebied" :
het deel van het gemeentelijke grondgebied dat geheel of gedeeltelijk deel uitmaakt van een of meer agglomeraties;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-dd125486a7d3556d02415b21 (cited by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
- "het buitengebied" :
het deel van het gemeentelijke grondgebied dat niet binnen het centrale gebied ligt;
- "het collectief geoptimaliseerde buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die reeds gerealiseerd is;
- "het collectief te optimaliseren buitengebied" :
het deel van het buitengebied waar om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor collectieve inzameling en zuivering en waar die nog te realiseren is
- "het individueel te optimaliseren buitengebied" :
het deel van het buitengebied waar, om de bestaande sanering van het afvalwater te optimaliseren, gekozen is voor individuele afvalwaterzuivering en waar voor de burger overeenkomstig dit besluit een individuele zuiveringsplicht geldt;
- "het gemeentelijk zoneringsplan" :
het plan dat voor een gemeente een onderscheid maakt tussen de gebieden met collectieve sanering en de gebieden met individuele sanering. In het centrale gebied werd reeds in collectieve sanering voorzien;
- "het uitvoeringsplan" :
het plan dat de uitvoering en de timing van de projecten regelt met betrekking tot de gemeentelijke en de bovengemeentelijke saneringsverplichting, evenals de noodzakelijke afstemming van de projecten;
- "individuele behandelingsinstallatie voor afvalwater" of IBA :
een lekvrije installatie die huishoudelijk afvalwater behandelt tot de vooropgestelde normen;
- "afvalwater" : het verontreinigde water waarvan men zich ontdoet, zich moet ontdoen of de intentie heeft zich van te ontdoen, met uitzondering van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, en water afkomstig van een drainering;
- "hemelwater dat niet in aanraking is geweest met verontreinigende stoffen”: hemelwater afkomstig van:
1° dakoppervlakken en parkeerplaatsen, opstijg-, start-, landingsbanen of -plaatsen en taxiwegen, omlopen voor motorvoertuigen, wandel- en fietspaden;
2° andere verharde oppervlakken die niet behoren tot een ingedeelde inrichting of activiteit;
3° andere verharde oppervlakken die behoren tot een ingedeelde inrichting of activiteit, als er op die oppervlakken geen verontreinigende stoffen terechtkomen ingevolge de activiteiten van die ingedeelde inrichting of activiteit.
- "bedrijfsafvalwater" : alle afvalwater dat niet voldoet aan de bepalingen van huishoudelijk afvalwater, koelwater of bemalingswater;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-82eff6ac6394d0cc9800c120 (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
- "huishoudelijk afvalwater" : afvalwater dat alleen bestaat uit het water dat afkomstig is van :
1° normale huishoudelijke activiteiten;
2° sanitaire installaties;
3° keukens;
4° het reinigen van gebouwen, zoals woningen, kantoren, plaatsen waar groot- of kleinhandel wordt gedreven, zalen voor vertoningen, kazernen, kampeerterreinen, gevangenissen, onderwijsinrichtingen met of zonder internaat, zwembaden, hotels, restaurants, drankgelegenheden, kapsalons;
5° wassalons, waar de toestellen uitsluitend door het cliënteel zelf worden bediend.
Afvalwaterstromen van verzorgingsinstellingen die voldoen aan de voorwaarden, vermeld in artikel 5.49.0.4, worden voor de toepassing van dit besluit gelijkgesteld met huishoudelijk afvalwater;
- "koelwater" : het water dat in de nijverheid voor afkoeling gebruikt wordt en dat niet in aanraking is gekomen met af te koelen stoffen of met andere verontreinigende stoffen;
- "grondwater" : al het water dat zich onder het bodemoppervlak in de verzadigde zone bevindt en dat in direct contact met bodem of ondergrond staat;
- "gevaarlijke stoffen" : met toepassing van artikel 1.4.1.2, § 5, en bijlage 2 van dit besluit, afdeling 2.4.3, 4.2.2, 4.2.3, 4.2.5 en 4.3.1, artikel 2.3.6.1, 5.3.2.4, § 7, artikel 3 van bijlage 2.3.1 en bijlage 5.3.2, 21 van dit besluit, de toxische, persistente en bioaccumuleerbare stoffen of groepen van stoffen en andere stoffen of groepen van stoffen die aanleiding geven tot evenveel bezorgdheid;
- "ontvangend waterlichaam" : oppervlaktewater, grondwater en overgangswater als vermeld in artikel 1.1.3, § 2, 3°, 4° en 11°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
- "prioritaire stoffen" : de stoffen die conform artikel 1.1.3, § 2, 20°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 zijn opgesomd in lijst III van bijlage 2C bij dit besluit. Tot die stoffen behoren prioritaire gevaarlijke stoffen waarvoor maatregelen moeten worden getroffen conform artikel 1.2.2, eerste lid, 2°, van het voormelde decreet;
- "verontreinigende stoffen" : iedere stof die tot verontreiniging kan leiden, als vermeld in bijlage 2A, die bij dit besluit is gevoegd;
- “directe lozing in grondwater: de inleiding in het grondwater zonder doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “indirecte lozing in grondwater: de inleiding in het grondwater na doorsijpeling door bodem of ondergrond van stoffen als vermeld in bijlage 2B, die bij dit besluit is gevoegd, in een zodanige hoeveelheid en concentratie dat er potentieel een gevaar is voor de verontreiniging van het ontvangende grondwater, op een andere wijze dan via irrigatie, de kunstmatige aanvulling van grondwater of het weer in de ondergrond brengen van bemalingswater;
- “potentieel verontreinigd bemalingswater: bemalingswater dat is opgepompt op een locatie waar verontreinigende stoffen potentieel in het grondwater aanwezig zijn. Daaronder wordt verstaan:
bemalingswater dat afkomstig is van een of meer filters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan twintig meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het Bodemdecreet van 27 oktober 2006;
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-7016b71a-2f4a-42a2-af92-000000000014)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-77af8bae1566e4b42304d689 (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.3.9. (vanaf )
Maatregelen tegen lawaai
Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren.
```

### flemish-vlarem-ii-1995 p-53fc571570c220c1f8f84a0f (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.6.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-53d61e938403160fc3bc4f73 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 5.32.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-2f91c361fbce73a003fb4f2c (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§1. Deze afdeling is van toepassing op schouwspelzalen als vermeld in rubriek 32.1.2° van de indelingslijst en de volgende schouwspelzalen, vermeld in rubriek 32.2 van de indelingslijst:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° bioscopen;
2° schouwburgen, variététheaters en feestzalen met een speelruimte;
3° zalen voor sportmanifestaties;
4° polyvalente zalen waarin een activiteit als vermeld in punt 1°, 2° en 3°, plaatsvindt.
```

### flemish-vlarem-ii-1995 p-146b0ed64f112bf2900e4e93 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
Artikel 5.32.3.10 is van toepassing op muziekactiviteiten in polyvalente zalen als vermeld in rubriek 32.2.2° van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7b9d6126ee335ba1bc7b91de (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.31.3.1.
5.31.3.1. (20/09/2013 - ...)
HOOFDSTUK 5.32. ONTSPANNINGSINRICHTINGEN EN SCHIETSTANDEN
Afdeling 5.32.1. Algemene bepalingen
5.32.1.1.
5.32.1.1. (... - ...)
5.32.1.2.
5.32.1.2. (04/10/2014 - ...)
5.32.1.3.
5.32.1.3. (04/10/2014 - ...)
5.32.1.4.
5.32.1.4. (04/10/2014 - ...)
5.32.1.5.
5.32.1.5. (04/10/2014 - ...)
5.32.1.6.
5.32.1.6. (04/10/2014 - ...)
5.32.1.7.
5.32.17. (04/10/2014 - ...)
5.32.1.8.
5.32.1.8. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-b9d4d0c0805f76d64ee9ecb0 (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.32.1.9.
5.32.1.9. (04/10/2014 - ...)
Afdeling 5.32.2 [Inrichtingen met muziekactiviteiten (verv. BVR 17 februari 2012, art. 6, I: 1 januari 2013)]
5.32.2.1.
5.32.2.1. (01/01/2013 - ...)
5.32.2.2.
5.32.2.2. (20/09/2013 - ...)
5.32.2.2bis.
5.32.2.2bis. (01/10/2019 - ...)
5.32.2.3.
5.32.2.3. (23/02/2017 - ...)
5.32.2.4.
5.32.2.4. (04/10/2014 - ...)
5.32.2.4bis.
5.32.2.4bis. (04/10/2014 - ...)
5.32.2.5.
5.32.2.5. (01/10/2019 - ...)
5.32.2.6.
5.32.2.6. (04/10/2014 - ...)
Afdeling 5.32.3. Schouwspelzalen
```

### flemish-vlarem-ii-1995 p-d7c83a726afd55c39ffcdfa4 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.32.3.1.
5.32.3.1. (04/10/2014 - ...)
5.32.3.2.
5.32.3.2. (04/10/2014 - ...)
5.32.3.3.
5.32.3.3. (04/10/2014 - ...)
5.32.3.4.
5.32.3.4. (04/10/2014 - ...)
5.32.3.5.
5.32.3.5. (04/10/2014 - ...)
5.32.3.6.
5.32.3.6. (04/10/2014 - ...)
5.32.3.7.
5.32.3.7. (04/10/2014 - ...)
5.32.3.8.
5.32.3.8. (04/10/2014 - ...)
5.32.3.9.
5.32.3.9. (... - ...)
5.32.3.10.
5.32.3.10. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-edef6a60f6b88f6b416fff8a (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
4.10.1.1.
4.10.1.1. (01/01/2021 - ...)
4.10.1.2.
4.10.1.2. (08/01/2026 - ...)
4.10.1.3.
4.10.1.3. (01/01/2024 - ...)
4.10.1.4.
4.10.1.4. (01/01/2024 - ...)
4.10.1.5.
4.10.1.5. (20/07/2026 - ...)
4.10.1.6.
4.10.1.6. (01/01/2024 - ...)
4.10.1.7.
4.10.1.7. (01/07/2024 - ...)
HOOFDSTUK 4.11. BEHEERSING VAN VERONTREINIGING DOOR KUNSTSTOF GRANULAAT
4.11.1.
4.11.1. (01/01/2025 - ...)
4.11.2.
4.11.2. (01/01/2025 - ...)
4.11.3.
```

### flemish-vlarem-ii-1995 p-96140621710067d00ca0a8dd (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
4.11.3. (01/01/2025 - ...)
4.11.4.
4.11.4. (01/01/2025 - ...)
DEEL 5 SECTORALE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 5.1. AARDOLIE OF AARDOLIEPRODUKTEN
5.1.0.1.
5.1.0.1. (03/11/2026 - ...)
HOOFDSTUK 5.2. INRICHTINGEN VOOR DE VERWERKING VAN AFVALSTOFFEN
Afdeling 5.2.1. Algemene bepalingen
Toepassingsgebied
5.2.1.1.
5.2.1.1. (04/10/2014 - ...)
De aanvaarding en registratie van afvalstoffen
5.2.1.2.
5.2.1.2. (01/06/2020 - ...)
Het werkplan
5.2.1.3.
5.2.1.3. (20/09/2013 - ...)
Inrichting en infrastructuur
5.2.1.4.
```

### flemish-vlarem-ii-1995 p-262808132d8c877f99e19a36 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
5.2.1.4. (01/01/2019 - ...)
5.2.1.5.
5.2.1.5. (01/10/2019 - ...)
De uitbating
5.2.1.6.
5.2.1.6. (01/10/2019 - ...)
5.2.1.7.
5.2.1.7. (26/11/2022 - ...)
5.2.1.8.
5.2.1.8. (23/02/2017 - ...)
Brandvoorkoming en brandbestrijding
5.2.1.9.
5.2.1.9. (23/02/2017 - ...)
Afdeling 5.2.2. Inrichtingen voor het opslaan en behandelen van afvalstoffen
Subafdeling 5.2.2.1. [Recyclageparken (verv. BVR 3 mei 2019, art. 41, I: 1 oktober 2019)]
5.2.2.1.0.
5.2.2.1.0. (01/10/2019 - ...)
De aanvaarding van afvalstoffen
5.2.2.1.1.
5.2.2.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a50a5af3cf235ae95b9a869f (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | | | | | | | | | | | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | | | | | | | | | | | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
30.6. | 1. | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.6. | 2. | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | G | | | A
30.6. | 3. | | meer dan 200 kW | | | | | | | | | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
30.7. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.7. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.7. | 2° | | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | | N
30.7. | 2° | | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
30.8. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.8. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.8. | 2° | | a) | | | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
30.8. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
30.8. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | | N
30.8. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | | | | | | | | | | | 1 | N,M | B | M2 | O
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-ebce4aa5304a1412d91801fa (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
30.10. | inrichtingen voor de opslag of overslag van ertsen of andere minerale producten, met uitzondering van de producten, vermeld in rubriek 48, met een oppervlakte van:
30.10. | 1° | | 1 tot en met 10 ha | | | | | | | | | 2 | T
30.10. | 2° | | meer dan 10 ha | | | | | | | | | 1 | | B | M2
31. | Motoren met inwendige verbranding (stationaire motoren en gasturbines) (Voor machines met elektriciteitsproductie, voor het gedeelte elektriciteitsproductie: zie rubriek 12.1.)
31.1. | stationaire motoren en gasturbines met een totaal nominaal thermisch ingangsvermogen van: uitzondering: Motoren met inwendige verbranding die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijn niet (in deze rubriek) ingedeeld. Vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn. opmerkingen: Voor de vast opgestelde motoren met minder dan 500 bedrijfsuren per kalenderjaar die noodgeneratoren of bluswaterpompen aandrijven, moet het nominaal thermisch ingangsvermogen maar voor 50% in rekening worden gebracht voor het bepalen van het totaal nominaal thermisch ingangsvermogen. Er kan overlapping zijn met rubriek 43.3.
31.1. | 1° | | a) | | | 300 kW tot en met 2.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
31.1. | 1° | | b) | | | 300 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
31.1. | 2° | | a) | | | meer dan 2000 kW tot en met 5000 kW, als de inirchting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
31.1. | 2° | | b) | | | meer dan 500 kW tot en met 5000 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
31.1. | 3° | | meer dan 5000 kW | | | | | | | | | 1 | T | N
31.2. | testbanken voor motoren, turbines of reactoren met een totaal nominaal thermisch ingangsvermogen van:
31.2. | a) | | meer dan 50 kW tot en met 20 MW | | | | | | | | | 2
31.2. | b) | | meer dan 20 MW | | | | | | | | | 1 | | B | M2
31.3. | testbanken voor motoren, turbines of reactoren als motoren met een stuwkracht van 500 kN of meer, of met een vermogen van 10 MW of meer opmerking: Er kan overlapping zijn met subrubriek 31.2. | | | | | | | | | | | 1 | | B | M2
32. | Ontspanningsinrichtingen en schietstanden
32.1. | inrichtingen met muziekactiviteiten:
32.1. | 1° | | | feestzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 85 dB(A) LAeq,15min en ≤ 95 dB(A) LAeq,15min is | | | | | | | | 3
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
32.1. | 2° | | | feestzalen, schouwspelzalen en andere voor publiek toegankelijke lokalen waar muziek geproduceerd wordt en het maximale geluidsniveau in de inrichting > 95 dB(A) LAeq,15min is | | | | | | | | 2 | T
32.1. | uitzondering: inrichtingen met muziekactiviteiten die beschikken over een toelating als vermeld in artikel 5.32.2.2.bis, §1, 4°, artikel 5.32.3.10, §4, en artikel 6.7.3, §3, van dit besluit, vallen hier niet onder.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-64f65492eda843ba1e93ba7c (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
32.2. | andere schouwspelzalen dan de zalen, vermeld in rubriek 32.1, 2°:
32.2. | 1° | bioscopen | | | | | | | | | | 3
32.2. | 2° | schouwburgen, variététheaters, andere zalen voor sportmanifestaties dan de zalen, vermeld in punt 3°, polyvalente zalen en feestzalen met een speelruimte | | | | | | | | | | 3
32.2. | 3° | zalen voor gemotoriseerde sportmanifestaties met gebruik van verbrandingsmotoren, bijvoorbeeld indoorkarting en dergelijke | | | | | | | | | | 2 | T
32.3. | geautomatiseerde kegelbanen | | | | | | | | | | | 3
32.4. | rijscholen, inrichtingen voor ruiter-, draf-, ren- en mensport, inrichtingen voor verhuur en africhting van paarden en andere zadeldieren uitzondering: vallen niet onder deze indelingsrubriek: • particulier gebruik • activiteiten met een maximale duur van drie opeenvolgende dagen die tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerd worden • activiteiten die georganiseerd worden ter gelegenheid van bijzondere gelegenheden, zoals kermissen, carnavals • hippotherapie met maximaal twee paarden. | | | | | | | | | | | 2 | T
32.5. | lunaparken waar meer dan dertig speelautomaten zijn opgesteld uitzondering: vallen niet onder deze indelingsrubriek: lunaparken die gekoppeld zijn aan bijzondere gelegenheden, zoals carnavals en kermissen. | | | | | | | | | | | 2 | T
32.6. | modelvliegtuigen: terreinen die gebruikt worden als opstijg- en landingsplaats, waarbij wordt gevlogen met ten minste:
32.6. | 1° | | drie modelzweefvliegtuigen of modelvliegtuigen, aangedreven door een elektrische motor | | | | | | | | | 3
32.6. | 2° | | één modelvliegtuig, aangedreven door een motor met inwendige verbranding | | | | | | | | | 2 | T
32.7. | Schietstanden (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: - het schieten met de handboog, andere dan kruisbogen; - maximaal tweemaal per jaar op hetzelfde perceel of dezelfde percelen georganiseerde schietwedstrijd, elk met een maximale duur van vier opeenvolgende dagen; - schietoefeningen binnen gesloten oefengebouwen van de politiediensten waarbij de Ek1 kleiner of gelijk is aan 220 joule en geen stalen munitie wordt gebruikt.)
32.7. | 1° | | Niet vuurwapens
32.7. | 1° | | a) De Ek1 is kleiner of gelijk aan 50 joule | | | | | | | | | 3 | T | N
32.7. | 1° | | b) De Ek1 is groter dan 50 joule | | | | | | | | | 2 | T | N
32.7. | 1° | | c) Gebruik van kruisbogen | | | | | | | | | 2 | T | N
32.7. | 2° | | Vuurwapens
32.7. | 2° | | a) Uitsluitend gebruik van hagelpatronen | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | b) De Ek1 is kleiner of gelijk aan 250 joule | | | | | | | | | 2 | T | N | | O
32.7. | 2° | | c) De Ek1 is groter dan 250 joule | | | | | | | | | 1 | T | N | | O
32.8. | vaste baden, open zwemgelegenheden, zones voor waterrecreatie en vrije zwemzones:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-28a82f0cdacfd69ec5296dfa (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
32.8.1. | baden: alle hierna vermelde inrichtingen, met inbegrip van baden die verbonden zijn aan of die behoren tot privéclubs, campings, scholen en dergelijke, voor zover ze bestaan uit een vaste constructie: uitzondering: vallen niet onder deze indelingsrubriek : inrichtingen die verbonden zijn aan privéwoningen die niet voor het publiek worden opengesteld, noch gratis, noch tegen een directe of indirecte vergoeding.
32.8.1. | 1° | | zwembaden en natuurlijke zwembaden, al dan niet overdekt met een oppervlakte:
32.8.1. | 1° | | a) | | | tot 50 m2 | | | | | | 3
32.8.1. | 1° | | b) | | | van 50 tot 300 m2 | | | | | | 2 | G | N
32.8.1. | 1° | | c) | | | van ten minste 300 m2 | | | | | | 2 | G | N
32.8.1. | 2° | | hot whirlpools, dompelbaden, plonsbaden | | | | | | | | | 3
32.8.1. | 3° | | Therapiebaden | | | | | | | | | 2 | G | N
32.8.2. | open zwemgelegenheden en zones voor waterrecreatie, waarbij een of meer van de volgende activiteiten op regelmatige wijze worden beoefend, met uitzondering van zeebadzones: a) windsurfen b) de disciplines van waterski die niet vallen onder subrubriek 32.8.3 c) zwemmen d) duiken | | | | | | | | | | | 3
32.8.3. | zones voor waterrecreatie waarbij waterskiracing en jetski op regelmatige wijze worden beoefend, met uitzondering van zeebadzones | | | | | | | | | | | 2 | G | N
32.8.4. | vrije zwemzones | | | | | | | | | | | 3
32.9. | Omloop voor wedstrijden, test- en oefenritten, of test- en oefenvaarten, met motorvoertuigen of motorvaartuigen, met verbrandingsmotor, met inbegrip van recreatief gebruik, alsook van waterskiën andere dan vermeld in rubriek 32.8.2, in andere zones dan zeebadzones, niet volledig gelegen op de openbare weg of op openbare waterwegen:
32.9. | 1° | | | a) | | | omlopen waarop met maximaal één motorvoertuig of motorvaartuig gelijktijdig wordt gereden respectievelijk gevaren | | | | | 3
32.9. | | | | b) | | | omlopen voor motorvaartuigen waarop per jaar hoogstens één wedstrijd plaatsvindt: een wedstrijd voor motorvaartuigen, inclusief bijbehorende oefenvaarten, kan gespreid zijn over maximaal twee aaneensluitende kalenderdagen | | | | | 3
32.9. | | | | c) | | | omlopen voor motorvoertuigen waarop per jaar hoogstens één wedstrijd en aansluitende oefenritten plaatsvinden: een wedstrijd kan gespreid zijn over maximaal twee aaneensluitende kalenderdagen, en de bijbehorende oefenritten op andere dagen dan de wedstrijddagen zijn gespreid over maximaal drie dagen en ze vallen binnen de periode 3 dagen voor de wedstrijd en de dag na de wedstrijd | | | | | 3
32.9. | 2° | | | omlopen voor motorvoertuigen of motorvaartuigen waarop per jaar twee of drie wedstrijden plaatsvinden; een wedstrijd, inclusief bijbehorende oefenritten of oefenvaarten, kan gespreid zijn over maximaal twee aaneensluitende kalenderdagen | | | | | | | | 2 | T | N
32.9. | 3° | | | permanente omlopen voor motorvoertuigen of motorvaartuigen | | | | | | | | 1 | | N
32.9.
32.9.
32.9.
32.9.
```

### flemish-vlarem-ii-1995 p-c749b790fd9add3f1ecd0c3c (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§ 3. Bij muziekactiviteiten met een maximaal geluidsniveau > 85 dB(A) LAeq,15min en ≤ 95 dB(A) LAeq,15min wordt op initiatief en op kosten van de exploitant LAeq,15min altijd continu gemeten door middel van meetapparatuur die voldoet aan de vereisten, vermeld in artikel 2 van bijlage 5.32.2.2bis en kan ook LAmax,slow gemeten worden. Het geluidsniveau, gemeten als LAeq,15min, is tijdens de muziekactiviteit continu zichtbaar voor en wordt continu bewaakt door de exploitant of door een persoon die hij heeft aangesteld.
De exploitant en de persoon die hij heeft aangesteld, zijn ertoe gehouden het maximaal toegestane geluidsniveau na te leven. Als het geluidsniveau, gemeten door middel van de meetapparatuur waarin de exploitant voorziet, het maximaal toegestane geluidsniveau overschrijdt, zijn de exploitant en de persoon die hij heeft aangesteld, verplicht om onmiddellijk het geluidsniveau bij te sturen tot een niveau dat het maximaal toegestane geluidsniveau niet meer overschrijdt. In dat geval is artikel 4.1.5.3 niet van toepassing.
De verplichting om het geluidsniveau te meten, geldt niet als de exploitant een geluidsbegrenzer gebruikt die zo is afgesteld dat het maximaal toegestane geluidsniveau gerespecteerd wordt. De geluidsbegrenzer voldoet aan de vereisten, vermeld in artikel 2 van bijlage 5.32.2.2bis.
De exploitant informeert de bezoekers en de persoon die hij heeft aangesteld, over het maximaal toegestane geluidsniveau. Daarvoor wordt het maximaal toegestane geluidsniveau, weergegeven als LAeq,15min, op een duidelijk zichtbare plaats geafficheerd, zowel ter hoogte van de toegang tot de muziekactiviteit als ter hoogte van de mengtafel.
```

### flemish-vlarem-ii-1995 p-54d64f82e86b7399593eed56 (cited by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§ 4. Paragraaf 1, 2 en 3 zijn niet van toepassing op de inrichtingen, vermeld in rubriek 32.2.2° van de indelingslijst, op voorwaarde dat :
1° de muziekactiviteit voorafgaand is aangevraagd aan het college van burgemeester en schepenen van de gemeente waarin de muziekactiviteit plaatsgrijpt; en
2° het college, vermeld in punt 1°, de muziekactiviteit toelaat. Die toelating kan evenwel alleen gegeven worden indien het geluidsniveau in de inrichting LAeq,60min <= 100 dB(A) en de muziekactiviteit :
a) doorgaat tussen 12 u. en 0 u. en maximaal 3 u. duurt; per dag kan maximaal 1 periode van 3 u. toegelaten worden; of
b) gekoppeld is aan een bijzondere gelegenheid en doorgaat in een schouwspelzaal waarin cumulatief aan de volgende criteria wordt voldaan :
1) maximaal 12 gelegenheden per jaar;
2) maximaal 2 gelegenheden per maand;
3) de sommatie van deze gelegenheden mag zich maximaal over 24 kalenderdagen per jaar spreiden (ingeval een muziekactiviteit avonduren alsook morgenuren van de daarop volgende kalenderdag omvat, worden twee kalenderdagen geteld).
Als het college van burgemeester en schepenen de muziekactiviteit toelaat, zijn de bepalingen, vermeld in artikel 5.32.2.2bis, § 2, van toepassing met uitzondering van de verplichting tot het opmaken van een geluidsplan.
Als het college van burgemeester en schepenen de muziekactiviteit toelaat overeenkomstig punt 2°, b), zijn de bepalingen vermeld in hoofdstuk 4.5 niet van toepassing.
Het college van burgemeester en schepenen van de gemeente waarin de muziekactiviteit plaatsvindt, kan beperkende maatregelen opleggen, bijvoorbeeld voor het maximaal toegelaten geluidsniveau of voor de duur van de muziekactiviteit.
```

### flemish-vlarem-ii-1995 p-f9da3b740a92953872ee2c61 (context by lk-77af8bae-1566-44b4-b304-d689b8d51c01)

```text
§ 5. Muziekactiviteiten met een geluidsniveau in de inrichting > 100 dB(A) LAeq,60min zijn verboden.
```

### flemish-vlarem-ii-1995 p-92279ebd0cde43d48ec0d600 (context by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
ART. 5.36.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (cited by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (context by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (context by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (cited by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
33.4. | opslag van papierdeeg, papier, karton en van waren uit papier en karton, met uitzondering van de opslag, vermeld in rubriek 48, met een capaciteit van : Uitzondering : bibliotheken en klassementen zijn niet in deze rubriek ingedeeld.
33.4. | 1° | | | | als de inrichting volledig is een industriegebied ligt
33.4. | 1° | | | | a) | | | meer dan 20 ton tot en met 200 ton in een lokaal | | | | 3
33.4. | 1° | | | | b) | | | meer dan 200 ton tot en met 800 ton in openlucht | | | | 3
33.4. | 1° | | | | c) | | | meer dan 200 ton in een lokaal | | | | 2 | T
33.4. | 1° | | | | d) | | | meer dan 800 ton in openlucht | | | | 2 | T
33.4. | 2° | | | | als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
33.4. | 2° | | | | a) | | | meer dan 10 ton tot en met 20 ton in een lokaal | | | | 3
33.4. | 2° | | | | b) | | | meer dan 100 ton tot en met 200 ton in openlucht | | | | 3
| | | | | c) | | | meer dan 20 ton in een lokaal | | | | 2 | T
| | | | | d) | | | meer dan 200 ton in openlucht | | | | 2 | T
34. | Reinigingsmiddelen (zepen, detergenten of soortgelijke producten) en poetsmiddelen
34.1. | zeepziederijen en inrichtingen die grondstoffen vervaardigen voor de producten van oppervlakteactieve stoffen of verwerken voor technische doeleinden met een geïnstalleerde totale drijfkracht van:
34.1. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
34.1. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
34.1. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M
34.1. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M
34.1. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2
34.1. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2
34.2. | inrichtingen voor het bereiden en verpakken van reinigingsmiddelen en poetsmiddelen met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
34.2. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3 | | | | O
34.2. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3 | | | | O
34.2. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M | | | A
34.2. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M | | | A
34.2. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2 | B
34.2. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2 | B
34.3. | opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in 17 en 48 | | | | | | | | | | | 2 | | | | O
35. | Rouwkamers
35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing | | | | | | | | | | | 2
36. | Rubber (rubber en andere elastomeren)
36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B
36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A
36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
36.3. | 1° | | met een geïnstalleerde totale drijfkracht:
36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
36.3. | 1° | | b) | | | 1) | | | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
36.3. | 1° | | b) | | | 2) | | | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
36.3. | 2° | | [...]
36.4. | opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (cited by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-39b336b16847afda14b7141e (context by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975)

```text
5.33.1.2.
5.33.1.2. (04/10/2014 - ...)
5.33.1.3.
5.33.1.3. (04/10/2014 - ...)
HOOFDSTUK 5.34. REINIGINGSMIDDELEN EN POETSMIDDELEN
5.34.0.1.
5.34.0.1. (... - ...)
HOOFDSTUK 5.35. ROUWKAMERS
Afdeling 5.35.1. Algemene bepalingen
5.35.1.1.
5.35.1.1. (... - ...)
5.35.1.2.
5.35.1.2. (05/03/2010 - ...)
5.35.1.3.
5.35.1.3. (23/02/2017 - ...)
5.35.1.4.
5.35.1.4. (... - ...)
Afdeling 5.35.2. Rouwkamers waar geen balseming wordt toegepast
5.35.2.1.
5.35.2.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (cited by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975, lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
5.35.2.2.
5.35.2.2. (04/10/2014 - ...)
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (cited by lk-9015a31a-d351-4358-b66c-825f6ded6318, lk-7953be96-c2a1-4493-9fe3-1bf7d62ad7b9, lk-cfe8dc50-db35-4c86-9f4f-1ce421eb1975, lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
5.38.0.1.
5.38.0.1. (... - ...)
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-6d8fa7bc6ab0389cdf071752 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.39.0.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-d25580ed3c8f07b72ee4ba64 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 39 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a6e1e05f5b24ba14551f84e4 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-4caf786bf97270becf1ac12d (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART. 5.41.1.2. (vanaf 2014-10-04)
Afgassen worden op de plaats waar ze ontstaan opgevangen en zo nodig naar een afgasbehandelingsinstallatie geleid.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1ee20e5ed501a245ef32253b (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9a7b82c57e34332381c34067 (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
ART 2.17.1. (vanaf 2026-08-17)
Er wordt een onafhankelijk Wetenschappelijk Comité Luchtemissies Veeteelt opgericht, dat altijd opereert vanuit wetenschappelijke integriteit en dat bestaat uit deskundigen in materies die verband houden met:
1° het meten en karakteriseren (inclusief risico-evaluatie) van luchtemissies door veehouderijen en mestverwerking, inclusief risico-evaluatie;
2° het beoordelen van relevante technieken voor emissiereductie en remediëring.
Het Wetenschappelijk Comité Luchtemissies Veeteelt adviseert over en onderzoekt alle aangelegenheden inzake luchtemissies door veehouderijen en mestverwerking, inclusief de volgende luchtemissies: ammoniak, fijn stof, geur, biologische agentia en broeikasgassen. Dat gebeurt zowel op verzoek van de minister, als op eigen initiatief.
Het Wetenschappelijk Comité Luchtemissies Veeteelt kan worden geïnformeerd en voor advies geraadpleegd over de ontwerpen van Vlaamse decreten en uitvoeringsbesluiten, de ontwerpen van ministeriële besluiten en andere beleidsdocumenten over luchtemissies door veehouderijen en mestverwerking.
De advisering van het Wetenschappelijk Comité Luchtemissies Veeteelt is steeds facultatief en niet-bindend.
Het Comité bestaat uit ten hoogste 15 leden. De minister benoemt de leden van het Wetenschappelijk Comité Luchtemissies Veeteelt op grond van hun bijzondere wetenschappelijke en technische bekwaamheid inzake de betreffende materies, voor een periode van vier jaar. De leden van het Comité zijn actieve personeelsleden van een onderzoeksentiteit van de Vlaamse Overheid, van een universiteit of van een organisatie actief in het praktijkonderzoek en erkend op basis van artikel 17 van het decreet van 28 juni 2013 betreffende het landbouw- en visserijbeleid.
Het mandaat van de benoemde leden is hernieuwbaar voor een periode van telkens vier jaar. De minister bepaalt de onverenigbaarheden met betrekking tot de beroepsuitoefening van de leden en eventuele externe experten.
De leden van het Wetenschappelijk Comité Luchtemissies Veeteelt ontvangen de volgende vergoedingen en terugbetalingen:
1° een vaste vergoeding op jaarbasis;
2° een presentiegeld per plenaire vergadering, werkgroepvergadering van het Wetenschappelijk Comité Luchtemissies Veeteelt, of vergadering tussen de voorzitter van het Wetenschappelijk Comité Luchtemissies Veeteelt en de voorzitter van het Administratief Team Luchtemissies Veeteelt;
3° de terugbetaling van de gemaakte reiskosten in het kader van de vergaderingen van het Wetenschappelijk Comité Luchtemissies Veeteelt.
Het Wetenschappelijk Comité Luchtemissies Veeteelt kan voor één of meerdere taken als vermeld in het tweede lid, tijdelijk een beroep doen op externe experten die geen lid zijn van het Wetenschappelijk Comité Luchtemissies Veeteelt. De experten waarop het Wetenschappelijk Comité Luchtemissies Veeteelt een beroep doet, ontvangen eveneens presentiegelden en een terugbetaling van de gemaakte reiskosten.
De minister bepaalt de hoogte van de vaste jaarlijkse vergoeding, van de presentiegelden per vergadering van het Wetenschappelijk Comité Luchtemissies Veeteelt, evenals het maximum aan presentiegelden dat een lid van het Wetenschappelijk Comité Luchtemissies Veeteelt of een externe expert jaarlijks kan ontvangen. De terugbetaling van de reiskosten gebeurt overeenkomstig de regels die van toepassing zijn op de personeelsleden van de Vlaamse overheid.
De leden van het Wetenschappelijk Comité Luchtemissies Veeteelt die desgevallend personeelsleden zijn van de Vlaamse overheid, het Instituut voor Landbouw-, Visserij- of Voedingsonderzoek, de Vlaamse Instelling voor Technologisch Onderzoek, of van een organisatie actief in het praktijkonderzoek en erkend op basis van artikel 17 van het decreet van 28 juni 2013 betreffende het landbouw- en visserijbeleid, ontvangen geen presentiegelden of jaarlijkse vergoeding.
Het Wetenschappelijk Comité Luchtemissies Veeteelt stelt een huishoudelijk reglement op. Er zal een secretariaat worden opgericht voor dossierbeheer en adviesvoorbereiding.
De minister kan nadere regels bepalen betreffende de samenstelling en de werking van het Wetenschappelijk Comité Luchtemissies Veeteelt.
Art. Rubriek 37 tot 45.18. (vanaf 2026-11-03)
37. | […]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e3d8ec3d1a1e46e654697d0f (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
38. | Springstoffen
38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 | M | A | M2 | B
38.2. | werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars | 2
38.3. | opslagplaatsen voor springstoffen waarvan de inhoud:
uitzondering: vallen niet onder deze indelingsrubriek: producten die iedereen zonder vergunning onder zich kan houden overeenkomstig het koninklijk besluit van 23 september 1958 houdende algemeen reglement betreffende het fabriceren, opslaan, onder zich houden, verkopen, vervoeren en gebruik van springstoffen, inzonderheid artikel 265.
1° | beperkt is tot de hoeveelheden die voor 24 uur arbeid worden uitgereikt, of beperkt is tot het verbruik van drie arbeidsdagen of in winkelruimten, voor het publiek toegankelijk, beperkt is tot maximaal 4 kg in feest- en seinvuurwerk vervat pyrotechnisch sas | 3
2° | meer bedraagt dan de hoeveelheden, vermeld in 1° | 2
39. | Stoomtoestellen en warmwatertoestellen (vastgeplaatste) (begrippen overeenkomstig het koninklijk besluit van 18 oktober 1991 betreffende de stoomtoestellen)
39.1. | andere stoomgeneratoren dan lagedrukstoomgeneratoren, met een individuele inhoud van:
1° | 25 l tot en met 500 l | 3
2° | meer dan 500 l tot en met 5000 l | 2 | T | N
3° | meer dan 5000 l | 2 | | N
39.2. | stoomvaten, met inbegrip van warmtewisselaars waarvan de primaire ruimte als stoomvat wordt beschouwd, met een individuele inhoud van:
1° | 300 l tot en met 5000 l | 3
2° | meer dan 5000 l | 2 | T
39.3. | lagedrukstoomgeneratoren, met een individuele inhoud van 300 l of meer | 3
39.4. | andere warmtewisselaars dan de warmtewisselaars, vermeld in rubriek 39.2, en de warmtewisselaars voor op een stoomdistributienet aangesloten woningen, met een individuele inhoud van de secundaire ruimte van:
1° | 25 l tot en met 5000 l | 3
2° | meer dan 5000 l | 2 | T
39.5. | overige stoomtoestellen stoommachines (zuigermachines, turbines) met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3da4e42ba44ebed6afd165d0 (cited by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
1° | 1 tot en met 100 MW | 2
2° | meer dan 100 MW | 1 | | B | M2
39.6. | industriële installaties voor de productie van warm water met een totaal vermogen (het vermogen van de brander valt onder rubriek 43) van:
1° | 1 tot en met 50 MW | 2
2° | meer dan 50 MW | 1 | | N
39.7. | industriële installaties voor het transport van stoom of warm water (uitgezonderd de transportleidingen) met een totaal vermogen van:
1° | 10 tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | | N
40. | Tabak
40.1. | inrichtingen voor het behandelen van tabak of het vervaardigen van tabakswaren met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan industriegebied | 2 | | | | O
40.2. | opslagplaatsen voor tabak of tabakswaren met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 48. | 2
41. | Textiel (vezels, garen, wol, weefsels, breiwerk, vlechtwerk, textielwaren, kunststoffen en soortgelijke producten)
41.1. | inrichtingen voor het mechanisch behandelen van textiel met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5f94ecf74dfc42f2e39a0f6a (context by lk-19fe197a-73fa-4052-b2f2-6faf6cd24217, lk-393727c5-5856-4a5a-8f89-1f8a4ef2bad0, lk-d1755266-21f6-430e-b7cc-ba24f0f50168)

```text
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
41.2. | inrichtingen voor het vervaardigen van weefsels, breiwerk, vlechtwerk, textielwaren en soortgelijke producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | B
41.3. | wolontvettingsfabrieken, wolwasserijen, alsook het kammen of carboniseren van wol met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
41.4. | inrichtingen voor het chemisch reinigen, voorbehandelen en behandelen van textiel, alsook textielveredeling (uitgezonderd de inrichtingen, vermeld in rubriek 41.9 en 46), met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | B
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | B
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | B
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | B
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20, lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-cf1c83f46003809e659f3c55 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
§ 5. De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van thermische energieopslag in boorgaten worden uitgevoerd of dat een of meer leidingen of putten bij die systemen worden gewijzigd of buiten dienst worden gesteld.
```

### flemish-vlarem-ii-1995 p-f401d51052aba3bdf5c5faac (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 6.9.1.4. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-97b518794857b1f03b30c4d3 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-10a22a0672646e788f6c412d (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
§3. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, worden, in volgorde van prioritering, de volgende stappen toegepast:
1° het beperken van het onttrokken volume bemalingswater;
2° het nuttige gebruik van bemalingswater;
3° het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater;
4° het lozen van bemalingswater in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-92258e43f5ff47c7fb951c34 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
§4. De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
De bemaling mag nooit langer dan veertien dagen actief zijn. De exploitant neemt de vereiste maatregelen naar stabiliteit van de uitgraving en aanwezige constructies om de bemaling altijd te kunnen stopzetten na veertien dagen.
```

### flemish-vlarem-ii-1995 p-2e0849718f2fbe97451bcd28 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART. 6.9.2.1. (vanaf 2024-10-06)
Huishoudelijk afvalwater wordt minimaal behandeld conform de algemene voorwaarden, vermeld in artikel 6.2.2.3.1 en 6.2.2.4.1, voor het in een infiltratievoorziening geloosd wordt.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5967124b1d41b550b774c5f4 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 55. (vanaf )
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 mei 2023, worden de volgende wijzigingen aangebracht:
1° in indelingsrubriek 3 worden de volgende wijzigingen aangebracht:
a) in het opschrift van de rubrieksomschrijving worden de woorden "Afvalwater en koelwater" vervangen door de zinsnede "Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54";
b) aan punt 2 worden een punt h), een punt i) en een punt j) toegevoegd, die luiden als volgt:
"h) de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
i) het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
j) het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.";
2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:
"Rubriek 3.8.
rubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO
3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, met een maximaal debiet van 1000 m3 per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m3 per dag a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 3 2 | M,T
| 2° | met een geloosd debiet van meer dan 2500 m3 per dag | 1 | M,T
3° indelingsrubriek 52 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
4° indelingsrubriek 52.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (context by lk-ba0dc8f6-02e3-48ee-8baf-78594d8b6b1c)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-9d87b1d3bdb3d85ebd6f1ecc (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 5.55.2.9. (vanaf 2012-03-31)
Als een of meer leidingen van de inrichting buiten dienst worden gesteld, wordt de vloeistof die erin aanwezig is, met antivriesmiddel afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten en wordt de put buitengebruik gesteld conform de voorwaarden, vermeld in artikel 5.55.1.3.
```

### flemish-vlarem-ii-1995 p-b006366cb1108faae43652c3 (cited by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 5.55.1.1. (vanaf 2012-03-31)
Dit hoofdstuk is van toepassing op de inrichtingen, vermeld in rubriek 55 van de indelingslijst.
Het is verboden die inrichtingen aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend ter uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-f23aefc5662f85a6e11b0703 (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
ART. 6.2.1.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (cited by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-779b8663826b4b9250478780 (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346, lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
56.2. | 1° | als een nieuwe of extra hoeveelheid water:
56.2. | 1° | a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 2 | W | N
56.2. | 1° | b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 1 | W | B | M2
56.2. | 2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | | | | | | 1 | W | B | M2
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-63fb698c-da21-4678-a46c-2ede884c6efd, lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-7535fbb8-0f35-422e-98fe-82fa10096346)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-a55c7762-1ac6-4b5e-aa1d-d657f85d502c, lk-061a63d9-c9fd-4b9f-8182-2fadaa77a214)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

