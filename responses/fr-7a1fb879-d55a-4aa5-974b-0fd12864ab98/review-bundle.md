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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-7b940a3b-d70e-4225-92d9-29eb66c0892e

- inputSha256: `45ef672dc0222bdc4afa2be510c7ce127be0a8fa571994511b7f9131099cc9aa`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e97fbcab68be4500a9040df6 (context), flemish-vlarem-ii-1995/p-27ddae99831f2ceaf0d166c7 (cited), flemish-vlarem-ii-1995/p-9fa488ce669974468b0ae124 (context), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e","kind":"threshold","title":"VLAREM II art. 6.2.2.1.2 § 5 (part 6, version from 8 April 2025): dewatering water may only be discharged when the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allows it; dewatering water not classified for its discharge must have a pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l and suspended solids at most 60 mg/l; volumes above 10 m³ per hour go only to a public sewer connected to a treatment plant with that operator's express consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:\n1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\n2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\n3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."}],"actor":{"text":"Party discharging dewatering water whose discharge is not itself a classified activity (typically small construction dewatering).","evidenceIds":["e3"]},"action":{"text":"Discharges dewatering water only as far as the dewatering cascade allows and within the listed limits.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that pH may be used to set the limits.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; suspended solids at most 60 mg/l.","evidenceIds":["e3"]},{"text":"Above 10 m³ per hour only into a public sewer connected to a treatment plant, after the plant operator's express consent.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.2.2.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Part 6 of VLAREM II holds the general conditions for non-classified installations; that this paragraph applies only to non-classified dewatering is read from its wording ('dat voor de lozing niet ingedeeld is') and the part it sits in, and was not verified against the authentic text.","The non-classified dewatering rules of art. 6.9.1.4 (recognised drilling company, cascade, 14-day maximum) are outside this batch (only its heading p-f401d51052aba3bdf5c5faac is assigned) and were read as context only.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-c222253d-cf7f-44b2-bc62-b358df08778e

- inputSha256: `fa759e7110eed66f0a08944e9a36ae38406c0575026605b348dd21f9771523f6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-f50a3374425bce14aea75a4d (cited), flemish-vlarem-ii-1995/p-21a789b4f2f0ea78fa7f8745 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c222253d-cf7f-44b2-bc62-b358df08778e","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 2 (LPG refuelling stations, version from 1 October 2019): only LPG containers on board motor vehicles that serve as fuel tank may be filled; LPG containers of at most 120 litres may nevertheless be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for maximum filling, and are filled not by self-service but only by the operator or an informed appointee after checking the fittings, the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tank shows no evident leak or other abnormality indicating increased risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f50a3374425bce14aea75a4d","versionStart":"2019-10-01","quote":"1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;\n2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's informed appointee.","evidenceIds":["e3","e5","e7"]},"action":{"text":"Fills only LPG containers on board motor vehicles that serve as their fuel tank, except containers of at most 120 litres that meet the conditions.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]},{"text":"The check of the test date and stamp refers to art. 5.16.4.2.1, whose archived text states no test date or stamp.","evidenceIds":["e5","e10"]}],"exceptions":[{"text":"LPG containers of 120 litres or less may be filled if they have foot supports, a filling connection with double non-return valve, a gas-phase take-off, a level gauge, a safety valve and a test tap for checking maximum filling; they are not filled by self-service, only by the operator or a duly informed appointee, after checking the fittings, that the tanks bear the test date and stamp 'prescribed in art. 5.16.4.2.1', that the retest term has not expired and that the tanks show no evident leak or other abnormality indicating increased risk.","evidenceIds":["e4","e5","e9"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"quantities":[{"text":"120 litres maximum capacity for the container exception.","evidenceIds":["e4"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Cross-reference not resolved: § 2, 2° refers to the test date and stamp 'prescribed in art. 5.16.4.2.1', but the archived art. 5.16.4.2.1 (undated version, the only one in both archived consolidations, e10) prohibits filling portable receptacles for gases above the permitted load or when they do not meet their product rules and states no test date, stamp or retest term. Which marks and which retest term are meant is not established here; the reference is quoted as written.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 2 only, with the 1° fittings quoted (e9) and the unresolved cross-reference to art. 5.16.4.2.1 (e10) disclosed.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: art. 5.16.4.4.7 § 2 (only on-board fuel tanks, with the 120-litre container exception)."}]}
```

## lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f

- inputSha256: `ce28a69f4c67ae01ccba72d417b5c0d3b37b3134ae4f56c8ac6c6230ad5e7e75`
- dependencyDigests: `{"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56": "ee5cd23164e7b5bda0ed4329b3219109e457d777d72ebe7531f1a4c27d799fe5"}`
- passages: flemish-vlarem-ii-1995/p-406a8c8321bf296eb0375225 (context), flemish-vlarem-ii-1995/p-7092161ec63f90199ddea7d5 (cited), flemish-vlarem-ii-1995/p-e883cf182650ba895a87cf23 (cited), flemish-vlarem-ii-1995/p-d14bc45906dd7746318d0fe8 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (cited), flemish-vlarem-ii-1995/p-0751baa7d49015bbe83d08cf (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f","kind":"obligation","title":"VLAREM II art. 5.6.1.3.6 § 1 (version from 1 June 2015; section 5.6.1, above-ground storage of flammable liquids, rubric 6.4): the bund and the foundation of fixed tanks with an individual water capacity of 10,000 l or more are built according to a code of good practice under the supervision and directions of an architect, a civil engineer-architect, a civil construction engineer or an industrial engineer in construction; for stores classified in class 1 or 2 that expert confirms in a certificate that the expert accepts the code used and that it was followed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7092161ec63f90199ddea7d5","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e883cf182650ba895a87cf23","versionStart":"2015-06-01","quote":"§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e883cf182650ba895a87cf23","versionStart":"2015-06-01","quote":"Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030301d4f9e9ab5b88e93c49","versionStart":"2019-10-01","quote":"§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 (the paragraph is worded in the passive and names no builder). The supervising expert issues the certificate.","evidenceIds":["e2","e3"]},"action":{"text":"Has the bund and foundation built according to a code of good practice under the supervision and directions of the listed expert, and for class 1 or 2 stores obtains the expert's certificate.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e4"]},{"text":"Fixed tanks with an individual water capacity of 10,000 l or more.","evidenceIds":["e2"]},{"text":"The supervising expert is an architect, a civil engineer-architect, a civil construction engineer or an industrial engineer in construction.","evidenceIds":["e2"]},{"text":"For stores classified in class 1 or 2, the expert confirms in a certificate that the expert accepts the code of good practice used and that it was followed.","evidenceIds":["e3"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.3.17 § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending; tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection; tanks notified before 1 July 1993 under title I of VLAREM): the distance and prohibition rules and the provisions of the section on the construction and installation of the tanks, the associated pipes and the filling point do not apply to them (§ 2); the text there does not name the bund or the foundation. By way of derogation from § 4, existing tanks that are not part of a tank park had to comply with art. 5.6.1.3.6 by 1 January 2003 (§ 6). A replacement tank meets all rules of the chapter except the separation distances (§ 5).","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Above-ground tanks of flammable liquids not classified before 1 June 2015 and classified in rubric 6.4 from that date: the distance and prohibition rules, the separation distances and the section's provisions on the construction and installation of the tanks, the associated pipes, the bund, the filling place and the filling point do not apply (art. 5.6.1.3.18 § 1); those that are not part of a tank park comply with art. 5.6.1.3.6 by 1 June 2020 at the latest, unless the permit says otherwise (§ 4); a replacement tank meets all rules of the section except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"Individual water capacity of 10,000 l or more.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.3.6 and 5.6.1.3.2 as '01/06/2015 - ...', art. 5.6.1.1.1 as '01/06/2015 - ...', art. 5.6.1.3.17 as '01/10/2019 - ...' and art. 5.6.1.3.18 as '23/02/2017 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42): this record states art. 5.6.1.3.6 § 1 only; the other rules of arts. 5.6.1.3.2 and 5.6.1.3.6 are stated in lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-fad4db37-a539-403d-b13a-65f742923bd3, lk-2a894660-847c-4cfe-8a49-cebc8a0efa99, lk-22ddbc40-4f2d-419d-809f-a4e0c8085988, lk-b2ee843e-4329-4339-8ce2-262e465bca76, lk-a9f72c59-4474-41b8-b682-dc5b8f922080. The classification rows of rubrics 6.4 and 17.3.2.1.1, the art. 1.1.2 definition and the content of annex 5.17.2 are no longer restated; the transitional rules of arts. 5.6.1.3.17 and 5.6.1.3.18 were added after two Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b).","Whether a store is classified under rubric 6.4, and in which class, follows the rubric 6.4 record (lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56); liquid fuels labelled GHS02 are classified under rubric 17.3 instead (lk-220d70e6-d147-496a-839b-95f0be4b5c32) and fall under chapter 5.17. Whether a particular depot, yard or site tank is classified is not concluded here.","Art. 5.6.1.3.17 § 4 (compliance of existing tanks by 1 August 1999 or 2001, except the construction and placement of tanks and pipes and the construction and tightness of the bund of tank parks) and art. 5.6.1.3.18 § 7 (tanks permitted before 1 June 2015 under the former rubrics 17.2 or 17.3) were read and are not claimed; art. 5.6.1.3.18 §§ 1, 4 and 7 are also stated in lk-83637f00-8b4d-4643-96f6-e080808f3ffc. Read together, §§ 2 and 6 of art. 5.6.1.3.17 suggest that existing tanks in a tank park are not bound by art. 5.6.1.3.6; the text does not say so expressly.","For Flie: a construction company may be the contractor that builds a bund or tank foundation; Flie may hold the related documents as the company's own records but must not decide that a threshold is met or that the work complies.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.6.1.3.6 § 1 (expert supervision and certificate)."},{"type":"DEPENDS_ON","target":"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56","evidenceIds":["e4"],"note":"Scope is rubric 6.4 (art. 5.6.1.1.1 § 1); whether and in which class a store is classified is stated in the rubric 6.4 record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e5","e1"],"note":"Latest start among the quoted parts: art. 5.6.1.3.17 on existing tanks is archived in the version from 1 October 2019. VLAREM II art. 5.6.1.3.6 § 1, on building the bund and foundation under an expert's supervision, itself dates from 1 June 2015 and art. 5.6.1.3.18 from 23 February 2017, so the duty applied earlier. The deadlines for older tanks stated as exceptions (1 January 2003 and 1 June 2020) are separate from this start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c25c1a67-0f33-4547-8a69-18f04a97aa41

- inputSha256: `5a654778c96e97615ec4fe5d5f94f8d1e0af48cbafc424ecbec7ae5faa421a75`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (context), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (cited), flemish-vlarem-ii-1995/p-375f99e3241d22a107c49115 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c25c1a67-0f33-4547-8a69-18f04a97aa41","kind":"obligation","title":"VLAREM II art. 4.1.5.2 (version from 23 February 2017): all documents and data that must be given to the authorities under VLAREM II and the environmental-permit implementing decree for the operation of classified installations must also be made available to the employee representatives in the works council and to the committee for prevention and protection at work; failing both, to the union delegation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f725a91dfe35a4f57c26d2e","versionStart":"2017-02-23","quote":"Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f725a91dfe35a4f57c26d2e","versionStart":"2017-02-23","quote":"moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f725a91dfe35a4f57c26d2e","versionStart":"2017-02-23","quote":"Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming."}],"actor":{"text":"The operator of a classified installation that must give documents or data to the authorities.","evidenceIds":["e1"]},"action":{"text":"Also makes those documents and data available to the employee representatives in the works council and to the committee for prevention and protection at work.","evidenceIds":["e2"]},"exceptions":[{"text":"Where neither body exists, they are made available to the union delegation of the company.","evidenceIds":["e3"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-2f725a91dfe35a4f57c26d2e.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.5.2 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the version of art. 4.1.5.2 quoted here (from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.5.2. The industrial-emissions decree replaces section 4.1.9 (art. 15); its new art. 4.1.9.5.1 § 1, 2°, b) separately requires the operator of a class 1 or 2 installation to make available to the committee for prevention and protection at work the documents the company must give to the authorities under environmental rules (proposed in lk-c4fa447f-4bf6-4289-adaa-a61a01c827da and lk-21e9ab0d-0431-4b23-8a70-2689a68b2ed6). That rule overlaps with art. 4.1.5.2 and does not replace it. The version from 23 February 2017 of art. 4.1.5.2 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 197 (p-c7509d8477e9800a122043ae) inserts the words that refer to the decree of 27 November 2015 itself ('en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten', in quote e1). The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Small construction companies often have neither a works council, a committee nor a union delegation; the article does not say what happens then. Whether the duty is triggered by each submission or by a request was not researched.","For Flie: if Flie stores environmental submissions, an office reminder to share them with the employee bodies is possible; Flie must not distribute them automatically.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac

- inputSha256: `57a0aa4120d4727fb1bfad302102be10595b515af270a798fcca8d616a304215`
- dependencyDigests: `{"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e": "45ef672dc0222bdc4afa2be510c7ce127be0a8fa571994511b7f9131099cc9aa"}`
- passages: flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac","kind":"reference","title":"Scope and context of VLAREM II art. 6.2.2.1.2 § 5 (version from 8 April 2025) on discharging dewatering water, whose cascade condition and discharge limits are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e: the limits bind dewatering water whose discharge is not classified; section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted; rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53, which outside protection zone type III exempts, among others, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres for at most fourteen days, the flows of all extractions of one environmental-technical unit counted together; rubric 3.8 classifies the discharge of dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5 but does not classify in that rubric four cases (no annex 2C hazardous substances above the assessment values; none above ten times those values at most 1,000 m³ a day for at most six months; water other than potentially polluted water at most 1,000 m³ a day for at most six months or for public line infrastructure for the duration of the works), which are therefore reached by the limits unless another subrubric classifies them, while a discharge classified under rubric 3.8 is not; the express consent of the sewage plant operator for volumes above 10 m³ an hour is set by § 5, while the integral water policy decree ties the sanitation contract for water from a bronbemaling to a written permission of the Vennootschap under a VLAREM II provision that the current text no longer has","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5."},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"De volgende inrichtingen zijn niet ingedeeld in deze rubriek:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit;"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden;"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden;"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken."},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"}],"actor":{"text":"Whoever discharges dewatering water whose discharge is not classified; the paragraph names no specific person (on a building site this may be the contractor, a specialised dewatering company or the client, depending on who runs the dewatering).","evidenceIds":["e1","e2"]},"action":{"text":"Reads the cascade condition and discharge limits of art. 6.2.2.1.2 § 5, stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, together with the scope and context below: which dewatering discharges they reach, where section 6.2.2 applies, and how the plant operator's consent relates to the sanitation contract of the water policy decree.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"The rule itself (stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): dewatering water may be discharged only when the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allow it.","evidenceIds":["e1"]},{"text":"The limits of § 5 bind dewatering water whose discharge is not classified; the limits themselves (pH between 6.5 and 9 or the natural groundwater pH, BOD5 at most 25 mg/l, suspended solids at most 60 mg/l) are quoted here only to fix what the scope statements refer to and are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"The rule itself (stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): volumes above 10 m³ an hour are discharged only into a public sewer connected to a sewage treatment plant, after the express consent of that plant's operator.","evidenceIds":["e7"]},{"text":"Section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted (this scope is stated as a rule in lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","evidenceIds":["e8","e9"]},{"text":"Context from the classification list: rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53 (note 2 h), also stated in lk-a0aeede0-3e44-43cd-99b8-f90a41631124), and rubric 53 does not classify, outside protection zone type III, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres below ground level for at most fourteen days after start-up. These flow limits are not counted per extraction: the flows of all groundwater extractions that belong to one environmental-technical unit are added together. Several dewaterings in one unit that each stay below a limit but together exceed it are therefore classified; whether their discharge is classified then follows from rubric 3.8.","evidenceIds":["e10","e11","e12","e13","e22"]},{"text":"Context from the classification list, rubric 3.8 (version from 3 November 2026; its classes are stated in lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506): rubric 3.8 classifies the discharge of dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5, but does not classify in that rubric the discharge, with or without a treatment installation, of dewatering water that a) contains no annex 2C hazardous substances in concentrations above the assessment values of art. 4.2.9.1 § 3, 4°; b) contains none above ten times those values, at most 1,000 m³ a day for a dewatering of at most six months; c) is other than potentially polluted dewatering water, at most 1,000 m³ a day for a dewatering of at most six months; or d) is other than potentially polluted dewatering water, at most 1,000 m³ a day for a dewatering for public line infrastructure for the duration of the works. Such a discharge, unless another subrubric of rubric 3 classifies it, is dewatering water whose discharge is not classified and is reached by the limits of § 5; a discharge classified under rubric 3.8 is not.","evidenceIds":["e2","e16","e17","e18","e19","e20","e21"]},{"text":"Context from the integral water policy decree (art. 2.6.2.1 §§ 1 and 2, 3°, stated as a rule in lk-84133a1c-d40c-4a0c-886d-54385754537d): the sanitation contract the Vennootschap concludes covers waste water from a bronbemaling for which its written permission was obtained under VLAREM II art. 5.53.6.1.1 § 2, and that water must be covered by a permit or by such a permission; the permission precedes the contract and is not the contract itself.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Rubric 53 exception d (context): less than 1,000 m³ a day, less than 10,000 m³ a year, lowering at most 4 m, at most 14 days. The flows are the total of all extractions of one environmental-technical unit.","evidenceIds":["e13","e22"]},{"text":"Rubric 3.8 exceptions (context): b) to d) at most 1,000 m³ a day; b) and c) for a dewatering of at most six months.","evidenceIds":["e19","e20","e21"]}],"limitations":["Force: the archive shows this version of art. 6.2.2.1.2 (from 8 April 2025) as current, also in the archived copy with the versions in force on 13 December 2026. The authentic Belgian Official Gazette text was not checked. None of three later amending decrees in the archive (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends this article.","Rubric 3 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026, current on 9 December 2026). That version follows the industrial emissions decree of 1 October 2026 (art. 41, from 3 November 2026), which in rubric 3 changes column 6 of 3.4, 3° and 3.5, 3° and replaces 3.6 (41° to 43°, passage p-3c778e731f9b934ca7954a82), besides the column changes for the whole list (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007); it does not name note 2 h) on dewatering water. Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); until round 3 (10 December 2026) it was read from the old plain-text copy of VLAREM II (p-e81a5ebb6b77c37ef6410193), whose quoted wording is the same. The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, FUTURE_EFFECTIVE, passages p-2401220003f4a1da2fe91e35 and p-f912e455fc910fd6a3557208), the only future version Codex listed on 10 December 2026, was compared line by line with the current one: it changes only subrubric 53.3 (drainage: 3° split into a) near a habitat directive area, class 2, and b) other, class 3; 4° covers all other drainage near the protected areas it names instead of only new drainage), and every rubric 53 quote here occurs unchanged in it, so the rubric 53 exceptions and the subrubric 53.2 thresholds read the same from 26 September 2027 unless a later amendment changes them. The version from 3 November 2026 follows the Flemish government decree of 1 October 2026 on industrial emissions (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41, from 3 November 2026): in rubric 53 it only removes ', 53.9' from 53.3, repeals 53.9 and removes the letter P from column 6 of 53.11 (198° to 200°, passage p-02e49d3263ad2bafba30f754), and for the whole list it renames column 6 and repeals column 7 (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007, with art. 40 for the legend); rubric 53's exceptions and subrubric 53.2 are not named in it.","Scope of the limits: § 5 binds dewatering water 'dat voor de lozing niet ingedeeld is'. In the rubric 3 text read (version from 3 November 2026), two provisions leave such a discharge unclassified: note 2 h) (dewatering water exempted in rubric 53) and the four cases a) to d) that rubric 3.8 does not classify 'in deze rubriek' (p-038ce67f10dff6c94c3455a6). A discharge classified under rubric 3.8 (class 3, 2 or 1 according to flow, duration and hazardous-substance content; see lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506) is outside these limits; its own conditions were not analysed here. What stays open: whether another subrubric of rubric 3 (such as 3.4 on industrial waste water) can classify a discharge that rubric 3.8 leaves unclassified, which the texts read do not state; whether dewatering water within exception a) or b) is 'niet-verontreinigd bemalingswater' within section 6.2.2 (art. 6.2.2.1.1 § 1, 4°), a term not defined in the texts read; and how a given dewatering is assessed as 'potentieel verontreinigd bemalingswater', which art. 1.1.2 defines (read in the Codex copy flemish-vlarem-ii-1995-codex-2026-12-13, not quoted here) by reference to extraction points on or within twenty metres of a parcel that is risk land, has had a decree soil investigation or a damage case, or is under official groundwater-use restrictions. Rubric 53 exception d applies only outside protection zone type III; in water-catchment areas and protection zones the 1985 decrees (archived as flemish-water-catchment-activities-decree-1985 and flemish-water-catchment-delineation-decree-1985) apply and were not analysed for dewatering.","The cascade itself is stated for subrubric 53.2 in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c; arts. 5.53.6.1/1.3 (subrubric 53.5, dewatering of constructions and grounds) and 5.53.6.5.2 (pumping tests) are only named here. Whether several dewaterings on or around a site form one environmental-technical unit depends on the facts and is not decided here; the definition in art. 1.1.2 is not quoted.","Plant operator's consent and the sanitation contract (round 3, 10 December 2026): art. 2.6.2.1 of the integral water policy decree as coordinated on 15 June 2018 (flemish-integral-water-policy-decree-2018-codified, version from 23 January 2023, passages p-638b4e6340bf9254e701d353 and p-e00d013f49a9c02a4fff279b) has the Vennootschap of art. 2.6.1.1.1 (which the 2014 decree names as nv Aquafin) conclude a sanitation contract with the operator at the operator's request or where the permit imposes one; the contract covers the treatment of waste water from a 'bronbemaling' for which a written permission (schriftelijke toelating) of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1 § 2, and § 2, 3° requires the water to be covered by a permit or by such a permission. What the text shows: the permission and the contract are two different things, the permission coming first and the contract covering the treatment of the water discharged under it, so the consent is not itself the sanitation contract. What it does not show: the current art. 5.53.6.1.1 (version from 8 April 2025, quoted as e1 in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c) has a single paragraph on scope and no § 2; the consent is now in art. 5.53.6.1.3 § 5 and art. 6.2.2.1.2 § 5 as the 'uitdrukkelijke toelating van de exploitant van die installatie'. The water-decree version predates that change, so whether its reference now means that express consent, and whether the plant operator is always the Vennootschap, is not stated in the texts read. The 2014 decree on discharging industrial wastewater onto a public sewage treatment plant (flemish-sewage-plant-discharge-decree-2014) defines 'bronbemaling' as subrubric 53.2 dewatering (art. 1, 18°, p-c19928d3461a2b074766f8d5) and lists what an application to nv Aquafin for a sanitation contract for a bronbemaling contains: the operator's identification, location, estimated flow, make and serial number of the flow meters, start and end date and the acknowledgement of the notification (art. 22, p-e37d94f053dd73f3715687cc).","Section 6.2.2 applies only where the municipal zoning plan is definitively adopted (lk-a0aeede0-3e44-43cd-99b8-f90a41631124). Whether water is 'non-polluted' is not defined here.","The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) differs from the current cascade and is repealed: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, from 31 March 2012 according to Codex; see the limitations of lk-a0aeede0-3e44-43cd-99b8-f90a41631124.","For Flie: a site that uses dewatering could carry company-entered data on the discharge point (surface water, rainwater drain, separate rainwater sewer or public sewer), the start and end dates and the reference of the plant operator's consent where the sewer receives more than 10 m³ an hour. Flie must not decide that water is non-polluted, that a step of the cascade was impossible, that a discharge meets the limits or that consent was obtained; it may keep what the company enters and show the text as unvalidated research.","The cascade condition and the discharge limits are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e. This record is a reference record and holds only the scope of the section, the classification context of rubrics 3 and 53 and the context of the integral water policy decree.","The table of contents of the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 2.3.4.2. tot 3.7.' (which holds rubric 3.8) as 03/11/2026 - ..., art. 6.2.2.1.1 as 04/10/2014 - ... and art. 6.2.2.1.2 as 08/04/2025 - ..., with no later or future version.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e","evidenceIds":["e1","e2"],"note":"The cascade condition and discharge limits of art. 6.2.2.1.2 § 5 are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e; this record holds only their scope and context."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11","e16","e1","e8","e14","e22"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubrics 3 and 53) is quoted in its version from 3 November 2026. Art. 6.2.2.1.2 stands in the archived Codex Vlaanderen in its version from 8 April 2025, so for the main rule the date is later than strictly necessary. The scope article 6.2.2.1.1 dates from 4 October 2014 and the quoted Art. 2.6.2.1 of the integral water policy decree from 23 January 2023. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-da869569-47a9-4349-a4ba-d0e85838fd20

- inputSha256: `31c4f9e6aa7a67d66ae4c2fb811493d10028bfe1f17991aa5cc7966ad6e3e89f`
- dependencyDigests: `{"lk-b380981e-24ca-42cd-a683-95e77faaf170": "9fc9117c7229ee2c07eef530c2a886dec22efb13d4ae544a44ce39e48839adc3", "lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5": "272ddab096122686430517e4cccf096e6774bd89aeb83664cfd64e760376a3e2"}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (cited), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (context), flemish-vlarem-ii-1995/p-435c3cb5be66d57deba089f5 (cited), flemish-vlarem-ii-1995/p-99891934c77ec615385ddb73 (cited), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-d6672cf9ac46a2a5c0f41392 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-e05dee7b198202cc361d4e65 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b676a91dc5a6ee89cc2251b3 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-3c27fd37ca4567bcf068f208 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-d662304ef38718d482b98013 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-8da3ef28a6ed45f73dcf409a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-ff341806cdbf251482f1705d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8e1d8b37645c63ceb22ed5d2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-49efa7a1972290509f95e658 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-563800b3cfc8e5b3ae735a3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da869569-47a9-4349-a4ba-d0e85838fd20","kind":"exception","title":"VLAREM II art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6 (existing underground tanks, versions from 1 January 2025): a leak-detection system is not compulsory for an existing tank inside a water-catchment area or protection zone with an individual water capacity below 5,000 l (for dangerous liquids: group 2 only), nor outside such zones below 10,000 l for flammable liquids and group 2 dangerous liquids or below 5,000 l for group 1 dangerous liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21b3ce47e643b0f82c0add35","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-435c3cb5be66d57deba089f5","versionStart":"2025-01-01","quote":"Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:\n1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;\n2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-99891934c77ec615385ddb73","versionStart":"2025-01-01","quote":"§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e15","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b676a91dc5a6ee89cc2251b3","versionStart":"2025-01-01","quote":"3° in paragraaf 5, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;"},{"id":"e16","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-8da3ef28a6ed45f73dcf409a","versionStart":"2025-01-01","quote":"3° in paragraaf 6, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;"},{"id":"e17","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."},{"id":"e18","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-49efa7a1972290509f95e658","quote":"is het niet verplicht om de houder uit te rusten met een lekdetectie."}],"actor":{"text":"Operator of an existing underground tank for flammable liquids (art. 5.6.1.2.11) or for dangerous liquids of group 1 or 2 (art. 5.17.4.2.11), existing in the sense of § 1 of those articles.","evidenceIds":["e2","e8"]},"action":{"text":"Need not equip the existing tank with a leak-detection system when it falls below the capacity thresholds.","evidenceIds":["e2","e3","e8","e9"]},"conditions":[{"text":"Inside a water-catchment area or protection zone: individual water capacity below 5,000 l (for dangerous liquids, only group 2 liquids).","evidenceIds":["e2","e8"]},{"text":"Outside such zones: below 10,000 l for flammable liquids and group 2 dangerous liquids; below 5,000 l for group 1 dangerous liquids.","evidenceIds":["e3","e9"]}],"exceptions":[{"text":"When an existing tank is replaced, the new tank meets all rules of the decree except the separation distances (art. 5.6.1.2.11 § 6, art. 5.17.4.2.11 § 7); the exemption is written for existing tanks.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e7"]}],"quantities":[{"text":"Thresholds of 5,000 l and 10,000 l individual water capacity.","evidenceIds":["e2","e3","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.11 and 5.17.4.2.11 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","The leak-detection exemptions for underground tanks first classified on 1 June 2015 (art. 5.6.1.2.12 § 3 and art. 5.17.4.2.12 § 3) are stated in lk-a1bd828c-bbe9-43f8-b51d-57a1ef99b3ca and lk-d940895f-b24d-49ae-ba12-21b6525e7737, not here. Art. 5.17.4.2.11 § 6 has no exemption for group 3 dangerous liquids, and no exemption for group 1 inside the zones. Whether a tank is an existing tank depends on permit history Flie cannot verify.","LR5 improvement 2026-12-24: narrowed to the existing-tank exemptions of art. 5.6.1.2.11 § 5 and art. 5.17.4.2.11 § 6, because the art. 5.6.1.2.12 § 3 and 5.17.4.2.12 § 3 exemptions (former evidence e4-e6 and e10-e12) are held by the active records named above; the replacement rule (e13, e14) and typed edges to the retrofit duty (lk-b380981e-24ca-42cd-a683-95e77faaf170) and the existing-tank definition (lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5) were added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"EXCEPTION_TO","target":"lk-b380981e-24ca-42cd-a683-95e77faaf170","evidenceIds":["e2","e8"],"note":"Exempts small existing tanks from the leak-detection part of the existing-tank retrofit duty of art. 5.6.1.2.11 § 4 and art. 5.17.4.2.11 § 5."},{"type":"DEPENDS_ON","target":"lk-cd42dfc7-80fe-4766-99e7-b33b77ee6fe5","evidenceIds":["e2","e8"],"note":"Which tanks are existing tanks is defined in § 1 (and for group 3 § 2) of the same articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e15","e16","e17","e18"],"note":"Art. 5.6.1.2.11, § 5 and art. 5.17.4.2.11, § 6 VLAREM II, versions from 1 January 2025, when arts. 15 and 40 of the Flemish decree of 6 September 2024 replaced \"lekdetectie\" by \"lekdetectiesysteem\". The exemption was the same in substance from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ddee66b7-4a51-492c-a506-62c2b523b05f

- inputSha256: `d66d2b00730e5ec1aad35f9de080f35b4f68ce157409e1222ec0504be1095964`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (cited), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (cited), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (context), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (cited), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (cited), flemish-vlarem-ii-1995/p-4cd7f8a87622a826c1a4ac89 (cited), flemish-vlarem-ii-1995/p-a56bdcf2e9b4cfdf5fe07d82 (cited), flemish-vlarem-ii-1995/p-e54b1929670da5b80b7ea8d7 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (context), flemish-vlarem-ii-1995/p-c97a5ee1dde2bda1758a9a6d (context), flemish-vlarem-ii-1995/p-44902fa42b579fdec8c3c1c5 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ddee66b7-4a51-492c-a506-62c2b523b05f","kind":"deadline","title":"VLAREM II arts. 5.16.1.8 § 2 and 5.17.3.1.8 §§ 1-2: the examinations by an environmental expert in the discipline of containers for gases or dangerous substances are repeated at least every five years from the commissioning examination and after each major change or repair (six years for vacuum-insulated gas storage tanks, but at most three years for checking their safety valves; a shorter term in the previous certificate prevails); for LPG tanks of at most 13,000 litres the periodic examination may be limited to an external examination, and above 13,000 litres the internal examination interval becomes twenty years while the external one stays five","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4cd7f8a87622a826c1a4ac89","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"}],"actor":{"text":"Operator of a gas installation (chapter 5.16) or a store of dangerous gases (section 5.17.3), such as a fixed LPG or propane tank, for which the decree prescribes expert examinations.","evidenceIds":["e5","e6"]},"action":{"text":"Have the periodic examinations carried out by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The five-year rule applies unless another term is set under § 1 of the article or in the following sections.","evidenceIds":["e1","e5"]},{"text":"A shorter maximum term set in the previous certificate must be respected.","evidenceIds":["e2"]}],"exceptions":[{"text":"LPG tanks of at most 13,000 litres: the periodic examination may be limited to an external examination.","evidenceIds":["e3","e8"]},{"text":"LPG tanks over 13,000 litres: internal examination at most every twenty years, external examination every five years.","evidenceIds":["e4","e9"]},{"text":"Safety valves of vacuum-insulated gas storage tanks are checked at most every three years instead of six (§ 1, 5° of both articles); the safety valves of other gas storage tanks are readjusted at least every ten years.","evidenceIds":["e10","e11"]}],"timing":[{"text":"At least every five years, counted from the commissioning examination, and after each major change or major repair; six years for vacuum-insulated gas storage tanks, except that their safety valves are checked at most every three years.","evidenceIds":["e1","e5","e7","e10","e11"]}],"quantities":[{"text":"13,000 litres capacity separates the LPG regimes.","evidenceIds":["e3","e4","e8","e9"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists arts. 5.16.1.8 and 5.17.3.1.8 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.16.1.8 and 5.17.3.1.8 in its table of contents only with the version '23/02/2017 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The two articles carry the same rule for chapter 5.16 (gases) and section 5.17.3 (stores of dangerous gases). Compared at review: § 1, b) is the same in both for LPG tanks and vacuum-insulated tanks. They differ for compressed-air vessels, which always need an internal examination: art. 5.16.1.8 sets the threshold at PS x V above 3,000 bar.litre (PS more than 4 bar gauge) or PS above 3,000 bar, art. 5.17.3.1.8 at a content above 300 litres. Other gas tanks need an internal examination as well, unless an expert's risk analysis shows no internal corrosion can occur. These points are not claimed here. Rubric 17.1.2.2 (annex 1, version from 3 November 2026, read at review) classifies every store of dangerous gases in fixed reservoirs: class 3 up to 3,000 litres water capacity, class 2 up to 10,000 litres, class 1 above.","§ 1 also allows the expert to change internal-examination intervals (up to ten years, or twenty in the permit) and to accept alternative methods; those options are not claimed here. The federal royal decree of 21 October 1968 on LPG stores is saved (source propane-butane-stores-royal-decree-1968) but was not compared for this proposition.","LR5 improvement 2026-12-24: the three-year maximum interval for checking the safety valves of vacuum-insulated tanks and the ten-year readjustment of other safety valves (§ 1, 5° of both articles, e10 and e11) are now stated, so the six-year term is not read as covering the safety valves; that point is also stated for art. 5.17.3.1.8 in lk-eebadd1d-c24b-4c03-ab25-849e8debb100. The vacuum-insulated six-year term and the LPG rules are now also quoted from art. 5.16.1.8 (e7 to e9), where the wording is the same.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5

- inputSha256: `8322a465300a108fa8554d747f42c67a269d5fc1d87d07019ce2a84cd6b8b5a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (context), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (cited), flemish-vlarem-ii-1995/p-898beabcb97888fa6bf65810 (context), flemish-vlarem-ii-1995/p-521422fd200c1c2bbc84c1ed (context), flemish-vlarem-ii-1995/p-f23226341a3f3e74ef99d384 (cited), flemish-vlarem-ii-1995/p-f5bef836f6ddc9fc88b4faa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5","kind":"obligation","title":"VLAREM II annex 5.17.2, point 1 (version from 1 January 2025, which by annex point 6 applies to tanks built from 1 January 2025): all openings and connections of a private heating-oil tank with a content of less than 5,000 kg are placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da22ed0b9544e428d3702f4d","versionStart":"2025-01-01","quote":"Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f23226341a3f3e74ef99d384","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"Not named: the sentence is in the passive voice. It is one of the construction rules of point 1 of annex 5.17.2, which much of the annex addresses to tank builders and to the experts who control construction.","evidenceIds":["e2"]},"action":{"text":"All openings and connections of the tank are placed above the maximum level of the stored fuel.","evidenceIds":["e2"]},"conditions":[{"text":"Private heating-oil tank (particuliere stookolietank) with a content of less than 5,000 kg.","evidenceIds":["e2"]},{"text":"This version of the annex applies to tanks built from 1 January 2025; unless otherwise provided, tanks built before that date meet annex 5.17.2 as it applied before 1 January 2025, which is not archived, so whether this rule applied to them stays unknown.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e2"]}],"timing":[{"text":"Annex version from 1 January 2025; tanks built from 1 January 2025.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Content of less than 5,000 kg.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.2 is shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists annex 5.17.2 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","For heating-oil tanks within the scope of chapter 6.5, art. 6.5.1.4 (version from 1 March 2009) sets a rule in nearly the same words without the 5,000 kg limit; it is stated in lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20 and was not re-examined here. How the two provisions relate for a given tank was not determined.","LR5 improvement 2026-12-25 (split from lk-da062a5b-217d-495e-bd77-e7b61fcb953d): after blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (finding f1 each, package lp-e1cf630e6654f8a995556405), the point 1 rule on openings and connections of private heating-oil tanks, which that record joined to the point 6 catch-up and exemption for tanks built before 1 January 2025, is stated here on its own and bounded to tanks built from 1 January 2025; the catch-up and exemption are stated in lk-6cdacea7-f4b5-4295-a551-03a72101e339.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-da062a5b-217d-495e-bd77-e7b61fcb953d","evidenceIds":["e2"],"note":"Atomic successor: annex 5.17.2, point 1 rule on openings and connections of private heating-oil tanks under 5,000 kg above the maximum fuel level (tanks built from 1 January 2025)."}]}
```

## lk-e27b644b-d2d5-48c6-ab60-229cafd9633e

- inputSha256: `6a94b4d37387abcac43d7aa4e9078c7282d647648a4e7886f899d8e2c11331a5`
- dependencyDigests: `{"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be": "23972c06575c973ffa52259a7a4615d93da06db92ed9839b51c38e045edf785b"}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e27b644b-d2d5-48c6-ab60-229cafd9633e","kind":"exception","title":"VLAREM II arts. 5.6.1.2.8 § 3, first subparagraph, and 5.17.4.2.8 § 3, first subparagraph (underground tanks, versions from 1 January 2025): for tanks outside water-catchment areas and protection zones, the inspection periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated; the method and the criteria for setting the maximum term for re-inspection are recognised by the Environment department competent for the environmental permit, and it must also be shown that the method serves as a basis for preventing the environmental damage that can arise from the first inspection with it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b6ab68ec5b9a37883d709caf","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04520f92d1dcb01a7a7d1822","versionStart":"2025-01-01","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem."}],"actor":{"text":"Applies to classified underground tanks for flammable or dangerous liquids located outside water-catchment areas and protection zones; the paragraph names no actor. It qualifies the periodic inspections of §§ 1 and 2, which the operator must have carried out.","evidenceIds":["e2","e4"]},"action":{"text":"The inspection periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The tank lies outside water-catchment areas and protection zones.","evidenceIds":["e2","e4"]},{"text":"The control method and the associated criteria for determining the maximum term for re-inspection are recognised by the Environment department competent for the environmental permit.","evidenceIds":["e2","e4"]},{"text":"In addition it is shown that the control method serves as a basis for preventing the environmental damage that can arise from the first inspection with this system.","evidenceIds":["e2","e4"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e3"]}],"limitations":["Force: the Codex Vlaanderen copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.6.1.2.8 and 5.17.4.2.8 in the version from 1 January 2025 with an open end date and no later or future version (table of contents, p-6cf065d4707699eace3f6f04 and p-39b4abca03006c1a136b1289), and its text of both articles is identical to the archived copy quoted here (SHA-256 1acee144…). A Codex consolidation is not the Belgian Official Gazette; the authentic Gazette text and the amending decrees were not read.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","The periodic inspections and their periods (§§ 1 and 2) are stated in lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be; this record is linked to it as an exception. Which control methods have been recognised, and the maximum re-inspection terms set under them, are not in the archived texts and stay unknown.","LR5 improvement 2026-12-23: split from the compound record lk-99725d9a-a75f-4ef8-b593-52e9f5f94850, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b) found joined this deviation from the inspection periods with the separate rule on the date of definitive decommissioning; this record states the deviation only. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99725d9a-a75f-4ef8-b593-52e9f5f94850","evidenceIds":["e2","e4"],"note":"Atomic successor: § 3, first subparagraph (deviation from the inspection periods)."},{"type":"EXCEPTION_TO","target":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","evidenceIds":["e2","e4"],"note":"§ 3, first subparagraph, allows a departure from the periods of §§ 1 and 2 ('van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden')."}]}
```

## lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04

- inputSha256: `3eb1b5e2f134c9e7877683778a265bcd03bd90de0da48656b67f9ae4b42a85dc`
- dependencyDigests: `{"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9": "f37f66f1bd98728fd77ecc0f0805aab77bd5f31364ee7b223a8ea7a9ef628f32", "lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a": "c976c0705e4c23e39cc9f3d14fa45def5bb197faa5f327c03a7e56ce2cabd9ac", "lk-6dae2550-2efe-4010-974f-b8bb62fc12a2": "e199cc5ca4fba4ed9bbe2f87d21f5ae1b938fafb43ec674ab4ce7757ae7aba2f"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-715f114a8cfdd6080769c370 (context), flemish-vlarem-ii-1995/p-c6c3d3674378628b99850d9e (cited), flemish-vlarem-ii-1995/p-95627f356b66439df1b67ae2 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (context), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (cited), flemish-vlarem-ii-1995/p-0d1f5835c5a2a44116480c61 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context), flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.2, 3.2.1 and 3.4 (hydrocarbon separators, version from 1 January 2025; binding through art. 4.2.3bis.5 for every hydrocarbon separator imposed in the environmental permit and, taking the annex into account, through art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, at tank loading areas): without prejudice to art. 4.2.3bis and to points 52 or 53 of annex 5.3.2, a hydrocarbon (KWS) separator is required to prevent the discharge of hydrocarbon-polluted rainwater, with a coalescence filter or equivalent system when it discharges to surface water; it meets the applicable European standards, including on nominal size and inspections, only CE-marked separators are allowed, and a correct calculation of its nominal size and class is available before installation; separators comply by 1 January 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6c3d3674378628b99850d9e","versionStart":"2025-01-01","quote":"De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0a268e1fb586c12b5a395f2","versionStart":"2019-10-01","quote":"Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd."}],"actor":{"text":"Operator of a classified installation or activity whose environmental permit imposes a hydrocarbon separator (art. 4.2.3bis.1 and 4.2.3bis.5), whether or not it serves a tank installation; and operator of a classified store of flammable liquids (art. 5.6.1.1.10) or dangerous liquids (art. 5.17.4.1.16) whose loading-area collection system is set up taking annex 5.17.7 into account. The annex point is worded in the passive and names no addressee.","evidenceIds":["e3","e12","e13","e14","e16"]},"action":{"text":"Uses a CE-marked hydrocarbon separator meeting the applicable European standards, with a coalescence filter or equivalent for discharge to surface water, and has a correct calculation of its nominal size and class available before installation.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Either the hydrocarbon separator is imposed as a condition in the environmental permit for the classified installation or activity (art. 4.2.3bis.1), and art. 4.2.3bis.5 (from 1 January 2025) then requires it to meet annex 5.17.7; or it forms part of the collection system of a tanker standing place or filling zone that the operator of a store of flammable or dangerous liquids sets up taking annex 5.17.7 into account (art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, g).","evidenceIds":["e12","e13","e14","e16"]},{"text":"A hydrocarbon separator is required to prevent the discharge of rainwater polluted with hydrocarbons. Point 3.1 of the annex states that rainwater falling on the liquid-tight floors of loading areas is led through a hydrocarbon separator or another suitable collection system and discharged in a controlled way (stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9); this record does not conclude when another collection system suffices instead of a separator.","evidenceIds":["e3","e18"]},{"text":"When discharging to surface water the separator also has a coalescence filter or equivalent system.","evidenceIds":["e3"]},{"text":"The separator meets the applicable European standards, among others on nominal size and inspections; only separators with CE marking are allowed.","evidenceIds":["e4"]},{"text":"A correct calculation of the nominal size and class of the separator is available before its installation.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without prejudice to art. 4.2.3bis of the decree on the operation and maintenance of a hydrocarbon separator and to points 52 or 53 of annex 5.3.2.","evidenceIds":["e2"]},{"text":"The loading-area route does not apply to stores intended only for heating buildings, to class 3 stores of flammable liquids (art. 5.6.1.1.10, third subparagraph) or to class 3 stores of group 2 dangerous liquids (art. 5.17.4.1.16, third subparagraph): those articles state that the first subparagraph, 6°, does not apply to them. These exclusions concern only that 6°; art. 4.2.3bis contains no such exclusion, so a separator imposed in the permit remains bound through art. 4.2.3bis.5.","evidenceIds":["e15","e17"]},{"text":"In derogation from the first subparagraph, 6°, of art. 5.6.1.1.10 and of art. 5.17.4.1.16, the environmental permit may allow equivalent provisions or measures.","evidenceIds":["e15","e17"]}],"timing":[{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest.","evidenceIds":["e11"]},{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","Art. 4.2.3bis.1 to 4.2.3bis.5 were read in the archived Codex text for the LR5 improvement of 2026-12-24 (arts. 4.2.3bis.1-4 are stated in lk-6dae2550-2efe-4010-974f-b8bb62fc12a2); annex 5.3.2 points 52-53 were not read. The further exceptions and transitional rules of art. 5.6.1.1.10 and 5.17.4.1.16 for the loading areas are stated in lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a and lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9.","LR5 improvement 2026-12-23: split from the compound record lk-bb590064-21a2-48c1-a13f-4500e422c68e, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the requirement for and design of the separator (points 3.2 and 3.2.1) with the point 3.4 deadline. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-93f5ff574fb315b42e1c4ec3) found the scope too narrow and, for heating-only and class 3 stores, too broad, the actor, title and conditions now name the two linking routes (art. 4.2.3bis.1 and 4.2.3bis.5 for permit-imposed separators; art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, for tank loading areas), and the exclusions and permit-equivalent derogation of the loading-area route were added with quotations from the archived Codex text.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after a blind Opus final review (claude-w25-rev-a, package lp-916572c054756b06fc397281)): point 3.3 of annex 5.17.7 ('Andere opvangsystemen') says that hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water, and that alternatives for collection are then provided; that limit on when a separator is the suitable system is stated in lk-6d324318-4de9-4259-832a-4f4ec44387b9, not here.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp, after the blind Opus final reviews of package lp-84bc308495602d780a299ab2, claude-w25-rev-a): the condition on the separator requirement now names the point 3.1 alternative of another suitable collection system for rainwater on liquid-tight floors, quoted from the archived VLAREM II text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb590064-21a2-48c1-a13f-4500e422c68e","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: separator requirement, standards, CE marking and sizing (points 3.2 and 3.2.1)."},{"type":"DEPENDS_ON","target":"lk-6dae2550-2efe-4010-974f-b8bb62fc12a2","evidenceIds":["e2","e12"],"note":"Point 3.2 applies 'met behoud van' art. 4.2.3bis, and art. 4.2.3bis.5 makes the permit-imposed separator of art. 4.2.3bis.1, stated in the target, meet annex 5.17.7."},{"type":"DEPENDS_ON","target":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","evidenceIds":["e14","e15"],"note":"Art. 5.6.1.1.10, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."},{"type":"DEPENDS_ON","target":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","evidenceIds":["e16","e17"],"note":"Art. 5.17.4.1.16, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e97fbcab68be4500a9040df6 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 5.65.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 65 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-27ddae99831f2ceaf0d166c7 (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART. 6.2.2.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9fa488ce669974468b0ae124 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§1. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden wanneer de openbare weg van openbare riolering is voorzien met uitzondering van lozingen gelegen in het individueel te optimaliseren buitengebied. Voor woningen gelegen in het centrale gebied, collectief geoptimaliseerd buitengebied of collectief te optimaliseren buitengebied kan hiervan worden afgeweken als de afstand tussen de woongelegenheid of het lozingspunt en de openbare riolering meer dan 250 meter bedraagt, of als de aansluiting moet uitgevoerd worden via een of meerdere percelen van derden. Bij afwijking worden de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 6.2.2.4, nageleefd.
```

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-f50a3374425bce14aea75a4d (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 2. Uitsluitend LPG-recipiënten welke zich aan boord van motorvoertuigen bevinden en dienstig zijn als brandstoftank mogen worden gevuld.
LPG-recipiënten met een inhoudsvermogen kleiner dan of gelijk aan 120 liter mogen evenwel worden gevuld mits naleving van de volgende voorwaarden:
1° de tanks zijn voorzien van voetsteunen, een vulaansluiting met dubbele terugslagklep, een gasfase-afname, een vloeistofstandaanwijzer, een veiligheidsklep en een proefkraan ter controle van de maximale vulling;
2° de tanks mogen niet worden gevuld door zelfbediening; ze mogen slechts worden gevuld door de exploitant of door een behoorlijk op de hoogte gebrachte aangestelde nadat deze er zich heeft van vergewist dat bedoelde tanks zijn voorzien van hogervermelde uitrustingen, dat de tanks de beproevingsdatum en ijkstempel voorgeschreven in artikel 5.16.4.2.1. dragen , dat de termijn van herbeproeving niet overschreden is en dat het niet gaat om tanks, die duidelijk een dichtheidsdefect of een andere abnormaliteit die een aanduiding vormt voor een risicoverhoging vertonen.
```

### flemish-vlarem-ii-1995 p-21a789b4f2f0ea78fa7f8745 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
§ 3. De exploitant van het bevoorradingsstation moet een bevoegd persoon zijn, volledig op de hoogte van de exploitatie van het bevoorradingsstation en van de maatregelen die te nemen zijn, in geval er zich een incident voordoet. De exploitant moet zich ervan verzekeren dat zijn aangestelde eveneens aan deze eisen beantwoordt.
Bij een lpg-station moet de exploitant of zijn aangestelde tijdens de bedrijfsuren in het bevoorradingsstation bestendig aanwezig zijn en zelf de vuloperaties verrichten of toezicht houden vanuit de controlecabine.
Bij een niet publiek toegankelijk bevoorradingsstation moet de exploitant of zijn aangestelde tijdens de bedrijfsuren van het bevoorradingsstation aanwezig zijn in de ingedeelde inrichting of activiteit en zelf de vuloperaties verrichten of toezicht hierop houden, maar de aanwezigheid van een controlecabine is niet verplicht. Toezicht tijdens de vuloperaties is niet vereist als werknemers een gepaste opleiding hebben genoten.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-c222253d-cf7f-44b2-bc62-b358df08778e)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-406a8c8321bf296eb0375225 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
ART. 5.6.1.3.2. (vanaf 2015-06-01)
De vaste houders worden gebouwd volgens bijlage 5.17.2.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-7092161ec63f90199ddea7d5 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
ART. 5.6.1.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-e883cf182650ba895a87cf23 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-1995 p-d14bc45906dd7746318d0fe8 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§2. Vaste houders dienen op een steunblok of -vlak van voldoende afmetingen geplaatst te worden om te beletten dat de belasting ongelijke inzakkingen veroorzaakt, waaruit een gevaar voor kanteling of voor breuk zou kunnen ontstaan. Voor de opstelling van houders met een individueel waterinhoudsvermogen vanaf 50.000 l wordt een stabiliteitsstudie gemaakt door de deskundige, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-0751baa7d49015bbe83d08cf (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§7. In bestaande tankenparken voor de opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (context by lk-c25c1a67-0f33-4547-8a69-18f04a97aa41)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (cited by lk-c25c1a67-0f33-4547-8a69-18f04a97aa41)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-375f99e3241d22a107c49115 (context by lk-c25c1a67-0f33-4547-8a69-18f04a97aa41)

```text
ART. 4.1.5.5. (vanaf 2017-02-23)
De exploitant bezorgt op verzoek van de instanties die belast zijn met het uitvoeren van een evaluatie, vermeld in artikel 1.4.4.1, alle gegevens die met toepassing van artikel 1.4.5.1.1, § 1, tweede lid, worden gevraagd.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-435c3cb5be66d57deba089f5 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Voor bestaande houders voor opslag van gevaarlijke vloeistoffen van groep 2 die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen:
1° minder dan 5000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 1;
2° minder dan 10.000 liter bedraagt als het gaat om de opslag van gevaarlijke vloeistoffen van groep 2.
```

### flemish-vlarem-ii-1995 p-99891934c77ec615385ddb73 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§7. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d6672cf9ac46a2a5c0f41392 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART. 5.17.4.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-e05dee7b198202cc361d4e65 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 14. (vanaf 2025-01-01)
In artikel 5.6.1.2.10 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 18 maart 2016 en 21 mei 2021, worden de volgende wijzigingen aangebracht:
1° in het vijfde lid worden de woorden “de exploitant of op zijn verzoek” opgeheven;
2° in het vijfde lid worden de woorden “de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering” vervangen door de zinsnede “de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-b676a91dc5a6ee89cc2251b3 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 15. (vanaf 2025-01-01)
In artikel 5.6.1.2.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 4, 1°, worden de woorden “waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 4, 2°, worden de woorden “lekdetectie die” vervangen door de woorden “lekdetectiesysteem dat”;
3° in paragraaf 5, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 5, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-3c27fd37ca4567bcf068f208 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 16. (vanaf 2025-01-01)
In artikel 5.6.1.2.12 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 10 februari 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, 1°, worden de woorden “het waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “een overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 2, 2°, worden de woorden ”de lekdetectie die” vervangen door de woorden “een lekdetectiesysteem dat”;
3° in paragraaf 3, eerste lid, wordt het woord ”lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 3, tweede lid, worden de woorden ”De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-d662304ef38718d482b98013 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 39. (vanaf 2025-01-01)
In artikel 5.17.4.2.10, vierde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2021, worden de volgende wijzigingen aangebracht:
1° de woorden “de exploitant of op zijn verzoek” worden opgeheven;
2° de woorden “de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering” worden vervangen door de zinsnede “de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-8da3ef28a6ed45f73dcf409a (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 40. (vanaf 2025-01-01)
In artikel 5.17.4.2.11 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 3 mei 2019, worden de volgende wijzigingen aangebracht:
1° in paragraaf 5, 1°, worden de woorden “waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° in paragraaf 5, 2°, worden de woorden “lekdetectie die” vervangen door de woorden “lekdetectiesysteem dat”;
3° in paragraaf 6, eerste lid, wordt het woord “lekdetectie” vervangen door het woord “lekdetectiesysteem”;
4° in paragraaf 6, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-ff341806cdbf251482f1705d (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 41. (vanaf 2025-01-01)
In artikel 5.17.4.2.12 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° In paragraaf 2, 1°, worden de woorden “het waarschuwings- of beveiligingssysteem tegen overvulling” vervangen door de woorden “een overvulwaarschuwings- of overvulbeveiligingssysteem”;
2° In paragraaf 2, 2°, worden de woorden “de lekdetectie die” vervangen door de woorden “een lekdetectiesysteem dat”;
3° in paragraaf 3, eerste lid, word het woord “lekdetectie” vervangen door het woord “lekdetectieysteem”;
4° in paragraaf 3, tweede lid, worden de woorden “De lekdetectie” vervangen door de woorden “Het lekdetectiesysteem”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8e1d8b37645c63ceb22ed5d2 (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de milieuvergunning zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een waarschuwings- of beveiligingssysteem tegen overvulling dat voldoet aan bijlage 5.17.7;
2° een lekdetectie die voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-49efa7a1972290509f95e658 (cited by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectie.
De lekdetectie is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-563800b3cfc8e5b3ae735a3b (context by lk-da869569-47a9-4349-a4ba-d0e85838fd20)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de afstandsregels.
```

### flemish-vlarem-ii-1995 p-186a4a6b2618825fd93c0fc6 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht maar nooit bij ingebruikname wanneer voor het desbetreffende onderdeel of wanneer voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen.
De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-bb7d19af952fe53e9c986cc0 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de constructeur of zijn aangestelde persoon, conform het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
```

### flemish-vlarem-ii-1995 p-b57d1eac1efe1065468121a3 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium,
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-vlarem-ii-1995 p-4cd7f8a87622a826c1a4ac89 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen.
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht, maar nooit bij ingebruikname als voor het desbetreffende onderdeel of als voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen. De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.16.1.9, op.
```

### flemish-vlarem-ii-1995 p-a56bdcf2e9b4cfdf5fe07d82 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, vermeld in het attest.
```

### flemish-vlarem-ii-1995 p-e54b1929670da5b80b7ea8d7 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.16.2.1.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 16.1, 16.2 en 16.6 van de indelingslijst.
Tenzij het met inachtneming van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaagafbrekende stoffen anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de productie en het gebruik van de volgende stoffen verboden:
1° chloorfluorkoolstoffen;
2° andere volledig gehalogeneerde chloorfluorkoolstoffen;
3° halonen;
4° tetrachloorkoolstof;
5° 1,1,1-trichloorethaan;
6° broomfluorkoolwaterstoffen;
7° broomchloormethaan.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c97a5ee1dde2bda1758a9a6d (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in dit hoofdstuk voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van dit hoofdstuk, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie wordt deze test evenwel niet uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
Voor een station tot bevoorrading van motorvoertuigen met lpg wordt een lekdichtheidstest uitgevoerd op de ondergrondse leidingen met een periodiciteit van:
a) vijf jaar voor de ondergrondse leidingen die niet voorzien zijn van een kathodische bescherming;
b) twintig jaar voor de ondergrondse leidingen die voorzien zijn van een kathodische bescherming;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de constructeur of zijn aangestelde persoon conform het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
```

### flemish-vlarem-ii-1995 p-44902fa42b579fdec8c3c1c5 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3000 bar.liter, als de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar, is altijd een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (context by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (cited by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-898beabcb97888fa6bf65810 (context by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
[image]
2° doorvoer onder vloeistofniveau
[image]
Als verplaatsbare recipiënten worden ingezet als vaste houder (de houder wordt bijgevuld op de plaats van gebruik en in een hoeveelheid die het dagverbruik overschrijdt), worden ze beschouwd als vaste houder en voldoen ze aan de eisen van deze bijlage.
2. De controle van een afzonderlijk gebouwde houder
2.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwde houder
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
2° de gegevens van de houder (totale afmetingen, alle belastingen die van toepassing zijn);
3° de voorgestelde constructiecode en de bijbehorende berekeningen;
4° de veiligheidsinformatiebladen en de technische fiches van de producten die opgeslagen moeten worden, of hun generieke inherente chemische eigenschappen, waarvoor de houder initieel ontworpen en berekend wordt;
5° de berekende of verwachte economische levensduur;
6° de vormgevingstechnieken;
7° het gedetailleerde constructieplan met alle las- of laminaatdetails;
8° het beschrijvende document met de vermelding van de lasmethodes, lasserkwalificaties, lasseroperatoren en lamineerderscertificaten die van toepassing zijn;
9° het beschrijvende document met alle gebruikte materialen, inclusief toevoegmaterialen, dichtingen en isolatie (als dat van toepassing is), waarbij de overeenkomstige materiaalcertificaten gevoegd moeten worden (norm, nuance en graad);
10° de resistentie van de gebruikte materialen, toevoegmaterialen, dichtingen en isolatie ten opzichte van het product dat opgeslagen moet worden;
11° het certificaat van UV-bestendigheid (als dat van toepassing is);
12° een beschrijvende lijst van ten minste de werkdrukken van de voorziene veiligheidsuitrustingen, zoals lekdetectie, overvulbeveiliging, gaswasser, over- en onderdrukventielen, vlamoverslag, peilmeting;
13° voor houders met een bekleding (in- of uitwendig) het beschrijvende document met vermelding van:
```

### flemish-vlarem-ii-1995 p-521422fd200c1c2bbc84c1ed (context by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
veiligheidsfactor:
afminderingsfactoren:
ontwerptemperatuur:
ontwerpdruk:
ontwerpdichtheid:
4. Deze houder is gebouwd conform het prototypekeuringsverslag nr. …, afgeleverd door de bevoegd deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan):
originele aanvangsdatum:
originele einddatum:
Het geldigheidsgebied van het model van de houder waarvoor de prototypekeuring is toegekend:
constructiecode:
type (horizontaal of verticaal, enkel- of dubbelwandig, rechthoekig of cilindrisch, type bodem en dak, type ondersteuning, boven- of ondergronds):
toegestane totale afmetingen:
toegestane minimale/maximale nominale inhoud:
maximale ontwerpdichtheid:
maximale ontwerpdruk:
materiaal:
toegelaten producten:
opstelling (binnen of buiten):
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging van ... tot
```

### flemish-vlarem-ii-1995 p-f23226341a3f3e74ef99d384 (cited by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
geldigheidsgebied van de verlenging:
datum uitbreiding van … tot
geldigheidsgebied van de uitbreiding:
datum wijziging van … tot
geldigheidsgebied van de wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat de houder, gebouwd en onderzocht in de werkplaats in …, conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- afdeling 5.17.4;
- hoofdstuk 6.5;
- bijlage 5.17.2.
( *Schrap wat niet van toepassing is.)
De constructeur, (handtekening) De deskundige, (handtekening)
Bijlagen:
- een overzichtslijst met de uitrusting en beveiligingen (lekdetectie ...) met hun verklaringen van conformiteit (als dat van toepassing is);
- een instructiehandleiding voor transport, plaatsing, onderhoud en montage.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op houders die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen houders die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.2, zoals van toepassing vóór 1 januari 2025.
In afwijking van het vorige lid voldoen dubbelwandige houders die vóór 1 januari 2025 gebouwd zijn, vanaf het eerstvolgende algemene onderzoek na 1 januari 2026 aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau. Als alternatief voor het bewaakt uitvoeren van doorboringen onder het vloeistofniveau kan in een inkuiping voorzien worden.
Particuliere stookolietanks met een inhoud van minder dan 5000 kilogram hoeven niet te voldoen aan de bepalingen rond bewaakte doorboringen onder het vloeistofniveau.
```

### flemish-vlarem-ii-1995 p-f5bef836f6ddc9fc88b4faa5 (context by lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5)

```text
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk 1 januari 2026.
BIJLAGE 5.17.3. (vanaf 2025-01-01)
Bijlage 5.17.3. Bouw en controle van een permanent lekdetectiesysteem
1. Algemeen
Om de aangerichte schade door en het verlies van opgeslagen product te beperken, moet een lek zo vlug mogelijk worden ontdekt en is een permanente lekcontrole noodzakelijk.
Een permanent lekdetectiesysteem is een systeem dat de houder op continue basis bewaakt en een signaal geeft zodra er een lek ontstaat in de houder. Het leksignaal van lekdetectiesystemen moet akoestisch én visueel zijn en is waarneembaar op een plaats waar personen aanwezig zijn of toezicht is verzekerd.
Een kijkglas en gelijkaardige systemen (zoals vlotters en expansievaten) worden per definitie niet beschouwd als een systeem voor permanente lekdetectie.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw of prototypekeuring van alle lekdetectiesystemen voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, wordt verwezen naar punt 1 van bijlage 5.17.2 en de daar aangegeven te gebruiken volgorde.
Het verkrijgen van een prototypekeuring ontslaat de constructeur niet van andere wettelijke verplichtingen.
Gezien het brand- en ontploffingsgevaar moet het lekdetectiesysteem voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
Naast het bestendige toezicht door de exploitanten of hun aangestelden maakt het onderzoek van de goede werking van het lekdetectiesysteem deel uit van het verplichte periodieke onderzoek door de controlerende deskundigen. Bij het onderzoek kunnen ze steunen op de verder toegelichte richtlijnen voor de verschillende systemen.
Het is de taak van de constructeur en de installateur om de dikwijls moeilijk bereikbare systemen zo te ontwerpen en te bouwen dat het initiële en periodieke onderzoek op een snelle, betrouwbare en veilige manier kan verlopen zonder dat de functionaliteit ervan geschaad wordt.
Lekdetectiesystemen geven geen informatie over de staat van onderhoud van de houder of van de leidingen en sluiten de vereiste aanwezigheid van andere beveiligingen zoals de overvulbeveiliging, de kathodische bescherming, de niveaumetingen alsook een goed onderhoud niet uit.
Een lekdetectiesysteem op basis van een vloeistof, een fluïdum, in de dubbele wand van de houder is alleen toegelaten onder de volgende voorwaarden:
1° het fluïdum, waarvan de aard afhangt van het lekdetectiesysteem, mag het staal niet aantasten en mag niet stollen, zelfs niet bij de laagst mogelijke voorziene wintertemperatuur, rekening houdend met de eventuele ingraafdiepte en de plaats van het reservoir en het detectiesysteem;
2° het fluïdum is een vloeistof die door titel II van het VLAREM als niet gevaarlijk wordt beschouwd en die bodem en grondwater niet verontreinigt;
3° het fluïdum mag niet reageren met de opgeslagen vloeistof.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van een lekdetectiesysteem met batterijen. In een dergelijk geval zal het lekdetectiesysteem uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-e27b644b-d2d5-48c6-ab60-229cafd9633e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-715f114a8cfdd6080769c370 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§6. Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis.
BIJLAGE 2.10. (vanaf 2024-10-14)
Beheersing van de emissies SOx, NOx, VOS en NH3
Bij artikel 12 van het besluit van de Vlaamse Regering van 6 september 2024 worden de volgende wijzigingen aangebracht:
- in tabel C wordt de rij:
“
geprojecteerde emissies per geaggregeerde NFR | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”
vervangen door de rij:
“
geprojecteerde emissies per NFR’ | - SOx, NOx, NH3, VOS, PM2,5 en, zwarte koolstof als dat beschikbaar is | om de twee jaar, voor de projectiejaren 2020, 2025, 2030 en, als dat beschikbaar is, 2040 en 2050 vanaf 2017 | 15 maart
”.
- in deel 2, punt 2, worden de woorden “per bron categorie” vervangen door de woorden “per NFR-broncategorie”.
```

### flemish-vlarem-ii-1995 p-c6c3d3674378628b99850d9e (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.2.3bis.5. (vanaf 2025-01-01)
De koolwaterstofafscheider voldoet aan de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-95627f356b66439df1b67ae2 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.11.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de ingedeelde inrichtingen of activiteiten waar verlies van kunststof granulaat kan optreden. Deze voorwaarden zijn niet van toepassing op de uitbating van kunstgrasvelden.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-0d1f5835c5a2a44116480c61 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 4.2.3bis.2. (vanaf 2019-10-01)
De koolwaterstofafscheider is voldoende groot gedimensioneerd en is voorzien van een automatische afsluiter of een equivalent systeem. Bij lozing op oppervlaktewater is de koolwaterstofafscheider ook uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

