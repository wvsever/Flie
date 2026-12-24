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
  "seconds": 16.1,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 4cae66be428cbbafababf25eeb485408e78a602b"
 }
]
```

## lk-771179e8-347f-4706-88ff-8105fa664222

- inputSha256: `dc7f605972b74440dea883a90d1005d2fdf5071fdb19f0f7eeabe56b0c1308cd`
- dependencyDigests: `{"lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81": "77e93a074228ef68782f3f0e4b2e8a90dd85a6e4ba05694deab73af1d9552781"}`
- passages: flemish-vlarem-ii-1995/p-753e7c0528b92092bdd12c7a (cited), flemish-vlarem-ii-1995/p-85cdfed268a1e836b8e40f53 (cited), flemish-vlarem-ii-1995/p-f84dab34b15f00cb59817e5f (context), flemish-vlarem-ii-1995/p-8ea3a6976d956aa61866630c (context), flemish-vlarem-ii-1995/p-129def66c2b5366e60362e59 (context), flemish-vlarem-ii-1995/p-0e7982394fbcb8339ab42f41 (cited), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-b749efec27c5d65606202d98 (context), flemish-vlarem-ii-1995/p-64355c1237098c156a1d4786 (cited), flemish-vlarem-ii-1995/p-193d6f52d441ab3732c3f8d4 (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-771179e8-347f-4706-88ff-8105fa664222","kind":"obligation","title":"VLAREM II art. 6.4.0.1 § 3 (Part 6, environmental conditions for non-classified installations; version from 5 September 2016): when asbestos-containing material of the kinds listed in § 2, 1° to 3° is demolished or removed, fibre spread and exposure are prevented by wetting or fixing the material, removing the elements one by one (preferably by hand, with hand tools or, as a last resort, slow-turning tools), not throwing and not breaking the materials and storing them in closed packaging; no minors may be present and a P3 or equivalent dust mask is used","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85cdfed268a1e836b8e40f53","versionStart":"2016-09-05","quote":"§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :\n1° bevochtigen of fixeren van het materiaal;\n2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;\n3° de materialen niet gooien;\n4° de materialen niet breken;\n5° de materialen opslaan in gesloten verpakking."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85cdfed268a1e836b8e40f53","versionStart":"2016-09-05","quote":"Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85cdfed268a1e836b8e40f53","versionStart":"2016-09-05","quote":"Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-753e7c0528b92092bdd12c7a","versionStart":"2016-09-05","quote":"§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e7982394fbcb8339ab42f41","versionStart":"2016-09-05","quote":"ART. 6.4.0.1. (vanaf 2016-09-05)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64355c1237098c156a1d4786","quote":"HOOFDSTUK 6.4. BEHEERSING VAN ASBEST"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"}],"actor":{"text":"Whoever demolishes or removes asbestos-containing material of the kinds listed in § 2, 1° to 3° (the paragraph is impersonal; it is triggered by the demolition or removal of that material, not only by self-removal).","evidenceIds":["e1"]},"action":{"text":"Prevent fibre spread and exposure of persons by wetting or fixing the material, removing the elements one by one (preferably by hand, using hand tools or, as a last resort, slow-turning tools), not throwing and not breaking the materials, and storing them in closed packaging.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: art. 6.4.0.1 sits in chapter 6.4 (control of asbestos) of Part 6 of VLAREM II, environmental conditions for non-classified installations; Part 6 conditions apply generally unless otherwise provided (art. 6.1.0.1). For classified installations art. 4.7.0.1 §§ 2 to 5 has the same wording (compared at the review of 10 December 2026, not quoted here).","evidenceIds":["e6","e7","e8"]},{"text":"Trigger: demolition and removal of asbestos-containing material as referred to in § 2, 1°, 2° and 3°.","evidenceIds":["e1","e4"]},{"text":"No minors may be present during the works.","evidenceIds":["e2"]},{"text":"A P3 or equivalent dust mask is used for personal protection against exposure.","evidenceIds":["e3"]}],"timing":[{"text":"During the demolition and removal works. Article version from 5 September 2016.","evidenceIds":["e1","e5"]}],"limitations":["Force: Codex copy of VLAREM II (versions in force on 6 December 2026 according to the source register); art. 6.4.0.1 is shown in the version from 5 September 2016 with no end date. Later amendments, the authentic Official Gazette text and the exact effective period were not verified. No transitional rule for existing situations is written in art. 6.4.0.1.","Federal law is separate and not replaced: for employers whose workers work with asbestos, the codex on well-being at work, book VI, title 3, sets its own conditions (for example demolition and removal only by recognised undertakings except simple handlings, lk-2dc94770-8b07-43a6-ae27-e8f03239941e; conditions for simple handlings, lk-68e530d1-c2d5-4eef-8b01-b03ad98db04b). This regional environmental rule gives no permission under that federal law, and the two were not compared here.","Related: art. 6.4.0.1 § 5 bans high-speed mechanical tools, high-pressure water cleaners and air compressors for working, cutting, cleaning or removing asbestos-containing material (lk-b41805ad-658b-48e7-9833-2a7f554db564).","For Flie: if the company enables it, an office note on an asbestos work order could list these measures for the assigned worker; Flie must not block a worker or claim compliance.","LR5 improvement 2026-12-15: split from the compound record lk-272079a2-7018-435d-83d3-c07b83c3affe after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of art. 6.4.0.1 §§ 2 to 4; this record states only the measures during demolition and removal of § 2 materials (§ 3). Following a GPT-6.2 final review (p1020), the trigger is stated as the demolition or removal of § 2 material, not only self-removal.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-272079a2-7018-435d-83d3-c07b83c3affe","evidenceIds":["e1","e2","e3"],"note":"Removal-measures part of the compound record. e1, e2, e3, e4 repeat the original's e4, e5, e6, e1."},{"type":"DEPENDS_ON","target":"lk-2ca6c4b3-80c1-4fe9-a5a5-90da646a5e81","evidenceIds":["e1"],"note":"The materials concerned are those listed in § 2, 1° to 3°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e9","e5","e1"],"note":"Latest start among the quoted parts: art. 6.1.0.1, on the general application of Part 6, stands in its version from 23 February 2017. VLAREM II art. 6.4.0.1 § 3 itself has stood in this wording since 5 September 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-96396793-bddd-4bcd-b56c-51f2d2905984

- inputSha256: `9e5186d7a6defbe65a601644e348eccf24b507572b4b5cc43f8b128aa9a01c7e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d11404f59a251fa2544769c6 (context), flemish-vlarem-ii-1995/p-c9ed5dd257ba3d9fa7a8bb6b (cited), flemish-vlarem-ii-1995/p-b3e127f17c10b0f05f73f2cc (context), flemish-vlarem-ii-1995/p-71b781cd54512c4e2d078f40 (context), flemish-vlarem-ii-1995/p-3de926d61478449a41b51358 (cited), flemish-vlarem-ii-1995/p-86f05fd85bb4b4746c75ab22 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (cited), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (context), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96396793-bddd-4bcd-b56c-51f2d2905984","kind":"obligation","title":"VLAREM II art. 5.17.4.3.6 § 6 (above-ground storage of dangerous liquids, rubric 17; version from 1 June 2015): where a bund is wider than 30 m, escape ladders or stairs are placed so that a person fleeing never has to cover more than half the bund width plus 15 m to reach one","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9ed5dd257ba3d9fa7a8bb6b","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3de926d61478449a41b51358","versionStart":"2015-06-01","quote":"§6. Als de inkuiping breder is dan 30 m worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 m om een reddingsladder of -trap te bereiken."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9a210e837452422877c7c3c","versionStart":"2026-12-06","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator of a rubric 17 installation that stores dangerous liquids in above-ground tanks in a bund wider than 30 m.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Places escape ladders or stairs so that no fleeing person must travel more than half the bund width plus 15 m to reach one.","evidenceIds":["e2"]},"conditions":[{"text":"Applies only where the bund is wider than 30 m.","evidenceIds":["e2"]}],"exceptions":[{"text":"Existing storage: art. 3.2.3.3 provides that, save derogation, where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions, with art. 5.17.4.3.6 §§ 3-6 applying from 1 June 2018.","evidenceIds":["e5","e6"]},{"text":"Existing tanks (art. 5.17.4.3.19 §§ 1-2): the section's provisions on the construction and installation method of the tanks, their pipes and the filling point do not apply (§ 3); a replacement tank meets all provisions of the chapter except the separation distances (§ 6). Whether § 3 reaches escape ladders in the bund, and how it combines with art. 3.2.3.3, is not settled by the text and stays unknown.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Newly classified tanks: for above-ground tanks holding substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date, the section's provisions on the construction and installation method of the tanks, their pipes, the bund, the filling place and the filling point do not apply (art. 5.17.4.3.20 § 1); a replacement tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2). Tanks so classified that are not part of a tank park must nevertheless meet art. 5.17.4.3.6 by 1 June 2020 unless the permit says otherwise (§ 4).","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"Bund width above 30 m; maximum escape distance half the bund width plus 15 m.","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.4.3.6 § 6 in its version from 1 June 2015; art. 5.17.4.3.19 is quoted in its version from 6 December 2026 and art. 5.17.4.3.20 in its version from 23 February 2017. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given tank is classified, and in which class, is not established here.","For Flie: a depot tank record could carry this rule as advice and keep the expert certificates the office enters; Flie does not judge a design, decide whether a tank is 'existing', or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-4d5b82ac-534d-4181-af60-a68009b434b2, which joined art. 5.17.4.3.2 and art. 5.17.4.3.6 with two actors and left the existing-tank rules of art. 5.17.4.3.19 out of its exceptions; this record states only art. 5.17.4.3.6 § 6, with the transitional rules for existing and newly classified tanks. The original keeps its text and history.","Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d5b82ac-534d-4181-af60-a68009b434b2","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e1","e14","e7","e8","e9"],"note":"Latest start among the parts the record relies on: the rule on existing tanks, art. 5.17.4.3.19, is quoted in its version from 6 December 2026. VLAREM II art. 5.17.4.3.6 itself has stood in this wording since 1 June 2015, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127

- inputSha256: `e1097be7a7e9dd91521d076f24f7091e9e4a120e86f2aa23ddf8dc09a82d1f83`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1a9578bb24cdca5cb7a4eb6e (context), flemish-vlarem-ii-1995/p-86de77c570fa47688dc2326d (cited), flemish-vlarem-ii-1995/p-58ad85b3ac3610b519ef8cfa (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127","kind":"obligation","title":"VLAREM II art. 5.17.4.3.4, fourth paragraph (version from 1 January 2025), above-ground fixed tanks for dangerous liquids (rubric 17, subsection 5.17.4.3): for the placement and commissioning checks the operator gives access to the environmental permit in force, or the acknowledgement, the permit application or the notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86de77c570fa47688dc2326d","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-86de77c570fa47688dc2326d","versionStart":"2025-01-01","quote":"De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025"}],"actor":{"text":"The operator of a rubric 17 installation placing an above-ground fixed tank for dangerous liquids.","evidenceIds":["e2","e4"]},"action":{"text":"Give access to the environmental permit in force for the operation of the classified installation, or to the acknowledgement, the permit application or the notification.","evidenceIds":["e2"]},"conditions":[{"text":"Scope: section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.3 concerns storage of dangerous liquids in above-ground tanks.","evidenceIds":["e4","e3"]}],"timing":[{"text":"In connection with the checks of the same article (before placement and before use); article version from 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Force: Codex copy of VLAREM II (SHA-256 1acee144…); art. 5.17.4.3.4 is shown only in the version from 1 January 2025 with no end date; later amendments and the authentic Gazette text were not verified. The environmental permit may set other or additional conditions.","The paragraph does not say to whom access is given; read in its article, it is the person supervising the checks. That reading is contextual, not stated.","Which regime applies to a depot tank follows from art. 1.1.2 and the product's CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); the certificate and label after checks are in arts. 5.17.4.3.17 and 5.17.4.3.18 (lk-9ade937a-2bd6-4335-a24d-b09763fd62d7, split).","For Flie: the permit or notification could be kept as an office document so it can be shown; Flie shows it to no one.","LR5 improvement 2026-12-15: split from the compound record lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found it joined independently amendable rules of two articles (arts. 5.6.1.3.4 and 5.17.4.3.4); this record states only the operator's duty to give access to the permit or notification under art. 5.17.4.3.4, previously stored as a condition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1bfe0267-d76a-4f32-a836-84054f5bf2e1","evidenceIds":["e2"],"note":"Rubric 17 permit-access part of the compound record. e1, e2, e3 repeat the original's e6, e10, e12."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e5","e2"],"note":"Start of the archived version of VLAREM II art. 5.17.4.3.4; the Flemish government decree of 6 September 2024 (art. 72) enters into force on the same day. The scope and replacement provisions quoted with it are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004

- inputSha256: `e7827f2c0e513314aebb8727ba8fd43337536a8f7e377895077ad983c03a5a23`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-73511c0151f7843b3dcfd0b1 (context), flemish-vlarem-ii-1995/p-5ab25b265ec9f7e7ffe9d0f5 (cited), flemish-vlarem-ii-1995/p-8477da2d232599334686bc95 (context), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004","kind":"prohibition","title":"VLAREM II art. 5.30.0.8: use and production of asbestos-containing materials are prohibited in rubric 30 establishments, subject to the chapter scope and its exclusions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ab25b265ec9f7e7ffe9d0f5","versionStart":"2012-03-31","quote":"Overeenkomstig het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest) is het gebruik en de productie van asbesthoudende materialen verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"beton- en mortelmolens."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ab25b265ec9f7e7ffe9d0f5","versionStart":"2012-03-31","quote":"ART. 5.30.0.8. (vanaf 2012-03-31)"}],"actor":{"text":"Operator of an establishment covered by rubric 30, subject to chapter exclusions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not use or produce asbestos-containing materials under the sectoral provision, which expressly refers to the royal decree of 23 October 2001.","evidenceIds":["e1"]},"conditions":[{"text":"Rubric 30 establishment under article 5.30.0.1 §1.","evidenceIds":["e2"]}],"exceptions":[{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products linked to the actual construction, demolition or road works, being acts that are not classified in the classification list.","evidenceIds":["e3","e4"]},{"text":"Chapter 5.30 does not apply to working of marble, natural or artificial stone linked to the actual construction, demolition or road works, being acts that are not classified in the classification list.","evidenceIds":["e3","e5"]},{"text":"Chapter excludes concrete and mortar mixers.","evidenceIds":["e3","e6"]}],"limitations":["Article 5.30.0.8 and art. 5.30.0.1 §§1–2 are unchanged in the dated 10 December 2026 archive; publisher versions from 31 March 2012 and 23 February 2017 respectively. The combined chapter scope is not extrapolated to earlier dates.","REACH Annex XVII entry 6, points 1 and 2, read in the archived consolidated text; see existing proposition lk-06b6920e-1d54-498f-8bd4-0333c112ab1f. Legacy use before 1 January 2005 is a distinct EU provision, subject to national restrictions; it is not an exception asserted to the regional prohibition. Federal occupational safety, removal and waste rules are separate. The 2001 decree original publication is identified but a digest-bound consolidated source and full cross-reference review remain outstanding.","Negative scenario: unclassified on-site mechanical mineral-product treatment linked to construction, demolition or road works is excluded from chapter 5.30, not from other asbestos legislation. No executable rule.","LR5 improvement 2026-12-15: the title now states the prohibition, and the chapter exclusions follow the text ('gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld'); the earlier wording 'on-site' is not in the text and was removed (initial review run-lr5-opus-w6-4a7d-a). The prohibition in art. 5.30.0.8 is stated in the regional text itself ('is het gebruik en de productie van asbesthoudende materialen verboden'); its reference to the royal decree of 23 October 2001 remains an unresolved dependency: that decree is not archived, and the archived royal decree of 11 February 2010 (reach-clp-implementation-royal-decree-2010-02-11), art. 28, repeals the royal decrees of 25 February 1996, 5 October 1998 and 18 June 2003 on restricting dangerous substances but does not name the decree of 23 October 2001; this does not establish whether the 2001 decree is still in force. Because art. 5.30.0.8 states the prohibition 'overeenkomstig' (in accordance with) that decree, exceptions, transitional rules or dates in the decree may limit or shape it; they are unknown here, none is imported, and the REACH Annex XVII entry 6 legacy-use rule is not equated with them."],"authorityType":"LEGISLATION","applicability":{"status":"PARTIAL","jurisdiction":"BE-VLG","actors":["Operator of an establishment covered by rubric 30"],"activities":["Mineral-product establishments within chapter 5.30"],"evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"limits":"Sectoral prohibition is not the independent EU or federal asbestos regime. REACH entry 6 covers intentionally added fibres and a legacy-use provision; it does not authorize removal or new use. Belgian national restrictions and worker-protection requirements must be assessed separately."},"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Royal decree of 23 October 2001 on asbestos (numac 2001022848)","evidenceIds":["e1"],"note":"Article 5.30.0.8 expressly refers to this decree. Original publication identified, but an indexed archived consolidated text and full current applicability were not established in this review; do not infer exemptions or general permission."}],"coverage":{"context":{"status":"PARTIAL","justification":"Regional wording, chapter exclusions and REACH entry 6 read; federal cross-reference not closed.","passageIds":["p-5ab25b265ec9f7e7ffe9d0f5","p-8dc654b5a70d1805a3779db4","p-ffc6fab444f0ddab28846390","p-57d42c3879418cbfc643f090"]},"dependencies":{"status":"PARTIAL","justification":"Federal decree and occupational asbestos rules need full archived cross-reference verification."}},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e2","e3","e9","e1"],"note":"Latest start among the parts: the chapter scope and exclusions of VLAREM II art. 5.30.0.1 stand in their version from 23 February 2017; the ban of art. 5.30.0.8 stands in its version from 31 March 2012. The REACH text quoted for context does not set this date. The royal decree of 23 October 2001 to which the ban refers is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9dc48910-e224-4416-8c06-1d58c9b54653

- inputSha256: `8cf0913d8022e42084f2a99f052433523bf9eabc03b4687bcb8d05f5a5ddf01a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarema-2012/p-3c9c0ada545d8e0344a64f72 (context), flemish-vlarema-2012/p-3ceb006e840b8c29a7e7fe96 (cited), flemish-vlarema-2012/p-7c0339db5043f14de81a1a4f (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (cited), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (context), flemish-vlarema-2012/p-9542163719486bb27636377c (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-ba4f2d9f1faee7af035b849a (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-a4b8537bc20f041fa3930453 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dc48910-e224-4416-8c06-1d58c9b54653","kind":"prohibition","title":"VLAREM II art. 6.13.2.2 § 1, first paragraph, 1° and § 2, first sentence (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): transformers containing PCBs or PCTs, such as askarel transformers, are prohibited, except PCB or PCT transformers that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"1° transformatoren die pcb's of pct's bevatten, zoals askareltransformatoren, zijn verboden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3ceb006e840b8c29a7e7fe96","versionId":"1431641","versionStart":"2021-08-27","quote":"§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e16","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;\n3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar."},{"id":"e17","sourceId":"flemish-vlarema-2012","passageId":"p-95f3e2616b1a54dab182fd4f","versionId":"1191422","versionStart":"2012-06-01","quote":"Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T"}],"actor":{"text":"The operator of a transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA).","evidenceIds":["e3","e4"]},"action":{"text":"Does not use a transformer that contains PCBs or PCTs, such as an askarel transformer, unless it may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2.","evidenceIds":["e7","e8"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"This matches the classification list (VLAREM II annex 1, rubric 12.2, Codex version from 3 November 2026): mobile transformers set up on a site for actual building, demolition or road works are not classified in rubric 12.2, and rubric 12.2, 2° classifies transformers with an individual rated power of more than 1000 kVA (class 2); point 1° of the rubric shows only '...' in the archived text. A transformer within rubric 12.2 falls under art. 5.12.0.2 instead (lk-2c7c762d-bb23-4f66-bad4-284f64ad022f and any successors).","evidenceIds":["e18","e19"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]}],"exceptions":[{"text":"The ban of § 1, first paragraph, 1° does not apply to transformers containing PCBs or PCTs that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2 (art. 6.13.2.2 § 2, first sentence). The archived VLAREMA art. 5.2.8.5 § 2 (version from 27 August 2021) lets transformers whose fluids contain between 0.05 and 0.005 per cent by weight of PCBs, by derogation from § 1 of that article, either be cleaned in accordance with art. 5.2.8.7 (its second paragraph; the Codex text of art. 5.2.8.7 has no § numbering) or be removed by 31 December 2025 at the latest. Art. 5.2.8.7, second paragraph (version from 1 June 2012, the only version archived), lets such transformers be cleaned under conditions 2° and 3° of its first paragraph (the replacement fluid, which contains no PCBs, clearly carries fewer risks; the replacement does not endanger the later disposal of the PCBs), with the final aim of reducing the PCB content to at most 0.005 per cent by weight. The 31 December 2025 removal date has passed, so on the archived text an uncleaned transformer in that band can no longer rely on the removal route; only the cleaning route of art. 5.2.8.7, second paragraph, remains. Whether a given transformer was so cleaned, and whether a transformer cleaned to 0.005 per cent or less still 'contains PCBs' within art. 6.13.2.2, is not established here and stays unknown.","evidenceIds":["e8","e14","e15","e16"]},{"text":"The extra conditions of § 2, second sentence, 1° to 5° for such transformers are stated in lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2 (1°, set-up and room), lk-f7701c42-bcaf-4039-b65b-545f0ac328f5 (2°, leaks), lk-c9545be5-16fd-41cb-8854-a6a734abfa32 (3°, contaminated materials), lk-d6a33767-172a-41d9-bf3f-c7dec8e88649 (4°, draining, untanking and refilling) and lk-c1795a55-fed3-4649-94fe-d4c52480a4e4 (5°, topping up and maintenance of existing PCB transformers).","evidenceIds":["e8"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"quantities":[{"text":"Scope thresholds: mobile site transformers of 100 kVA or more; other transformers of 100 kVA up to and including 1000 kVA; rubric 12.2, 2° classifies transformers above 1000 kVA.","evidenceIds":["e4","e19"]},{"text":"VLAREMA derogation: fluids with between 0.05 and 0.005 % PCBs by weight; cleaning with the final aim of at most 0.005 %; removal route ended on 31 December 2025.","evidenceIds":["e14","e15"]},{"text":"Context only, not referred to by art. 6.13.2.2: under VLAREMA art. 5.2.8.6 a mineral-oil apparatus whose measured oil contains more than 0.005 % PCBs by weight is treated as a PCB-containing apparatus.","evidenceIds":["e17"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read. Chapter 6.13 contains no transitional rule for this provision in the archived text.","Whether a given transformer is classified in rubric 12.2 (then art. 5.12.0.2 applies) or falls under art. 6.13.1.1, 1° or 2°, depends on its rated power and use and was not checked for any installation.","Not archived and not read: the royal decree of 9 July 1986 on PCBs and PCTs, which applies alongside. VLAREMA art. 5.2.8.5 is stated in lk-a12c5c98-b242-47b9-a639-ba164c465ab6 and arts. 5.2.8.7 to 5.2.8.9 in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","Context only: VLAREMA art. 5.2.8.6 (version from 1 June 2012) makes a mineral-oil apparatus whose measured oil contains more than 0.005 % PCBs by weight a PCB-containing apparatus. Art. 6.13.2.2 does not refer to it or define 'containing PCBs'; whether that threshold decides the scope of the ban stays unknown.","The other requirements of art. 6.13.2.2 are stated in separate records: § 1, first paragraph, 2° (rain and groundwater) in lk-1f7c115e-0aa6-4f3d-8d5b-2e383318ff0a; § 1, first paragraph, 3° and second paragraph (fire resistance of the room) in lk-fe5a8477-c0f9-457c-982e-07297d947d85; § 1, first paragraph, 4° (liquid-tight bund) in lk-f95631e8-ba65-4817-8479-089fe8b7ff1d.","For Flie: a contractor with a mobile site transformer of 100 kVA or more could carry this as advice on the site or equipment record; Flie does not judge compliance, does not decide whether a transformer contains PCBs and does not block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-r2b-fix, after blind final review run-lr5-opus-w6-r2b-fin-a f1, MAJOR ATOMICITY): the predecessor lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 bundled the § 1, first paragraph, 1° ban and its § 2 exception with the five § 2, 1° to 5° conditions for PCB transformers still in use. This successor states the ban of § 1, first paragraph, 1° with its § 2, first sentence exception, read with the archived VLAREMA arts. 5.2.8.5 § 2 and 5.2.8.7, second paragraph; the predecessor keeps its text and history. VLAREMA art. 5.2.8.7 and VLAREM II annex 1, rubric 12.2, are archived and were read (final reviews -fin-a f2, f3 and -fin-b f1, f2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61918ca0-8c5b-40d3-840a-f1462164a8a3","evidenceIds":["e1","e7","e8"],"note":"Successor of the compound predecessor for the ban of art. 6.13.2.2 § 1, first paragraph, 1° and its § 2, first sentence exception, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e7","e14","e18","e19"],"note":"Latest start among the quoted parts: classification rubric 12.2, which marks the scope, stands in its version from 3 November 2026. VLAREM II art. 6.13.2.2 itself has stood in this wording since 12 December 2022, so for the main rule the date is later than strictly necessary. VLAREMA art. 5.2.8.5 § 2 let transformers with 0.005 to 0.05 per cent PCBs be removed by 31 December 2025 at the latest; that date had passed when this period starts, and on the archived text only the cleaning route remains."},"applicationUntil":{"status":"OPEN_ENDED","note":"The ban of art. 6.13.2.2 has no end date in the archived text; the removal route in the exception ended on 31 December 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a052ff94-322a-4b11-8914-ff38ddd1d847

- inputSha256: `4a4c0e860173fc6bdf9190d80e4fb7e431e13682a94b0af208e46f828d15a408`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d11404f59a251fa2544769c6 (context), flemish-vlarem-ii-1995/p-c9ed5dd257ba3d9fa7a8bb6b (cited), flemish-vlarem-ii-1995/p-b3e127f17c10b0f05f73f2cc (context), flemish-vlarem-ii-1995/p-8445d48035b3d15a8ac0eafb (context), flemish-vlarem-ii-1995/p-b09e80e1da2c71aeed0f89d0 (cited), flemish-vlarem-ii-1995/p-f4cb1ce02c8b2f1d25f29ac3 (cited), flemish-vlarem-ii-1995/p-71b781cd54512c4e2d078f40 (cited), flemish-vlarem-ii-1995/p-3de926d61478449a41b51358 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (cited), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (cited), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (context), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a052ff94-322a-4b11-8914-ff38ddd1d847","kind":"obligation","title":"VLAREM II art. 5.17.4.3.6 §§ 3-5 (above-ground storage of dangerous liquids, rubric 17; version from 1 June 2015): the bund resists the stored liquids, is liquid-tight and is strong enough to withstand the liquid mass that can escape when the largest tank in it breaks; its floor keeps the spread of leaked liquids minimal and lets them be removed easily; earth bunds are of very clayey, firm, well-compacted earth with slopes of at most 4/4 and at least 50 cm thickness at the top, are grassed, and may have carefully calculated retaining walls of at most one metre at the base; pipes may pass through the bund only if its tightness is kept","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9ed5dd257ba3d9fa7a8bb6b","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b09e80e1da2c71aeed0f89d0","versionStart":"2015-06-01","quote":"§3. De inkuiping is bestand tegen de inwerking van de opgeslagen vloeistoffen en is vloeistofdicht. De inkuiping heeft een voldoende sterkte om te weerstaan aan de vloeistofmassa die bij breuk uit de grootste in de inkuiping geplaatste houder kan ontsnappen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b09e80e1da2c71aeed0f89d0","versionStart":"2015-06-01","quote":"De vloer is zodanig aangelegd dat de verspreiding van de lekvloeistoffen minimaal blijft en dat de lekvloeistoffen gemakkelijk kunnen worden verwijderd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4cb1ce02c8b2f1d25f29ac3","versionStart":"2015-06-01","quote":"§4. In geval de inkuiping wordt gemaakt van aarden afdammingen bestaan deze afdammingen uit zeer kleiachtige, vaste en stevig verdichte aarde, waarvan de hellingen maximaal 4/4 en de dikte op de bovenkant minstens 50 cm bedragen. De vloer mag uit dezelfde materialen worden vervaardigd. De dammen worden met gras bezaaid. Aan de basis mogen evenwel zorgvuldig berekende steunmuren, van maximum één meter hoogte, opgetrokken worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71b781cd54512c4e2d078f40","versionStart":"2015-06-01","quote":"§5. Het doorvoeren van leidingen doorheen de inkuiping is alleen toegelaten als de dichtheid van de inkuiping verzekerd blijft."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9a210e837452422877c7c3c","versionStart":"2026-12-06","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca8ab011699a36bf880a2977","versionStart":"2026-12-06","quote":"voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:\n1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;\n2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator of a rubric 17 installation that stores dangerous liquids in above-ground fixed tanks placed in a bund.","evidenceIds":["e1","e6","e7"]},"action":{"text":"Keeps the bund resistant, liquid-tight and strong enough, with a floor that limits the spread of leaks and allows their easy removal; builds earth bunds as prescribed; passes pipes through the bund only while keeping it tight.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Strength: the bund withstands the liquid mass that can escape on breakage of the largest tank in it.","evidenceIds":["e2"]},{"text":"Earth bunds: very clayey, firm, well-compacted earth; slopes at most 4/4; top at least 50 cm thick; the floor may be of the same materials; the dams are grassed; carefully calculated retaining walls of at most one metre may be built at the base.","evidenceIds":["e4"]}],"exceptions":[{"text":"Existing storage: art. 3.2.3.3 provides that, save derogation, where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions, with art. 5.17.4.3.6 §§ 3-6 applying from 1 June 2018.","evidenceIds":["e8","e9"]},{"text":"Existing tanks (art. 5.17.4.3.19 §§ 1-2): the section's provisions on the construction and installation method of the tanks, their pipes and the filling point do not apply (§ 3), and the catch-up deadlines of § 5 exclude the construction and liquid-tightness of the bund of tank parks (§ 5, 2°); a replacement tank meets all provisions of the chapter except the separation distances (§ 6). Whether § 3 covers the bund, and how §§ 3 and 5 combine with art. 3.2.3.3 for a given existing tank, is not settled by the text and stays unknown.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Newly classified tanks: for above-ground tanks holding substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date, the section's provisions on the construction and installation method of the tanks, their pipes, the bund, the filling place and the filling point do not apply (art. 5.17.4.3.20 § 1); a replacement tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2). Tanks so classified that are not part of a tank park must nevertheless meet art. 5.17.4.3.6 by 1 June 2020 unless the permit says otherwise (§ 4).","evidenceIds":["e15","e16","e17"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]}],"quantities":[{"text":"Earth bunds: slopes at most 4/4, top at least 50 cm, base retaining walls at most 1 m.","evidenceIds":["e4"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.4.3.6 §§ 3-5 in its version from 1 June 2015; art. 5.17.4.3.19 is quoted in its version from 6 December 2026 and art. 5.17.4.3.20 in its version from 23 February 2017. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given tank is classified, and in which class, is not established here.","A 'tankenpark' is one or more above-ground tanks in one bund with a total capacity above 250 m³ (art. 1.1.2, not quoted here). The required bund volume is not part of this record.","For Flie: a contractor building bunds, or a depot tank record, could carry this rule as advice and keep the expert certificates the office enters; Flie does not judge a design, decide whether a tank is 'existing', or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-4d5b82ac-534d-4181-af60-a68009b434b2, which joined art. 5.17.4.3.2 and art. 5.17.4.3.6 with two actors and left the existing-tank rules of art. 5.17.4.3.19 out of its exceptions; this record states only art. 5.17.4.3.6 §§ 3-5, with the transitional rules for existing and newly classified tanks. The original keeps its text and history.","Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d5b82ac-534d-4181-af60-a68009b434b2","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e1","e18","e10","e11","e12"],"note":"Latest start among the parts the record relies on: the rule on existing tanks, art. 5.17.4.3.19, is quoted in its version from 6 December 2026. VLAREM II art. 5.17.4.3.6 itself has stood in this wording since 1 June 2015, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a245564b-46e0-4d9c-8d19-f45488971268

- inputSha256: `533d125b3813f97354338f4d61e3cad78035b2d0c99f9d1d2ef43207f97d866e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bd29d5b30661185851990903 (context), flemish-vlarem-ii-1995/p-e061048d245091fd77265e80 (cited), flemish-vlarem-ii-1995/p-d73e7686a3c03e67cd8bbc35 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a245564b-46e0-4d9c-8d19-f45488971268","kind":"obligation","title":"VLAREM II art. 4.4.8.1: installation, maintenance, repair, decommissioning, leak checks and recovery of stationary fire-protection equipment containing fluorinated greenhouse gases or ozone-depleting substances may only be done by a technician recognised under VLAREL art. 6, 2°, f), working for a company recognised under VLAREL art. 6, 7°, c); trainees enrolled for the certificate may work under supervision for at most one year","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om een certificaat te behalen als vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e061048d245091fd77265e80","versionStart":"2016-09-05","quote":"ART 4.4.8.1. (vanaf 2016-09-05)"}],"actor":{"text":"Technician and company carrying out work on stationary fire-protection equipment (for example gas extinguishing systems) containing fluorinated greenhouse gases or ozone-depleting substances.","evidenceIds":["e1","e4"]},"action":{"text":"Only a technician recognised for fire-protection equipment may install, maintain, repair or decommission the equipment, carry out its leak checks and recover the gases; the employing company must be recognised as a fire-protection equipment company for installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Art. 4.4.8.1 stands in part 4, the general environmental conditions for classified installations.","evidenceIds":["e8"]}],"exceptions":[{"text":"A person holding proof of enrolment in training for the VLAREL art. 17/2, 2° certificate may do the work on equipment with fluorinated greenhouse gases under supervision of a recognised technician, and must show the proof of enrolment on request.","evidenceIds":["e5","e6"]},{"text":"Manufacturing and repair at the manufacturer's sites for containers or parts of such equipment with fluorinated greenhouse gases are excluded.","evidenceIds":["e7"]}],"timing":[{"text":"The trainee exemption lasts at most one year from the date of enrolment.","evidenceIds":["e5"]}],"limitations":["Archived VLAREM II text from Codex Vlaanderen open data, read on 9 December 2026. The Codex table of contents gives the cited article version as valid from 5 September 2016 with no end date; whether a later amendment, an annulment or a transitional rule changes it on 9 December 2026 was not verified against the Belgian Official Gazette.","The article still cites Regulation (EU) No 517/2014, which Regulation (EU) 2024/573 repealed and replaced (saved as eu-f-gas-regulation-2024-573); how the Flemish reference is to be read after that replacement was not verified. VLAREL is saved (source flemish-vlarel-2010) and was read at review: art. 6, 2°, f) (technician for fire-protection equipment) and art. 6, 7°, c) (company for fire-protection equipment) exist in the version to 10 December 2026 and in the two later saved versions, and art. 17/2 requires a certificate of competence from a recognised training centre. The official registers of recognised technicians and companies were not consulted. The part 4 heading is quoted from the Codex table of contents. Art. 6.8.2.1 holds the same rule for equipment at non-classified installations (separate proposition lk-229f4b3e-5c85-4d95-83c0-596c519e4a51). The trainee exemption also ends when the person obtains the recognition.","Flie can at most store a worker's recognition number and expiry as the company's own unvalidated data; it cannot check recognitions against the official register.","Research proposition only, not a legal conclusion and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines. The environmental permit of a specific installation can deviate where the article allows it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-05","evidenceIds":["e9","e1","e2","e3","e4"],"note":"Start of the archived version of VLAREM II art. 4.4.8.1; the article holds no later first-application date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f

- inputSha256: `92448cbb65883484d6da891d49ee0ad81d059969dd04cfb0ba8e0db17a0e4b81`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (cited), flemish-vlarem-ii-1995/p-fd76128f3e8b032d22383fab (cited), flemish-vlarem-ii-1995/p-fe38a89c61bd96dcf5a9d92d (context), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (cited), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f","kind":"obligation","title":"VLAREM II art. 6.13.2.6 § 1 (Part 6, non-classified installations; from 12 December 2022): a non-classified fixed installation for charging batteries with more than 10 kW total installed power (art. 6.13.1.1, 4°), whether or not the battery is part of a vehicle, is at least 2.5 m from building materials not of fire class A1 or from combustible goods, or is housed in a separate room as required for fixed batteries by art. 6.13.2.3","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd76128f3e8b032d22383fab","versionStart":"2022-12-12","quote":"Vaste inrichtingen voor het laden van batterijen zijn minstens 2,5 meter verwijderd van bouwmaterialen die niet voldoen aan de brandklasse A1 of van brandbare goederen, of zijn ondergebracht in een afzonderlijk lokaal, zoals vereist voor vast opgestelde batterijen conform artikel 6.13.2.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-84a03672c99efb4141d08120","versionStart":"2022-12-12","quote":"Het daarvoor bestemde lokaal is gebouwd met bouwmaterialen brandklasse A1 voor de verticale wanden en het plafond en met bouwmaterialen brandklasse A1FL voor de vloer, met een brandwerendheid EI1 30. De deuren tussen het lokaal en de rest van de gebouwen hebben dezelfde brandwerendheid en zijn voorzien van een automatische sluiting."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e1c7f43835c4003fa42e83b","versionStart":"2022-12-12","quote":"ART 6.13.2.6. (vanaf 2022-12-12)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of a non-classified fixed charging installation with more than 10 kW total installed power, for example at a company depot.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Place the fixed charging installation at least 2.5 m from building materials that are not fire class A1 and from combustible goods, or house it in a separate room built as art. 6.13.2.3 requires for fixed batteries.","evidenceIds":["e5"]},"conditions":[{"text":"Part 6 of VLAREM II sets conditions for non-classified installations; chapter 6.13 covers non-classified electrical apparatus and non-classified installations for storing electricity, and section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4°.","evidenceIds":["e2","e3","e4"]},{"text":"Only fixed charging installations with a total installed power of more than 10 kW are covered, whether or not the battery is part of a vehicle; smaller installations (for example a 7 kW wallbox) are outside this rule.","evidenceIds":["e1"]},{"text":"The separate room, if chosen, is built with fire class A1 materials for walls and ceiling and A1FL for the floor, with fire resistance EI1 30, and with doors of the same fire resistance that close automatically.","evidenceIds":["e6"]}],"quantities":[{"text":"More than 10 kW total installed power; 2.5 m distance.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text; chapter 6.13 was replaced by the Flemish Government decree of 24 June 2022 (art. 45) with effect from 12 December 2022, and arts. 6.13.1.1, 6.13.2.4 and 6.13.2.6 are unchanged in the 10 and 13 December 2026 copies. That amending decree is not archived, so any transitional rule for installations existing before 12 December 2022 was not read; under DABM art. 5.4.7 (read as context) general and sectoral conditions apply to existing installations after any transition period the government sets. Force on the date of use was not verified against the Belgian Official Gazette.","These conditions concern non-classified installations; whether a given charging installation or battery is itself classified (for example under rubric 12 of the classification list) and then follows Part 5 and its permit was not checked. Whether a charging point is 'fixed' and how installed power is counted across several points was not verified. The scope of chapter 6.13 is in lk-2198d7e2-fefb-47b6-977f-76acdd5f55b9; heating, extinguishers, hot-work permit, smoking ban and A1 chimneys in these rooms (art. 6.13.2.5) are in lk-de557c70-7e07-4158-83a1-c55b6ebec0b9.","Art. 6.13.2.3 also requires an impermeable floor inert to electrolytes in a room for non-dry batteries; whether that part applies to a room chosen for charging installations is not stated and was not decided.","LR5 improvement 2026-12-15: split from the compound record lk-0a2b09e7-1e5b-406e-b7f4-0a657df8da10, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled three duties with different triggers; both blind reviews (-a and -b) found its title implied that all fixed charging installations are covered and that it never said chapter 6.13 concerns non-classified installations. This record states the 2.5 m distance or separate-room duty of art. 6.13.2.6 § 1. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation was not checked."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0a2b09e7-1e5b-406e-b7f4-0a657df8da10","evidenceIds":["e1"],"note":"Atomic successor: art. 6.13.2.6 § 1 (2.5 m or separate room)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e7","e8","e5"],"note":"Start of the archived version of VLAREM II art. 6.13.2.6: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2

- inputSha256: `8cf02399713eb48471ac33c1bec35d1bd514c2f7c474c84df3576983cde7d26d`
- dependencyDigests: `{"lk-9dc48910-e224-4416-8c06-1d58c9b54653": "8cf0913d8022e42084f2a99f052433523bf9eabc03b4687bcb8d05f5a5ddf01a"}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarema-2012/p-3c9c0ada545d8e0344a64f72 (context), flemish-vlarema-2012/p-3ceb006e840b8c29a7e7fe96 (cited), flemish-vlarema-2012/p-7c0339db5043f14de81a1a4f (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-ba4f2d9f1faee7af035b849a (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-a4b8537bc20f041fa3930453 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 2, 1° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): a PCB or PCT transformer that may continue to be used under VLAREMA art. 5.2.8.5 § 2 is set up only in the open air or in a dedicated fire-proof room, with no non-PCB transformer in that room unless separated with EI1 30, a warning text 'Opgelet: pcb-houdende transfo' in letters of at least 8 cm on the access door(s) and in the room (or the regulatory pictograms), and a ventilation grille of EI60; equivalent alternative measures are allowed in closed electricity rooms","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3ceb006e840b8c29a7e7fe96","versionId":"1431641","versionStart":"2021-08-27","quote":"§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: \"Opgelet: pcb-houdende transfo\". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid van EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;"}],"actor":{"text":"The operator of a PCB or PCT transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA) that may continue to be used under VLAREMA art. 5.2.8.5 § 2.","evidenceIds":["e3","e4","e9"]},"action":{"text":"Sets the transformer up only in the open air or in a fire-proof room intended for that purpose, and meets the room, signage and ventilation conditions of § 2, 1°.","evidenceIds":["e9"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"This matches the classification list (VLAREM II annex 1, rubric 12.2, Codex version from 3 November 2026): mobile transformers set up on a site for actual building, demolition or road works are not classified in rubric 12.2, and rubric 12.2, 2° classifies transformers with an individual rated power of more than 1000 kVA (class 2); point 1° of the rubric shows only '...' in the archived text. A transformer within rubric 12.2 falls under art. 5.12.0.2 instead (lk-2c7c762d-bb23-4f66-bad4-284f64ad022f and any successors).","evidenceIds":["e18","e19"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]},{"text":"Trigger: a transformer containing PCBs or PCTs that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2, for which art. 6.13.2.2 § 2 lifts the ban of § 1, first paragraph, 1° (stated in lk-9dc48910-e224-4416-8c06-1d58c9b54653). For those transformers the conditions of § 2 apply in addition to those of § 1 (§ 2, first paragraph, second sentence).","evidenceIds":["e8"]},{"text":"Which transformers may still continue to be used under VLAREMA art. 5.2.8.5 § 2 after its 31 December 2025 removal date (only the cleaning route of art. 5.2.8.7, second paragraph, remains on the archived text) is stated, with its unknowns, in lk-9dc48910-e224-4416-8c06-1d58c9b54653.","evidenceIds":["e14","e15"]},{"text":"§ 2, 1°: the transformer is set up only in the open air or in a fire-proof room intended for that purpose; no transformer without PCBs or PCTs is set up in that room unless a fire-resistant separation with fire resistance EI1 30 is provided between the transformers; the text 'Opgelet: pcb-houdende transfo' is displayed clearly legibly, in letters at least eight centimetres high, on the outside of the access door(s) and in the room itself; the room is ventilated through a ventilation grille with fire resistance EI60.","evidenceIds":["e9"]}],"exceptions":[{"text":"The warning text may be replaced by the regulatory pictograms that apply. In closed electricity rooms alternative measures may be taken provided they offer equivalent safety guarantees (§ 2, 1°, last sentences).","evidenceIds":["e9"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"quantities":[{"text":"Warning text in letters at least 8 cm high; separation EI1 30; ventilation grille EI60.","evidenceIds":["e9"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read. Chapter 6.13 contains no transitional rule for this provision in the archived text.","Whether a given transformer is classified in rubric 12.2 (then art. 5.12.0.2 applies) or falls under art. 6.13.1.1, 1° or 2°, depends on its rated power and use and was not checked for any installation.","Not archived and not read: the royal decree of 9 July 1986 on PCBs and PCTs, which applies alongside. VLAREMA art. 5.2.8.5 is stated in lk-a12c5c98-b242-47b9-a639-ba164c465ab6 and arts. 5.2.8.7 to 5.2.8.9 in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","The text does not define 'fire-proof room' (brandvrij lokaal), 'closed electricity rooms' or the 'regulatory pictograms'; which pictograms apply and which alternative measures are equivalent stays unknown.","For Flie: a contractor with a mobile site transformer of 100 kVA or more could carry this as advice on the site or equipment record; Flie does not judge compliance, does not decide whether a transformer contains PCBs and does not block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-r2b-fix, after blind final review run-lr5-opus-w6-r2b-fin-a f1, MAJOR ATOMICITY): the predecessor lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 bundled the § 1, first paragraph, 1° ban and its § 2 exception with the five § 2, 1° to 5° conditions for PCB transformers still in use. This successor states the § 2, 1° conditions on the set-up of a remaining PCB or PCT transformer and its room (siting, separation, signage and ventilation are kept together because they share one actor, one trigger and one object, the room or place where the transformer stands, in one numbered point); the predecessor keeps its text and history. VLAREMA art. 5.2.8.7 and VLAREM II annex 1, rubric 12.2, are archived and were read (final reviews -fin-a f2, f3 and -fin-b f1, f2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61918ca0-8c5b-40d3-840a-f1462164a8a3","evidenceIds":["e1","e8","e9"],"note":"Successor of the compound predecessor for the § 2, 1° conditions on the set-up of a remaining PCB or PCT transformer and its room (siting, separation, signage and ventilation are kept together because they share one actor, one trigger and one object, the room or place where the transformer stands, in one numbered point), from the same archived text."},{"type":"DEPENDS_ON","target":"lk-9dc48910-e224-4416-8c06-1d58c9b54653","evidenceIds":["e8"],"note":"§ 2, second sentence applies to 'de voormelde transformatoren', the PCB or PCT transformers for which § 2, first sentence lifts the ban of § 1, first paragraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e9","e14","e18","e19"],"note":"Latest start among the quoted parts: classification rubric 12.2, which marks the scope, stands in its version from 3 November 2026. VLAREM II art. 6.13.2.2 itself has stood in this wording since 12 December 2022, so for the main rule the date is later than strictly necessary. VLAREMA art. 5.2.8.5 § 2 let transformers with 0.005 to 0.05 per cent PCBs be removed by 31 December 2025 at the latest; that date had passed when this period starts, and on the archived text only the cleaning route remains."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 6.13.2.2 has no end date in the archived text, but the rule matters only while a PCB transformer may still be used under VLAREMA art. 5.2.8.5 § 2, whose removal date was 31 December 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8

- inputSha256: `42f04ea65b7a72e589953f24a8aab15f4860cc5482be4edd9a4c02e19923aa55`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-564430d35758da4dc5ae8da9 (context), flemish-vlarem-ii-1995/p-c9ffa5f2eab02809d73146bb (cited), flemish-vlarem-ii-1995/p-3074215f617b90ae0bdd7641 (context), flemish-vlarem-ii-1995/p-1688955e425d2190762ec0b6 (context), flemish-vlarem-ii-1995/p-764765c0dde88617c79289b7 (cited), flemish-vlarem-ii-1995/p-6f62d83e15c909ae996df953 (context), flemish-vlarem-ii-1995/p-8df7e6d2fb21dbf081f58181 (context), flemish-vlarem-ii-1995/p-456e951fd3b2b9ba0805da11 (cited), flemish-vlarem-ii-1995/p-13b39b2c8127604693b577ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8","kind":"obligation","title":"VLAREM II art. 5.16.4.4.8, § 2 (LPG refuelling stations of subrubric 16.4): in the no-open-fire zone, repair and maintenance work on the station installation that uses open fire or can cause sparks may only be done after the installation is shut down and while the flammable gas content in the work zone is below one fifth of the lower flammability limit, checked continuously during the work; not for loading and unloading of tank trucks, tank wagons and loading vessels, and a permit may deviate for in-company LPG refuelling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9ffa5f2eab02809d73146bb","versionStart":"2019-10-01","quote":"In de zone van open vuurverbod mogen herstel­lings- en onder­houds­werken van de installatie van het bevoorradingssta­tion, waarbij open vuur gebruikt wordt of waarbij vonken kunnen veroorzaakt worden, slechts uitgevoerd worden nadat de instal­latie is stilgelegd, en voor zover het gehalte aan brandbaar gas in de werk­zone minder bedraagt dan een vijfde van de laagste ontvlam­baarheidsgrens."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9ffa5f2eab02809d73146bb","versionStart":"2019-10-01","quote":"Dit gehalte moet tijdens de uitvoering van de werken voortdu­rend gecontro­leerd worden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-764765c0dde88617c79289b7","versionStart":"2019-10-01","quote":"§ 1. De zone van open vuurverbod omvat de vulplaats en een strook van 3 m gelegen omheen de vulplaats en de verdeelzuil."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-456e951fd3b2b9ba0805da11","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.8. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 that refuels motor vehicles with LPG (subsection 5.16.4.4) and whoever carries out repair or maintenance work on its installation in the no-open-fire zone; the paragraph is worded passively.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Carries out repair and maintenance work on the station installation in the no-open-fire zone that uses open fire or can cause sparks only after the installation is shut down and while the flammable gas content in the work zone stays below one fifth of the lower flammability limit, and checks that content continuously during the work.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Section 5.16.4 applies to the installations of subrubric 16.4 of the classification list; subsection 5.16.4.4 sets the conditions for non-domestic filling of portable containers and refuelling of motor vehicles with LPG.","evidenceIds":["e1","e3"]},{"text":"The no-open-fire zone comprises the filling place and a strip of 3 m around the filling place and the dispenser (art. 5.16.4.4.3, § 1, which also sets its height).","evidenceIds":["e7"]},{"text":"The rule concerns work that uses open fire or can cause sparks.","evidenceIds":["e5"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and loading vessels.","evidenceIds":["e2"]},{"text":"For refuelling with LPG of motor vehicles that stay within the company and are refuelled on site, the environmental permit may impose conditions that deviate from subsection 5.16.4.4.","evidenceIds":["e4"]}],"quantities":[{"text":"Flammable gas content in the work zone below 1/5 of the lower flammability limit.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-c3acfe3f-c5af-4a23-9299-4e6a274328e9; passages: p-c9ffa5f2eab02809d73146bb (§ 2), p-764765c0dde88617c79289b7 (art. 5.16.4.4.3, § 1), p-f3480a381e2960978446f584 (art. 5.16.4.1.1), p-856abbf196f87981d9073c1f (art. 5.16.4.4.0).","Archived VLAREM II consolidation (Codex Vlaanderen open data, plain text, SHA-256 1acee144…, versions in force on 6 December 2026 according to the source register); the article heading gives the start date of the archived wording and the passages have no version ID. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified.","Paragraph § 1bis of the same article (p-564430d35758da4dc5ae8da9: work in zoned areas follows the explosion-safety document and zoning plans; where it departs from them, a prior risk analysis and written instructions for the workers, for example a permit for dangerous work) is a separate rule read as context and not claimed here. Duties under the federal Code on well-being at work for hot work were not read.","Who bears the duty when a contractor performs the work (operator, contractor or both) is not stated in the passage and was not determined.","Transitional rules: no transitional provision for existing stations was found for art. 5.16.4.4.8 in the archive; the dated rules for LPG stations permitted before 1 July 2014 (art. 5.16.4.4.0, 4° and 5°, construction under annex 5.16.6.2 by 1 January 2019, and art. 5.16.4.4.12, coupling of emergency stops) concern other duties. Whether an older permit or another transitional rule still governs a given station is unknown.","LR5 improvement 2026-12-15: split from the compound record lk-c3acfe3f-c5af-4a23-9299-4e6a274328e9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found joined the § 1 damage-repair duty with this separate § 2 hot-work rule; this record states § 2 with the scope of art. 5.16.4.1.1, the zone definition of art. 5.16.4.4.3, § 1 and the exceptions of arts. 5.16.4.1.1 and 5.16.4.4.0, 6°. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c3acfe3f-c5af-4a23-9299-4e6a274328e9","evidenceIds":["e5"],"note":"Atomic successor: art. 5.16.4.4.8, § 2 (hot or spark-producing work in the no-open-fire zone)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e8","e5","e4"],"note":"Start of the archived versions of VLAREM II arts. 5.16.4.4.8 and 5.16.4.4.0. The Codex shows no start date for the scope article 5.16.4.1.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b27e60c0-16c5-492b-b0af-67a14edcccda

- inputSha256: `80e30ee05484bafbb19d77eabf1cd9bd3debc217c163515ae9088cb2796af9c2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-e42692225315c930593290ce (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (cited), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-fb5dcb3b2ba70c8eed119d4a (context), flemish-vlarem-ii-1995/p-361c3634d533370540abf974 (cited), flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-8a049f6ec9abd2970eb89bd2 (context), flemish-vlarem-ii-1995-codex-2026-12-10/p-83e7f5a913c05f213a52336b (cited), flemish-vlarem-ii-1995-codex-2026-12-10/p-2119866edb994c088fe89839 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b27e60c0-16c5-492b-b0af-67a14edcccda","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 2 (version from 1 January 2026): the operator of a classified refrigeration installation or heat pump (subrubric 16.3 of the classification list, art. 5.16.3.1) keeps a certificate from the builder or an environmental expert showing pressure tests (at least 1.5 × maximum working pressure for installations above 100 kPa absolute), construction to a recognised standard and code of good practice such as EN 378; the certificate is not required for small installations (nominal charge under 10 kg with thermostatic/electronic expansion valve or 3 kg with capillary for refrigerants without GHS02/06/07, 2.5 kg for GHS07 or LFL ≥ 3.5 %, 1 kg for GHS06 or LFL < 3.5 %) or for installations meeting the Belgian electrical, machinery or pressure-equipment marketing decrees; pre-commissioning operations follow EN 378 or an equivalent code of good practice","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"2) met een capillair expansiesysteem: 3 kg;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"Onder p moet hierbij verstaan worden de maxima­le werkdruk"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e16bd475214ec7e16606597","versionStart":"2026-01-01","quote":"d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;"},{"id":"e21","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-361c3634d533370540abf974","versionStart":"2016-09-05","quote":"Voor niet-ingedeelde stationaire koelinstallaties gelden de voorwaarden, vermeld in artikel 5.16.3.3, § 3, 4°."},{"id":"e23","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-10","passageId":"p-83e7f5a913c05f213a52336b","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"}],"actor":{"text":"The operator of a classified refrigeration installation or heat pump (subrubric 16.3 of the classification list); the certificate is drawn up by the builder or an environmental expert (pressure equipment or tanks discipline).","evidenceIds":["e3","e21"]},"action":{"text":"Keeps available for the supervising official a certificate showing successful pressure tests, construction to a recognised standard and construction of refrigerant-containing parts to a code of good practice such as EN 378, and, for parts pre-assembled by the manufacturer (monobloc systems), a certificate drawn up by competent experts on the manufacturer's behalf showing that those parts meet these conditions or a code or standard recognised in an EU country; and has pre-commissioning operations done in line with EN 378 or an equivalent code of good practice.","evidenceIds":["e2","e3","e4","e13","e15","e16","e20","e12"]},"conditions":[{"text":"Applies only to establishments under subrubric 16.3 of the classification list (art. 5.16.3.1, scope of section 5.16.3). For non-classified stationary refrigeration installations, art. 6.8.1.3 applies only the conditions of art. 5.16.3.3, § 3, 4°, not this § 2 certificate duty; whether a given installation is classified is a fact to be established, not assumed.","evidenceIds":["e21","e22"]}],"exceptions":[{"text":"No certificate for small installations below the nominal-charge limits per refrigerant class.","evidenceIds":["e5","e17","e6","e7","e8","e9"]},{"text":"No certificate for installations meeting the royal decrees on electrical equipment, machinery or pressure equipment.","evidenceIds":["e10","e18","e19","e11"]}],"timing":[{"text":"Article version from 1 January 2026; the archived Codex copy of 10 December 2026 shows the same version.","evidenceIds":["e1","e23"]}],"quantities":[{"text":"Small-installation limits: 10 kg (thermostatic or electronic expansion valve) or 3 kg (capillary) for refrigerants without GHS02, GHS06 or GHS07; 2.5 kg for GHS07 or flammable with LFL of 3.5 % or more; 1 kg for GHS06 or flammable with LFL below 3.5 % (such as propane, isobutane). Pressure tests at least 1.5 × p, p being the maximum working pressure, for installations above 100 kPa absolute.","evidenceIds":["e4","e13","e14","e17","e6","e7","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01', the only version of these provisions in the archived text. The later archived Codex copy of 10 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10, SHA-256 2a6640cd…) shows the same version with identical text for the article heading and § 2. The authentic Belgian Official Gazette text was not checked.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, which applies to classified refrigeration installations and heat pumps (rubric 16.3 of the classification list); non-classified installations fall under chapter 6.8 (see lk-3d7bce21 and lk-14e59202), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","The pressure-test table is extracted as a flattened row ('>= 1,5 x p' repeated); the passage contains many soft hyphens, which the quotes keep. Most packaged split and monobloc heat pumps for dwellings likely fall under the small-installation or CE-marking exemptions, but that was not verified per product.","LR5 improvement 2026-12-11: added § 2, 1°, d) (certificate by competent experts on the manufacturer's behalf for pre-assembled monobloc parts) to the action. The formal review no longer binds this wording and was cleared.","LR5 improvement 2026-12-11: limited the title, actor and a new condition to classified installations (subrubric 16.3, art. 5.16.3.1) and noted that art. 6.8.1.3 applies only § 3, 4° to non-classified installations; restored the 'or an equivalent code of good practice' alternative for pre-commissioning operations; updated the currency note with the 10 December 2026 Codex copy. The formal review no longer binds this wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of VLAREM II art. 5.16.3.3; the scope provisions quoted with it are older or undated. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b41805ad-658b-48e7-9833-2a7f554db564

- inputSha256: `3b23a7b2e329fff5ca38166f69ae2f96016daa644da7c7473647ea87091d8b4b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f84dab34b15f00cb59817e5f (context), flemish-vlarem-ii-1995/p-cd4d0620b084098af773fd9c (cited), flemish-vlarem-ii-1995/p-a259ad0f5685d821a2f4d40b (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-129def66c2b5366e60362e59 (context), flemish-vlarem-ii-1995/p-0e7982394fbcb8339ab42f41 (cited), flemish-vlarem-ii-1995/p-8ea3a6976d956aa61866630c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b41805ad-658b-48e7-9833-2a7f554db564","kind":"prohibition","title":"VLAREM II art. 6.4.0.1, § 5 (Part 6, environmental conditions for non-classified installations, of general application under art. 6.1.0.1): high-speed mechanical tools (sanding discs, grinders, drills and the like), high-pressure water cleaners and air compressors may not be used to work, cut or clean objects or surfaces of or coated with asbestos-containing material, or to remove asbestos","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd4d0620b084098af773fd9c","versionStart":"2016-09-05","quote":"§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"ART. 6.1.0.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e7982394fbcb8339ab42f41","versionStart":"2016-09-05","quote":"ART. 6.4.0.1. (vanaf 2016-09-05)"}],"actor":{"text":"Anyone working on asbestos-containing material (no specific actor named); Part 6 of VLAREM II sets environmental conditions for non-classified installations, which apply generally unless otherwise provided (art. 6.1.0.1), so the ban is not limited to operators of classified installations.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not use high-speed mechanical tools, high-pressure water cleaners or air compressors on asbestos-containing objects or surfaces, or to remove asbestos.","evidenceIds":["e1"]},"conditions":[{"text":"Working, cutting or cleaning objects or surfaces made of or coated with asbestos-containing material, or removing asbestos.","evidenceIds":["e1"]},{"text":"Part 6 conditions are of general application unless otherwise provided.","evidenceIds":["e3"]}],"limitations":["The prohibition is worded without exceptions in art. 6.4.0.1, § 5; art. 4.7.0.1, § 5 (p-783ef937ceb5564dc2b2c54b, Part 4, classified installations) has the same wording. The federal Code on well-being at work, art. VI.3-14, has its own parallel ban for workers and, since 22 December 2025, a derogation allowing tools that produce fine particles only for removal in a hermetically sealed zone (Title VI.3, chapter X, section 5) if the tool has manufacturer-fitted integrated extraction with an absolute filter, the manufacturer's instructions are followed, the risk analysis shows better worker protection than any other tool, and the derogation and its reasons are in the notification of art. VI.3-27. The regional text expresses no such derogation; the federal derogation is not read as lifting the regional environmental ban, and how the two regimes interact is unresolved and was not researched further. Cleaning asbestos-cement roofs with high-pressure water is a known practical case but the passage was not checked against guidance.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","LR5 improvement 2026-12-15: after two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) and an earlier GPT-6.2 final review (lp-d3ffe703346a82452b38ee8d, chatgpt-p1020), the Part 6 scope and its general application (art. 6.1.0.1) are quoted and stated, the parallel art. 4.7.0.1, § 5 for classified installations is named, and the separate federal Codex art. VI.3-14 ban with its sealed-zone derogation is recorded as an unresolved interaction, not as an exception to the regional ban.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e4","e5","e1"],"note":"Latest start among the quoted parts: art. 6.1.0.1, on the general application of Part 6, stands in its version from 23 February 2017. VLAREM II art. 6.4.0.1 § 5 itself has stood in this wording since 5 September 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bd3436e8-b658-45d8-9577-1b3631758646

- inputSha256: `d9b4509fd0d52b91f3c214db178ad4db77980c44feb0db367fb8516ff094027d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d11404f59a251fa2544769c6 (context), flemish-vlarem-ii-1995/p-c9ed5dd257ba3d9fa7a8bb6b (cited), flemish-vlarem-ii-1995/p-b3e127f17c10b0f05f73f2cc (context), flemish-vlarem-ii-1995/p-8445d48035b3d15a8ac0eafb (cited), flemish-vlarem-ii-1995/p-b09e80e1da2c71aeed0f89d0 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (cited), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (cited), flemish-vlarem-ii-1995/p-03ac897c5555cebbd8f9c2c2 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (cited), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd3436e8-b658-45d8-9577-1b3631758646","kind":"obligation","title":"VLAREM II art. 5.17.4.3.6 § 2 (above-ground storage of dangerous liquids, rubric 17; version from 1 June 2015): fixed tanks are placed on a support block or surface of sufficient size to prevent the load from causing uneven settlement that could create a risk of tipping or breakage, and for setting up tanks with an individual water capacity from 50,000 l a stability study is made by the architect or engineer named in § 1; for existing tanks (art. 5.17.4.3.19 §§ 1-2) and tanks newly classified from 1 June 2015 (art. 5.17.4.3.20 § 1) whether the construction and installation-method exemptions reach this rule is unknown, while newly classified tanks outside a tank park meet art. 5.17.4.3.6 from 1 June 2020 unless the permit says otherwise (§ 4) and existing tanks outside a tank park had to meet the pre-2015 arts. 5.17.3.6-5.17.3.8, not archived, by 1 January 2003 (§ 7)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c9ed5dd257ba3d9fa7a8bb6b","versionStart":"2015-06-01","quote":"ART. 5.17.4.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8445d48035b3d15a8ac0eafb","versionStart":"2015-06-01","quote":"§2. Vaste houders worden op een steunblok of -vlak van voldoende afmetingen geplaatst om te beletten dat de belasting ongelijke inzakkingen veroorzaakt, waaruit een gevaar voor kanteling of voor breuk zou kunnen ontstaan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8445d48035b3d15a8ac0eafb","versionStart":"2015-06-01","quote":"Voor de opstelling van houders met een individueel waterinhoudsvermogen vanaf 50.000 l wordt een stabiliteitsstudie gemaakt door de deskundige, vermeld in paragraaf 1."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.\nAls de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.\nDie houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca8ab011699a36bf880a2977","versionStart":"2026-12-06","quote":"§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:\n1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;\n2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-547f0786e1f04932729c69b5","versionStart":"2026-12-06","quote":"§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d1b6525b1e1bc812229b220","versionStart":"2017-02-23","quote":"§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e16","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"\"tankenpark\": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"The operator of a rubric 17 installation that stores dangerous liquids in above-ground fixed tanks; the stability study is made by the expert named in § 1 (architect, civil engineer-architect, civil construction engineer or industrial engineer in construction).","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Places every fixed tank on a support block or surface of sufficient size to prevent uneven settlement that could create a risk of tipping or breakage, and for tanks with an individual water capacity from 50,000 l has a stability study made by the § 1 expert.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The support rule applies to every fixed tank, whatever its capacity; the stability study applies from 50,000 l individual water capacity.","evidenceIds":["e2","e3"]},{"text":"Section 5.17.4 applies to the installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1), within subsection 5.17.4.3 on storage of dangerous liquids in above-ground tanks; short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree, unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage of such products (art. 5.17.4.1.2 § 2).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"Existing tanks for group 1 and 2 liquids are tanks permitted on 1 January 1993 or with a renewal application pending then, tanks in use on 1 September 1991 not classified under title I of the ARAB, and tanks notified before 1 July 1993 under title I of VLAREM, which remain existing on renewal of the permit; by derogation, gasoil or heating-oil tanks within rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995 are also existing tanks (art. 5.17.4.3.19 § 1). Existing tanks for group 3 liquids are defined in § 2 (not quoted here). The provisions of the section on the construction and installation method of the tanks, their pipes and the filling point do not apply to existing tanks (§ 3); whether the rules of this paragraph are such provisions is not settled by the text and stays unknown. A replacement tank meets all provisions of the chapter except the separation distances (§ 6).","evidenceIds":["e7","e8","e10"]},{"text":"Existing tanks outside a tank park: art. 5.17.4.3.19 § 5 sets dates (1 August 1999 to 1 January 2006) by which existing tanks meet the chapter, except the provisions on the construction and placing of the tanks and pipes (provided § 4 is met) and on the construction and liquid-tightness of the bund of tank parks; by derogation from § 5, existing tanks that are not part of a tank park (one or more above-ground tanks within one bund with a total capacity of more than 250 m3, art. 1.1.2) had to meet arts. 5.17.3.6, 5.17.3.7 and 5.17.3.8 'as applicable before 1 June 2015' by 1 January 2003 (§ 7). The text of those pre-2015 articles is not archived, so whether they imposed support or stability requirements comparable to this paragraph stays unknown.","evidenceIds":["e9","e11","e16"]},{"text":"Newly classified tanks: for above-ground tanks holding dangerous substances not classified before 1 June 2015 and classified in rubric 17.2 or 17.3 from that date, the section's provisions on the construction and installation method of the tanks, their pipes, the bund, the filling place and the filling point do not apply (art. 5.17.4.3.20 § 1); whether the support and stability-study rules of this paragraph are such provisions is not settled by the text and stays unknown. A replacement tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2). But by derogation from § 1, such tanks that are not part of a tank park (one or more above-ground tanks within one bund with a total capacity of more than 250 m3, art. 1.1.2) meet art. 5.17.4.3.6 by 1 June 2020 at the latest, unless the environmental permit says otherwise (§ 4). On renewal of the environmental permit, § 1 tanks are deemed existing tanks as referred to in art. 5.17.4.3.19 § 2 (§ 3).","evidenceIds":["e12","e13","e14","e15","e16"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Tanks newly classified from 1 June 2015 that are not part of a tank park: compliance with art. 5.17.4.3.6 by 1 June 2020 at the latest, unless the permit says otherwise (art. 5.17.4.3.20 § 4).","evidenceIds":["e15"]},{"text":"Existing tanks outside a tank park: compliance with the pre-1 June 2015 arts. 5.17.3.6 to 5.17.3.8 by 1 January 2003 (art. 5.17.4.3.19 § 7); their content is not archived.","evidenceIds":["e11"]}],"quantities":[{"text":"Stability study from 50,000 l individual water capacity; tank park: more than 250 m3 in one bund.","evidenceIds":["e3","e16"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.4.3.6 in its version from 1 June 2015; art. 5.17.4.3.19 is quoted in its version from 6 December 2026, art. 5.17.4.3.20 in its version from 23 February 2017 and art. 1.1.2 in its version from 12 December 2026 (archived separately). The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions of arts. 5.17.4.3.6, 5.17.4.3.19 and 5.17.4.3.20 with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); short-term storage linked to transport, including loading and unloading, is excluded unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage (art. 5.17.4.1.2 § 2). Subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given store is classified, and in which class, was not verified.","The bund-and-foundation rule of § 1 is stated in lk-4d26eb44-c013-41e4-a91d-05eefacd8cf6; §§ 3-5 and § 6 of the article are stated in lk-a052ff94-322a-4b11-8914-ff38ddd1d847 and lk-96396793-bddd-4bcd-b56c-51f2d2905984.","The code of good practice for bunds and foundations is not identified in the text and was not read; 'code van goede praktijk' is defined in art. 1.1.2 (not quoted here).","For Flie: a contractor building bunds or tank foundations, or a depot tank record, could carry this rule as advice and keep the expert documents the office enters; Flie does not judge a design, decide whether a tank is 'existing', or block a worker.","Research package rq-2f4089cb9566889f0dbfceefef2bf2b3 (flemish-vlarem-ii-1995), inherited from the original.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-7fb9da2f-f061-4d37-95d4-514a72f91369 compound (art. 5.17.4.3.6 § 1 and § 2 have different objects and capacity triggers) and its existing-tank exception incomplete (art. 5.17.4.3.19 § 1, third paragraph, and § 7). This successor states one paragraph with the section scope, its exclusions and the transitional rules; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7fb9da2f-f061-4d37-95d4-514a72f91369","evidenceIds":["e1","e2","e3"],"note":"Successor of the compound predecessor for art. 5.17.4.3.6 § 2, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e1","e17","e16"],"note":"Latest start among the parts the record relies on: the definition quoted from art. 1.1.2 stands in its version from 12 December 2026, and the rule on existing tanks, art. 5.17.4.3.19, in its version from 6 December 2026. VLAREM II art. 5.17.4.3.6 itself has stood in this wording since 1 June 2015, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1795a55-fed3-4649-94fe-d4c52480a4e4

- inputSha256: `ebcfdb490ea0b617f2a76eb313e35c958f83543c3198ba1d61f649c283ff9d6f`
- dependencyDigests: `{"lk-9dc48910-e224-4416-8c06-1d58c9b54653": "8cf0913d8022e42084f2a99f052433523bf9eabc03b4687bcb8d05f5a5ddf01a"}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarema-2012/p-3c9c0ada545d8e0344a64f72 (context), flemish-vlarema-2012/p-3ceb006e840b8c29a7e7fe96 (cited), flemish-vlarema-2012/p-7c0339db5043f14de81a1a4f (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-ba4f2d9f1faee7af035b849a (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-a4b8537bc20f041fa3930453 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1795a55-fed3-4649-94fe-d4c52480a4e4","kind":"prohibition","title":"VLAREM II art. 6.13.2.2 § 2, 5° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): for an existing transformer containing PCBs that may continue to be used under VLAREMA art. 5.2.8.5 § 2, topping up with PCBs is prohibited, and until it is cleaned, taken out of use or removed under VLAREMA, maintenance may continue only to keep the PCBs within the technical standards or specifications for dielectric quality, provided the transformer is in good condition and does not leak","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3ceb006e840b8c29a7e7fe96","versionId":"1431641","versionStart":"2021-08-27","quote":"§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"5° met behoud van de toepassing van het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gelden voor de bestaande transformatoren die pcb's bevatten, de volgende voorwaarden:\na) het bijvullen van transformatoren met pcb's is verboden;\nb) het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet als het doel ervan is ervoor te zorgen dat de pcb's die de apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, op voorwaarde dat de transformatoren in goede staat zijn en geen lekken vertonen."}],"actor":{"text":"The operator of an existing transformer containing PCBs within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA) that may continue to be used under VLAREMA art. 5.2.8.5 § 2.","evidenceIds":["e3","e4","e13"]},"action":{"text":"Does not top up the transformer with PCBs, and until it is cleaned, taken out of use or removed under VLAREMA, continues its maintenance only to keep the PCBs it contains within the technical standards or specifications for dielectric quality, and only while it is in good condition and does not leak.","evidenceIds":["e13"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"This matches the classification list (VLAREM II annex 1, rubric 12.2, Codex version from 3 November 2026): mobile transformers set up on a site for actual building, demolition or road works are not classified in rubric 12.2, and rubric 12.2, 2° classifies transformers with an individual rated power of more than 1000 kVA (class 2); point 1° of the rubric shows only '...' in the archived text. A transformer within rubric 12.2 falls under art. 5.12.0.2 instead (lk-2c7c762d-bb23-4f66-bad4-284f64ad022f and any successors).","evidenceIds":["e18","e19"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]},{"text":"Trigger: a transformer containing PCBs or PCTs that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2, for which art. 6.13.2.2 § 2 lifts the ban of § 1, first paragraph, 1° (stated in lk-9dc48910-e224-4416-8c06-1d58c9b54653). For those transformers the conditions of § 2 apply in addition to those of § 1 (§ 2, first paragraph, second sentence).","evidenceIds":["e8"]},{"text":"Which transformers may still continue to be used under VLAREMA art. 5.2.8.5 § 2 after its 31 December 2025 removal date (only the cleaning route of art. 5.2.8.7, second paragraph, remains on the archived text) is stated, with its unknowns, in lk-9dc48910-e224-4416-8c06-1d58c9b54653.","evidenceIds":["e14","e15"]},{"text":"§ 2, 5°: without prejudice to the VLAREMA decree of 17 February 2012 as regards PCBs, for existing transformers containing PCBs, topping up with PCBs is prohibited (a), and until they are cleaned, taken out of use or removed under that decree, their maintenance may continue only to keep the PCBs they contain within the technical standards or specifications for dielectric quality, provided the transformers are in good condition and do not leak (b).","evidenceIds":["e13"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read. Chapter 6.13 contains no transitional rule for this provision in the archived text.","Whether a given transformer is classified in rubric 12.2 (then art. 5.12.0.2 applies) or falls under art. 6.13.1.1, 1° or 2°, depends on its rated power and use and was not checked for any installation.","Not archived and not read: the royal decree of 9 July 1986 on PCBs and PCTs, which applies alongside. VLAREMA art. 5.2.8.5 is stated in lk-a12c5c98-b242-47b9-a639-ba164c465ab6 and arts. 5.2.8.7 to 5.2.8.9 in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","The article does not define an 'existing' PCB transformer or give a reference date for it; that stays unknown. Point 5° refers to PCBs only, not to PCTs.","The technical standards or specifications for dielectric quality are not named; they stay unknown.","For Flie: a contractor with a mobile site transformer of 100 kVA or more could carry this as advice on the site or equipment record; Flie does not judge compliance, does not decide whether a transformer contains PCBs and does not block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-r2b-fix, after blind final review run-lr5-opus-w6-r2b-fin-a f1, MAJOR ATOMICITY): the predecessor lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 bundled the § 1, first paragraph, 1° ban and its § 2 exception with the five § 2, 1° to 5° conditions for PCB transformers still in use. This successor states the § 2, 5° conditions on topping up and maintenance of an existing PCB transformer (a and b are kept together because both limit what may be done to the same existing transformer during its remaining use, with the same actor and the same 'existing' trigger and VLAREMA reservation); the predecessor keeps its text and history. VLAREMA art. 5.2.8.7 and VLAREM II annex 1, rubric 12.2, are archived and were read (final reviews -fin-a f2, f3 and -fin-b f1, f2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61918ca0-8c5b-40d3-840a-f1462164a8a3","evidenceIds":["e1","e8","e13"],"note":"Successor of the compound predecessor for the § 2, 5° conditions on topping up and maintenance of an existing PCB transformer (a and b are kept together because both limit what may be done to the same existing transformer during its remaining use, with the same actor and the same 'existing' trigger and VLAREMA reservation), from the same archived text."},{"type":"DEPENDS_ON","target":"lk-9dc48910-e224-4416-8c06-1d58c9b54653","evidenceIds":["e8"],"note":"§ 2, second sentence applies to 'de voormelde transformatoren', the PCB or PCT transformers for which § 2, first sentence lifts the ban of § 1, first paragraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e13","e14","e18","e19"],"note":"Latest start among the quoted parts: classification rubric 12.2, which marks the scope, stands in its version from 3 November 2026. VLAREM II art. 6.13.2.2 itself has stood in this wording since 12 December 2022, so for the main rule the date is later than strictly necessary. VLAREMA art. 5.2.8.5 § 2 let transformers with 0.005 to 0.05 per cent PCBs be removed by 31 December 2025 at the latest; that date had passed when this period starts, and on the archived text only the cleaning route remains."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 6.13.2.2 has no end date in the archived text, but the rule matters only while a PCB transformer may still be used under VLAREMA art. 5.2.8.5 § 2, whose removal date was 31 December 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8

- inputSha256: `696024d3084a2e7472eb9c9cd36c8038ea45a43af78950b70aa515fda40c06cb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (context), flemish-vlarem-ii-1995/p-4e2c2e692efa65a0db5cc381 (context), flemish-vlarem-ii-1995/p-3f0768264cf97e3ae5065c08 (cited), flemish-vlarem-ii-1995/p-1e1c7f43835c4003fa42e83b (context), flemish-vlarem-ii-1995/p-5d416e57c6fb490d3907595e (context), flemish-vlarem-ii-1995/p-12b7ee8841ef85945cd4f3bf (cited), flemish-vlarem-ii-1995/p-36ab80914d25af064a88eda1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8","kind":"obligation","title":"VLAREM II art. 6.13.2.5, second and third paragraphs (non-classified transformers, batteries and charging installations of chapter 6.13, from 12 December 2022): rooms housing fixed transformers, fixed non-dry batteries or fixed charging installations have portable and mobile extinguishers of at least 1 extinguishing unit per 150 m2 and at least 2 per construction level, at least half of the mobile extinguishers having a capacity of 1 or 1.5 units; not for transformers in closed electricity cabins meeting Synergrid C2/112, with proof always available to the inspector","jurisdiction":"BE-VLG","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"Dit hoofdstuk is van toepassing op de volgende inrichtingen:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"In de lokalen, vermeld in het eerste lid, zijn draagbare en mobiele blustoestellen aanwezig naar rato van minimaal 1 bluseenheid per 150 m2, met minstens 2 bluseenheden per constructieniveau. Ten minste de helft van de mobiele blustoestellen heeft een capaciteit van 1 of 1,5 bluseenheid."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"Het tweede lid is niet van toepassing op transformatoren in afgesloten elektriciteitscabines die voldoen aan de technische voorschriften voor de aansluiting van een elektriciteitscabine, vermeld in de voorschriften van C2/112 van Synergrid. Een staving met een keuring van een erkend controleorganisme, of met een keuring of document van de distributienetbeheerder waarin beschreven is dat aan de voorschriften van C2/112 voldaan wordt, wordt altijd ter beschikking van de toezichthouder gehouden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f0768264cf97e3ae5065c08","versionStart":"2022-12-12","quote":"ART 6.13.2.5. (vanaf 2022-12-12)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b7ee8841ef85945cd4f3bf","quote":"(verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)"}],"actor":{"text":"The operator of rooms housing fixed transformers, fixed batteries that are not dry batteries, or fixed battery-charging installations within the scope of chapter 6.13 (non-classified installations); the article is worded passively.","evidenceIds":["e1","e8"]},"action":{"text":"Provides portable and mobile extinguishers in the rooms at a rate of at least 1 extinguishing unit per 150 m2, with at least 2 per construction level, and at least half of the mobile extinguishers with a capacity of 1 or 1.5 extinguishing units.","evidenceIds":["e9"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations; chapter 6.13 and its section 6.13.2 apply to mobile transformers of 100 kVA or more on a site for actual construction, demolition or road works, other transformers of 100 kVA up to 1000 kVA, fixed batteries whose capacity in Ah times terminal voltage in V exceeds 10,000, and fixed installations (charging points and the like) of more than 10 kW total installed power for charging batteries, whether or not part of a vehicle (art. 6.13.1.1, 1° to 4°, and art. 6.13.2.1).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"The extinguisher rule does not apply to transformers in closed electricity cabins that meet the technical requirements for connecting an electricity cabin in Synergrid C2/112; proof by an inspection of an accredited inspection body, or an inspection or document of the distribution system operator stating that C2/112 is met, is always kept available to the inspector. This exception is in art. 6.13.2.5 only.","evidenceIds":["e10"]}],"quantities":[{"text":"At least 1 extinguishing unit per 150 m2 and at least 2 per construction level; at least half of the mobile extinguishers of 1 or 1.5 extinguishing units.","evidenceIds":["e9"]}],"limitations":["Split in LR5 from lk-de557c70-7e07-4158-83a1-c55b6ebec0b9; passages: p-3f0768264cf97e3ae5065c08 (art. 6.13.2.5), p-36e238dc91ad289c98f8ff58 (art. 6.13.1.1), p-8aebb31d879d55fb1eab2bea (art. 6.13.2.1), p-b91530af477835aa355d543a (Part 6 heading).","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Synergrid C2/112 is a technical prescription of the distribution system operators, not archived and not law in itself; its content was not read.","Transitional rules: no transitional provision for existing rooms was found in chapter 6.13 as archived (arts. 6.13.1.1 to 6.13.2.6, from 12 December 2022, read); only art. 6.13.2.2 gives existing transformers until a first renewal, change, replacement or move for the liquid-tight bund. Whether another transitional rule applies is unknown.","Art. 5.12.0.4 sets similar duties for rooms of classified rubric 12 installations; only its fire-permit item is proposed, in lk-b98fd70f-b0bb-47ee-beab-49e468d8cebf. The Synergrid C2/112 exception of art. 6.13.2.5 has no counterpart in art. 5.12.0.4.","LR5 improvement 2026-12-15: split from the compound record lk-de557c70-7e07-4158-83a1-c55b6ebec0b9, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found merged two articles with different scopes (art. 6.13.2.5 and art. 5.12.0.4) and five separate duties, letting the C2/112 exception read as applying to rubric 12; this record states the extinguisher rule of the second paragraph with the C2/112 exception of the third paragraph, with the scope of arts. 6.13.1.1 and 6.13.2.1. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-de557c70-7e07-4158-83a1-c55b6ebec0b9","evidenceIds":["e9"],"note":"Atomic successor: art. 6.13.2.5, second and third paragraphs (extinguishers, C2/112 exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-12","evidenceIds":["e11","e12","e8"],"note":"Start of the archived version of VLAREM II art. 6.13.2.5: chapter 6.13 was replaced by art. 45 of the Flemish government decree of 24 June 2022, in force on 12 December 2022 according to the Codex. The ministerial decree that set this date is not archived, and no transitional rule was found for the chapter, except for existing transformers in art. 6.13.2.2 itself. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c9545be5-16fd-41cb-8854-a6a734abfa32

- inputSha256: `12fd6e02c6c2e93da49cd5cb4f212ba72778e6eb893c818976bb6692b27b6d43`
- dependencyDigests: `{"lk-9dc48910-e224-4416-8c06-1d58c9b54653": "8cf0913d8022e42084f2a99f052433523bf9eabc03b4687bcb8d05f5a5ddf01a"}`
- passages: flemish-vlarem-ii-1995/p-8aebb31d879d55fb1eab2bea (cited), flemish-vlarem-ii-1995/p-3dfc7ebd22b1cfd32256f987 (cited), flemish-vlarem-ii-1995/p-e6e80961ced80856567e1114 (cited), flemish-vlarem-ii-1995/p-e0ec376cb411efd47c1f27e0 (cited), flemish-vlarem-ii-1995/p-915dd7f3d986d40fde72edae (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (context), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (cited), flemish-vlarem-ii-1995/p-eaa2ce0c302c741a4ec390a1 (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995/p-4afabf6a720482c9c46581ce (context), flemish-vlarem-ii-1995/p-9976044fa3d49ebaa757daec (cited), flemish-vlarem-ii-1995/p-5593a0901aff28677fd7f8c0 (context), flemish-vlarem-ii-1995/p-84a03672c99efb4141d08120 (context), flemish-vlarema-2012/p-3c9c0ada545d8e0344a64f72 (context), flemish-vlarema-2012/p-3ceb006e840b8c29a7e7fe96 (cited), flemish-vlarema-2012/p-7c0339db5043f14de81a1a4f (context), flemish-vlarema-2012/p-95f3e2616b1a54dab182fd4f (context), flemish-vlarema-2012/p-e1df8943e73b0b02e10bede9 (cited), flemish-vlarema-2012/p-f07e82666a72812b2b1b324e (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-ba4f2d9f1faee7af035b849a (context), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-a4b8537bc20f041fa3930453 (cited), flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03/p-c2ca6aae462061f1a3378721 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9545be5-16fd-41cb-8854-a6a734abfa32","kind":"obligation","title":"VLAREM II art. 6.13.2.2 § 2, 3° (Part 6, non-classified transformers of art. 6.13.1.1, 1°-2°; version from 12 December 2022): for a PCB or PCT transformer that may continue to be used under VLAREMA art. 5.2.8.5 § 2, all materials contaminated with PCBs or PCTs, including cleaning cloths and work clothes, are taken to an installation for the disposal of hazardous waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3dfc7ebd22b1cfd32256f987","versionStart":"2022-12-12","quote":"ART 6.13.2.2. (vanaf 2022-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6e80961ced80856567e1114","versionStart":"2022-12-12","quote":"§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8aebb31d879d55fb1eab2bea","versionStart":"2022-12-12","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-36e238dc91ad289c98f8ff58","versionStart":"2022-12-12","quote":"1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;\n2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9976044fa3d49ebaa757daec","versionStart":"2017-02-23","quote":"Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3ceb006e840b8c29a7e7fe96","versionId":"1431641","versionStart":"2021-08-27","quote":"§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-e1df8943e73b0b02e10bede9","versionId":"1191423","versionStart":"2012-06-01","quote":"Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten."},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2."},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03","passageId":"p-a4b8537bc20f041fa3930453","versionId":"1553165","versionStart":"2026-11-03","quote":"12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e0ec376cb411efd47c1f27e0","versionStart":"2022-12-12","quote":"3° alle materialen die met pcb's of pct's verontreinigd zijn, met inbegrip van poetsdoeken, werkkledij en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;"}],"actor":{"text":"The operator of a PCB or PCT transformer within art. 6.13.1.1, 1° (mobile transformer with an individual rated power of 100 kVA or more set up on a site for actual building, demolition or road works) or 2° (other transformer with an individual rated power of 100 kVA up to and including 1000 kVA) that may continue to be used under VLAREMA art. 5.2.8.5 § 2.","evidenceIds":["e3","e4","e11"]},"action":{"text":"Has all materials contaminated with PCBs or PCTs, including cleaning cloths, work clothes and the like, taken to an installation for the disposal of hazardous waste.","evidenceIds":["e11"]},"conditions":[{"text":"Part 6 of VLAREM II sets environmental conditions for non-classified installations, and its conditions apply generally unless otherwise provided (art. 6.1.0.1). Section 6.13.2 applies to the installations of art. 6.13.1.1, 1° to 4° (art. 6.13.2.1); art. 6.13.2.2 concerns the transformers of 1° and 2°. A transformer below 100 kVA, or a transformer other than a mobile site transformer above 1000 kVA, is not within those points.","evidenceIds":["e3","e4","e5","e6"]},{"text":"This matches the classification list (VLAREM II annex 1, rubric 12.2, Codex version from 3 November 2026): mobile transformers set up on a site for actual building, demolition or road works are not classified in rubric 12.2, and rubric 12.2, 2° classifies transformers with an individual rated power of more than 1000 kVA (class 2); point 1° of the rubric shows only '...' in the archived text. A transformer within rubric 12.2 falls under art. 5.12.0.2 instead (lk-2c7c762d-bb23-4f66-bad4-284f64ad022f and any successors).","evidenceIds":["e18","e19"]},{"text":"§ 1 applies without prejudice to the royal decree of 9 July 1986 regulating substances and preparations containing polychlorinated biphenyls and polychlorinated terphenyls.","evidenceIds":["e2"]},{"text":"Trigger: a transformer containing PCBs or PCTs that may continue to be used in accordance with VLAREMA art. 5.2.8.5 § 2, for which art. 6.13.2.2 § 2 lifts the ban of § 1, first paragraph, 1° (stated in lk-9dc48910-e224-4416-8c06-1d58c9b54653). For those transformers the conditions of § 2 apply in addition to those of § 1 (§ 2, first paragraph, second sentence).","evidenceIds":["e8"]},{"text":"Which transformers may still continue to be used under VLAREMA art. 5.2.8.5 § 2 after its 31 December 2025 removal date (only the cleaning route of art. 5.2.8.7, second paragraph, remains on the archived text) is stated, with its unknowns, in lk-9dc48910-e224-4416-8c06-1d58c9b54653.","evidenceIds":["e14","e15"]},{"text":"§ 2, 3°: all materials contaminated with PCBs or PCTs, including cleaning cloths, work clothes and the like, are taken to an installation for the disposal of hazardous waste.","evidenceIds":["e11"]}],"timing":[{"text":"Article version from 12 December 2022.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 6.13.2.2 in its version from 12 December 2022, the only version of the article in the archive; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read. Chapter 6.13 contains no transitional rule for this provision in the archived text.","Whether a given transformer is classified in rubric 12.2 (then art. 5.12.0.2 applies) or falls under art. 6.13.1.1, 1° or 2°, depends on its rated power and use and was not checked for any installation.","Not archived and not read: the royal decree of 9 July 1986 on PCBs and PCTs, which applies alongside. VLAREMA art. 5.2.8.5 is stated in lk-a12c5c98-b242-47b9-a639-ba164c465ab6 and arts. 5.2.8.7 to 5.2.8.9 in lk-9a2100d0-48b7-4ce9-87de-5aac3dab29b4.","The text does not say who carries the materials away or which installations qualify; the VLAREMA rules on hazardous waste were not applied here.","For Flie: a contractor with a mobile site transformer of 100 kVA or more could carry this as advice on the site or equipment record; Flie does not judge compliance, does not decide whether a transformer contains PCBs and does not block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-r2b-fix, after blind final review run-lr5-opus-w6-r2b-fin-a f1, MAJOR ATOMICITY): the predecessor lk-61918ca0-8c5b-40d3-840a-f1462164a8a3 bundled the § 1, first paragraph, 1° ban and its § 2 exception with the five § 2, 1° to 5° conditions for PCB transformers still in use. This successor states the § 2, 3° condition on materials contaminated with PCBs or PCTs from a remaining PCB or PCT transformer; the predecessor keeps its text and history. VLAREMA art. 5.2.8.7 and VLAREM II annex 1, rubric 12.2, are archived and were read (final reviews -fin-a f2, f3 and -fin-b f1, f2).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61918ca0-8c5b-40d3-840a-f1462164a8a3","evidenceIds":["e1","e8","e11"],"note":"Successor of the compound predecessor for the § 2, 3° condition on materials contaminated with PCBs or PCTs from a remaining PCB or PCT transformer, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-9dc48910-e224-4416-8c06-1d58c9b54653","evidenceIds":["e8"],"note":"§ 2, second sentence applies to 'de voormelde transformatoren', the PCB or PCT transformers for which § 2, first sentence lifts the ban of § 1, first paragraph, 1°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e11","e14","e18","e19"],"note":"Latest start among the quoted parts: classification rubric 12.2, which marks the scope, stands in its version from 3 November 2026. VLAREM II art. 6.13.2.2 itself has stood in this wording since 12 December 2022, so for the main rule the date is later than strictly necessary. VLAREMA art. 5.2.8.5 § 2 let transformers with 0.005 to 0.05 per cent PCBs be removed by 31 December 2025 at the latest; that date had passed when this period starts, and on the archived text only the cleaning route remains."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 6.13.2.2 has no end date in the archived text, but the rule matters only while a PCB transformer may still be used under VLAREMA art. 5.2.8.5 § 2, whose removal date was 31 December 2025. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a

- inputSha256: `c06117d7b046ebda586a0563a8390c8f1fc5854d1f0fcddc4d557f2b4dd44038`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-31b3bc72f222f22882ba606f (context), flemish-vlarem-ii-1995/p-f8d0bf10539dc2ec82eda533 (cited), flemish-vlarem-ii-1995/p-99410550b1163d0829f676d5 (context), flemish-vlarem-ii-1995/p-f809e4d717a0251868026453 (cited), flemish-vlarem-ii-1995/p-1a9578bb24cdca5cb7a4eb6e (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7fe55cd0474f3b2d6fe48c65 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-4eedb8a127291e7d94c33c59 (context), flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (context), flemish-vlarem-ii-1995/p-b30bef1f81f2714c4bf3fd8f (context), flemish-vlarem-ii-1995/p-1021c5afddf735c2b3b08030 (cited), flemish-vlarem-ii-1995/p-68dbc574365c1f8526a3cffe (context), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (cited), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-ca8ab011699a36bf880a2977 (cited), flemish-vlarem-ii-1995/p-7f7ede0f5794009c4d2c16de (cited), flemish-vlarem-ii-1995/p-547f0786e1f04932729c69b5 (cited), flemish-vlarem-ii-1995/p-03ac897c5555cebbd8f9c2c2 (context), flemish-vlarem-ii-1995/p-149f67a94539ff1cf9090106 (context), flemish-vlarem-ii-1995/p-9f4f9d1c26069a75f657aa5c (cited), flemish-vlarem-ii-1995/p-5afc6a8316345afa73777828 (cited), flemish-vlarem-ii-1995/p-5d1b6525b1e1bc812229b220 (cited), flemish-vlarem-ii-1995/p-93f969338ba0a6e5517597ce (cited), flemish-vlarem-ii-1995/p-36ab3397f2e3e03026f3bc4d (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a","kind":"prohibition","title":"VLAREM II art. 5.17.4.3.1 § 2, first paragraph (above-ground stores of dangerous liquids, version from 1 January 2025): unless the environmental permit says otherwise, stores of group 1 dangerous liquids in fixed tanks may not be set up in cellars, in above-ground rooms, directly under a building or under its vertical projection (a canopy is not a building); the ban does not apply to existing tanks within art. 5.17.4.3.19 § 1 (§ 3; a replacing tank must comply, § 6), subject to § 7, whose pre-2015 references are not archived; tanks newly classified in rubric 17.2 or 17.3 from 1 June 2015 are exempt under art. 5.17.4.3.20 § 1 only if they are part of a tank park, because those outside a tank park meet this article by 1 June 2020 unless the permit says otherwise (§ 4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f8d0bf10539dc2ec82eda533","versionStart":"2025-01-01","quote":"ART. 5.17.4.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f809e4d717a0251868026453","versionStart":"2025-01-01","quote":"§2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is het verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in vaste houders aan te leggen in kelders, in bovengrondse lokalen, rechtstreeks onder een gebouw of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw."},{"id":"e3","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1021c5afddf735c2b3b08030","quote":"Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.\nAls de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-baad0e64b29a1faf9b81c653","versionStart":"2026-12-06","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.\nDie houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nIn afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca8ab011699a36bf880a2977","versionStart":"2026-12-06","quote":"§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:\n1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;\n2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f7ede0f5794009c4d2c16de","versionStart":"2026-12-06","quote":"§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-547f0786e1f04932729c69b5","versionStart":"2026-12-06","quote":"§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f4f9d1c26069a75f657aa5c","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5afc6a8316345afa73777828","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d1b6525b1e1bc812229b220","versionStart":"2017-02-23","quote":"§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f969338ba0a6e5517597ce","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8."},{"id":"e16","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7fe55cd0474f3b2d6fe48c65","versionId":"1533300","versionStart":"2026-12-12","quote":"\"tankenpark\": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"}],"actor":{"text":"Operator of a classified store of group 1 dangerous liquids in above-ground fixed tanks.","evidenceIds":["e2","e4","e5"]},"action":{"text":"Does not set up a store of group 1 dangerous liquids in fixed tanks in a cellar, in an above-ground room, directly under a building or under the vertical projection of a building, unless the environmental permit says otherwise.","evidenceIds":["e2"]},"conditions":[{"text":"Group 1 dangerous liquids are flammable liquids of hazard category 1, 2 and 3 under the CLP Regulation with a flash point below 55 °C (art. 1.1.2, version from 12 December 2026). Which product is group 1 follows its CLP classification and flash point.","evidenceIds":["e3"]},{"text":"Section 5.17.4 applies to the installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1), within subsection 5.17.4.3 on storage of dangerous liquids in above-ground tanks; short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer in ports, on quays or in railway yards, is not subject to the decree, unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage of such products (art. 5.17.4.1.2 § 2).","evidenceIds":["e4","e5","e6"]}],"exceptions":[{"text":"The prohibition applies unless the environmental permit for the operation of the classified installation or activity states otherwise; a canopy (luifel) is not considered a building.","evidenceIds":["e2"]},{"text":"Existing tanks: tanks for group 1 and 2 liquids permitted on 1 January 1993 or with a renewal application pending then, tanks already in use on 1 September 1991 that were not classified under title I of the ARAB, and tanks notified before 1 July 1993 under title I of VLAREM are existing tanks, and they remain so on renewal of the environmental permit; by derogation from that first paragraph, tanks for gasoil or heating oil within rubric 17.3.2.1.1, 1°, a) of the classification list first filled before 1 August 1995 are also existing tanks (art. 5.17.4.3.19 § 1). The distance and prohibition rules of the section do not apply to existing tanks (§ 3); this ban is such a prohibition rule. When an existing tank is replaced, the new tank meets all provisions of the chapter except the separation distances (§ 6).","evidenceIds":["e7","e8","e10"]},{"text":"Existing tanks outside a tank park: art. 5.17.4.3.19 § 5 sets dates (1 August 1999 to 1 January 2006) by which existing tanks meet the chapter, except the provisions on the construction and placing of the tanks and pipes (provided § 4 is met) and on the construction and liquid-tightness of the bund of tank parks; by derogation from § 5, existing tanks that are not part of a tank park (one or more above-ground tanks within one bund with a total capacity of more than 250 m3, art. 1.1.2) had to meet arts. 5.17.3.6, 5.17.3.7 and 5.17.3.8 'as applicable before 1 June 2015' by 1 January 2003 (§ 7). The text of those pre-2015 articles is not archived, so whether they contained a location ban like this one, and how § 7 bears on an existing group 1 tank outside a tank park, stays unknown.","evidenceIds":["e9","e11","e16"]},{"text":"Newly classified tanks: for above-ground tanks holding dangerous substances that were not classified before 1 June 2015 and are classified in rubric 17.2 or 17.3 from that date, the distance and prohibition rules do not apply (art. 5.17.4.3.20 § 1). But by derogation from § 1, such tanks that are not part of a tank park (one or more above-ground tanks within one bund with a total capacity of more than 250 m3, art. 1.1.2) meet art. 5.17.4.3.1, this article, by 1 June 2020 at the latest, unless the environmental permit says otherwise (§ 4). The § 1 exemption from this ban therefore remains only for such tanks within a tank park, or where the permit provides otherwise. A replacement of a § 1 tank meets all provisions of the chapter except the distance and prohibition rules and the separation distances (§ 2); whether § 4 also reaches a replacement tank outside a tank park is not settled by the text. On renewal of the environmental permit, § 1 tanks are deemed existing tanks as referred to in art. 5.17.4.3.19 § 2 (§ 3), a paragraph that defines existing tanks for group 3 liquids; how that deeming applies to a group 1 tank is not settled by the text and stays unknown.","evidenceIds":["e12","e13","e14","e15","e16"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]},{"text":"Tanks newly classified from 1 June 2015 that are not part of a tank park: compliance with this article by 1 June 2020 at the latest, unless the permit says otherwise (art. 5.17.4.3.20 § 4).","evidenceIds":["e15"]},{"text":"Existing tanks outside a tank park: compliance with the pre-1 June 2015 arts. 5.17.3.6 to 5.17.3.8 by 1 January 2003 (art. 5.17.4.3.19 § 7); their content is not archived.","evidenceIds":["e11"]}],"quantities":[{"text":"Tank park: one or more above-ground tanks within one bund with a total capacity of more than 250 m3.","evidenceIds":["e16"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still shows the quoted versions with no later or future version; art. 5.17.4.3.19 is quoted in its version from 6 December 2026, art. 5.17.4.3.20 in its version from 23 February 2017 and art. 1.1.2 in its versions from 12 December 2026 (archived separately). The amending decrees in the Belgian Official Gazette were not read.","Section 5.17.4 applies to rubric 17 installations in so far as they concern dangerous solids or liquids (art. 5.17.4.1.1); short-term storage linked to transport, including loading and unloading, is excluded unless it takes place in stores in ports, along quays or in railway yards intended for regular short-term storage (art. 5.17.4.1.2 § 2). Subsection 5.17.4.3 covers storage of dangerous liquids in above-ground tanks. The rubric 17 class thresholds of VLAREM I were not read; whether a given store is classified, and in which class, was not verified.","The basement ban for group 1 liquids in portable containers (§ 2, second paragraph) is stated in lk-0d2c6c13-8562-4a5b-82b6-af9c107906ac.","Whether gasoil or heating oil in a given tank is a group 1 liquid follows its CLP classification and flash point and was not checked; rubric 17.3.2.1.1 of VLAREM I was not read.","For Flie: a depot or workshop record could carry this rule as advice; Flie must not classify a product's group, decide whether a tank is 'existing' or 'newly classified', or block a worker.","LR5 improvement 2026-12-15 (Opus, session run-lr5-opus-w6-92481-fix, after blind final reviews run-lr5-opus-w6-92481-fin-a and -b): the final reviews found the predecessor lk-639f2579-f4a1-4a6c-8e50-935d48f454ac compound (two prohibitions of art. 5.17.4.3.1 § 2 with different objects and exception regimes) and its newly-classified-tank exemption wrong for tanks outside a tank park (art. 5.17.4.3.20 § 4). This successor states one prohibition with the section scope, its exclusions and the transitional rules; the predecessor keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-639f2579-f4a1-4a6c-8e50-935d48f454ac","evidenceIds":["e1","e2"],"note":"Successor of the compound predecessor for the fixed-tank location ban, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e1","e17","e3","e16"],"note":"Latest start among the parts the record relies on: the definition quoted from art. 1.1.2 stands in its version from 12 December 2026, and the rule on existing tanks, art. 5.17.4.3.19, in its version from 6 December 2026. VLAREM II art. 5.17.4.3.1 itself has stood in this wording since 1 January 2025, so for the main rule the date is later than strictly necessary. Version starts are those shown in the archived Codex Vlaanderen texts of VLAREM II. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5

- inputSha256: `51178176eea615e4fa4d0d378e2ed0ac083fac6cb9c2cee4b6aff610e30007da`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f7e81a1f32572d4a67eeb4ca (context), flemish-vlarem-ii-1995/p-c1e867213a6a4b2897152894 (cited), flemish-vlarem-ii-1995/p-f4479e4d1bd332b9c636c2ea (context), flemish-vlarem-ii-1995/p-0d14201849589d34d5902ecc (context), flemish-vlarem-ii-1995/p-6d955f18dd8a3486c41e54da (cited), flemish-vlarem-ii-1995/p-9d5b8db765e4625fdbbf4195 (cited), flemish-vlarem-ii-1995/p-c0ebbb91eeef8868e78c4a0b (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-7b7d59c9bc4c308dcc9379fb (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-1ae450f7aacb3d9786fd9473 (cited), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-5fed1e84ae23034b34f2798d (cited), flemish-vlarem-ii-1995/p-13425bd33f9607c34f93a1eb (context), flemish-vlarem-ii-1995/p-6b2a4070f280e8cbac16ed84 (cited), flemish-vlarem-ii-1995/p-3f2c53b2bd5e63a355cdf2ec (context), flemish-vlarem-ii-explosives-amendment-decree-2026-09-11/p-2c70b77fd2076f40bbceebdf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5","kind":"prohibition","title":"VLAREM II art. 5.38.0.3 § 3 (version from 1 October 2019), classified explosives installations (rubric 38, chapter 5.38): pipes carrying flammable gases of hazard category 1 or flammable liquids of hazard categories 1, 2 or 3 under the CLP Regulation are prohibited in rooms where explosives are stored and in their walls, ceiling and floor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c1e867213a6a4b2897152894","versionStart":"2019-10-01","quote":"§ 3. Leidingen met ontvlambare gassen van gevarencategorie 1 of ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3 volgens de CLP-verordening zijn in lokalen waarin springstoffen worden opgeslagen, alsmede in de muren, de zoldering en de vloer ervan verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d955f18dd8a3486c41e54da","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d5b8db765e4625fdbbf4195","quote":"§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen."},{"id":"e4","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-1ae450f7aacb3d9786fd9473","versionStart":"2026-11-03","quote":"38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 |"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b2a4070f280e8cbac16ed84","versionStart":"2019-10-01","quote":"ART. 5.38.0.3. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-explosives-amendment-decree-2026-09-11","passageId":"p-5fed1e84ae23034b34f2798d","versionStart":"2026-11-03","quote":"Dit besluit treedt in werking op 3 november 2026."}],"actor":{"text":"The operator of an installation classified under rubric 38 (the paragraph is impersonal; the operator who lays out the rooms is the addressee by context).","evidenceIds":["e1","e2"]},"action":{"text":"Have no pipes carrying flammable gases of hazard category 1 or flammable liquids of hazard category 1, 2 or 3 (CLP Regulation) in rooms where explosives are stored, nor in their walls, ceiling or floor.","evidenceIds":["e1"]},"conditions":[{"text":"Rooms where explosives are stored, including their walls, ceiling and floor.","evidenceIds":["e1"]},{"text":"Scope: chapter 5.38 applies to installations in rubric 38 of the classification list (art. 5.38.0.1 § 1) and leaves the regulations implementing the law of 28 May 1956 on explosive and deflagrable substances and mixtures intact (art. 5.38.0.1 § 2).","evidenceIds":["e2","e3"]},{"text":"Rubric 38.1, as replaced from 3 November 2026 by art. 1 of the Flemish government decree of 11 September 2026: installations for preparing, handling or processing explosives, including recovery or destruction of explosive substances, class 1, except workshops of gunsmiths and other retailers for loading hunting cartridges and rooms for making and reloading ammunition for own use or traditional or historical shooting.","evidenceIds":["e4"]}],"limitations":["Force: read in the Codex copy of VLAREM II (flemish-vlarem-ii-1995), whose table of contents lists art. 5.38.0.3 from 1 October 2019 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) holds the same wording. Art. 5.38.0.1 carries no version date in the archive. The archived decree of 11 September 2026 on explosives (in force 3 November 2026) replaces only rubric 38.1 of annex 1 and does not amend chapter 5.38; the VLAREM II amending decrees of 12 September 2025 and 1 October 2026 do not touch art. 5.38.0.3. The authentic Gazette text was not compared.","Not archived: the other rows of rubric 38 (in particular any rubric for storing explosives) and the federal rules under the law of 28 May 1956; whether a contractor's store of explosives is a rubric 38 installation, and what the federal rules add, is unknown. No exception, permit derogation or transitional rule for existing installations is written in art. 5.38.0.3, and none was found in chapter 5.38 as archived (arts. 5.38.0.1 to 5.38.0.3 read).","Pipes with flammable gases of category 2 or other substances are not named in § 3 and are not covered by this ban.","For Flie: relevant only to office planning of installation work in such a room; no worker-screen rule.","LR5 improvement 2026-12-15: split from the compound record lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00 after two blind Opus initial reviews (run-lr5-opus-w6-cab8-a and -b) found its four prohibitions of art. 5.38.0.3 §§ 1 to 4 have different room scopes and addressees; this record states only the ban on pipes with flammable gases or liquids (§ 3). The chapter scope of art. 5.38.0.1 and the rubric 38.1 wording from 3 November 2026 were added from the binding text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-143e0c48-1a25-49c4-92e3-b5d1f48dad00","evidenceIds":["e1"],"note":"Pipe part of the compound record. e1 repeats the original's e3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e1","e4","e6"],"note":"Latest start among the parts: classification rubric 38.1, quoted for the scope, was replaced from 3 November 2026 (Flemish government decree of 11 September 2026, art. 2). VLAREM II art. 5.38.0.3 itself has stood in this wording since 1 October 2019, so for the main rule the date is later than strictly necessary. The Codex shows no start date for the scope article 5.38.0.1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-753e7c0528b92092bdd12c7a (cited by lk-771179e8-347f-4706-88ff-8105fa664222)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### flemish-vlarem-ii-1995 p-85cdfed268a1e836b8e40f53 (cited by lk-771179e8-347f-4706-88ff-8105fa664222)

```text
§ 3. Bij de sloop en verwijdering van asbesthoudend materiaal als vermeld in § 2, 1°, 2° en 3°, moet vezelverspreiding en blootstelling van personen aan asbestvezels verhinderd worden door de volgende maatregelen te nemen :
1° bevochtigen of fixeren van het materiaal;
2° de elementen één voor één verwijderen, bij voorkeur manueel, gebruik makend van handwerktuigen of in laatste instantie traagdraaiend gereedschap;
3° de materialen niet gooien;
4° de materialen niet breken;
5° de materialen opslaan in gesloten verpakking.
Bij de werkzaamheden mogen geen minderjarigen aanwezig zijn.
Voor persoonlijke bescherming tegen blootstelling wordt gebruik gemaakt van een stofmasker type P3 of gelijkwaardig stofmasker.
```

### flemish-vlarem-ii-1995 p-f84dab34b15f00cb59817e5f (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-b41805ad-658b-48e7-9833-2a7f554db564)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-8ea3a6976d956aa61866630c (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-b41805ad-658b-48e7-9833-2a7f554db564)

```text
§ 1. Overeenkomstig de EG-richtlijn 87/217/EEG van 19 maart 1987 dienen bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorkomen. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technologieën, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, zodanig worden behandeld, verpakt zijn of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieuverontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en installaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen geen asbest in het milieu terechtkomt. Tevens zijn hierop van toepassing de emissiegrenswaarden zoals vermeld in bijlage 4.4.2, 15°.
```

### flemish-vlarem-ii-1995 p-129def66c2b5366e60362e59 (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-b41805ad-658b-48e7-9833-2a7f554db564)

```text
§ 4. Als het collectief te optimaliseren buitengebied geheel of gedeeltelijk overgaat in het collectief geoptimaliseerde buitengebied, moeten de bestaande individuele behandelingsinstallaties voor afvalwater in het veranderde gedeelte afgekoppeld worden.
```

### flemish-vlarem-ii-1995 p-0e7982394fbcb8339ab42f41 (cited by lk-771179e8-347f-4706-88ff-8105fa664222, lk-b41805ad-658b-48e7-9833-2a7f554db564)

```text
ART. 6.4.0.1. (vanaf 2016-09-05)
```

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-b41805ad-658b-48e7-9833-2a7f554db564, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-771179e8-347f-4706-88ff-8105fa664222, lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-b41805ad-658b-48e7-9833-2a7f554db564, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-b41805ad-658b-48e7-9833-2a7f554db564, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995 p-b749efec27c5d65606202d98 (context by lk-771179e8-347f-4706-88ff-8105fa664222)

```text
6.2.2.3.1. (05/09/2016 - ...)
Subafdeling 6.2.2.4. De lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied
6.2.2.4.1.
6.2.2.4.1. (23/02/2017 - ...)
Subafdeling 6.2.2.5. Werking en onderhoud van individuele voorbehandelingsinstallaties
6.2.2.5.1.
6.2.2.5.1. (04/10/2014 - ...)
[Afdeling 6.2.3. Lozing van bedrijfsafvalwater afkomstig van zwembaden (ing. BVR 7 juni 2013, art. 198, I: 20 september 2013)]
6.2.3.1.
6.2.3.1. (20/09/2013 - ...)
HOOFDSTUK 6.3. BEHEERSING VAN HINDER DOOR LICHT
6.3.0.1.
6.3.0.1. (... - ...)
6.3.0.2.
6.3.0.2. (... - ...)
6.3.0.3.
6.3.0.3. (... - ...)
6.3.0.4.
6.3.0.4. (... - ...)
6.3.0.5.
```

### flemish-vlarem-ii-1995 p-64355c1237098c156a1d4786 (cited by lk-771179e8-347f-4706-88ff-8105fa664222)

```text
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
```

### flemish-vlarem-ii-1995 p-193d6f52d441ab3732c3f8d4 (context by lk-771179e8-347f-4706-88ff-8105fa664222)

```text
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
```

### flemish-vlarem-ii-1995 p-4afabf6a720482c9c46581ce (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-b41805ad-658b-48e7-9833-2a7f554db564, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART. 5.62.3.2. (vanaf 2017-02-23)
Uitheemse soorten worden na hun introductie in open aquacultuurvoorzieningen opgevolgd gedurende een periode van minstens twee jaar of de duur van een volledige generatiecyclus als die langer dan twee jaar is, om te beoordelen of de gevolgen juist zijn voorspeld en of er zich aanvullende of afwijkende gevolgen hebben voorgedaan. In het bijzonder wordt de graad van verspreiding of verspreidingsbeperking bestudeerd.
De exploitant bezorgt de resultaten van het opvolgingsprogramma na afloop van de toezichtperiode aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de toezichthouder.
```

### flemish-vlarem-ii-1995 p-9976044fa3d49ebaa757daec (cited by lk-771179e8-347f-4706-88ff-8105fa664222, lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-b41805ad-658b-48e7-9833-2a7f554db564, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART. 6.1.0.1. (vanaf 2017-02-23)
Deze voorwaarden zijn behoudens andersluidende bepaling van algemene toepassing.
```

### flemish-vlarem-ii-1995 p-5593a0901aff28677fd7f8c0 (context by lk-771179e8-347f-4706-88ff-8105fa664222, lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-b41805ad-658b-48e7-9833-2a7f554db564, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART. 6.2.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-d11404f59a251fa2544769c6 (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646)

```text
§2. Alle metalen gedeelten van de houders, bestemd voor de opslag van gevaarlijke vloeistoffen van groep 1, het vlottend dak van de houders inbegrepen, worden op equipotentiaal gebracht.
```

### flemish-vlarem-ii-1995 p-c9ed5dd257ba3d9fa7a8bb6b (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646)

```text
ART. 5.17.4.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b3e127f17c10b0f05f73f2cc (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646)

```text
§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-1995 p-71b781cd54512c4e2d078f40 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847)

```text
§5. Het doorvoeren van leidingen doorheen de inkuiping is alleen toegelaten als de dichtheid van de inkuiping verzekerd blijft.
```

### flemish-vlarem-ii-1995 p-3de926d61478449a41b51358 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847)

```text
§6. Als de inkuiping breder is dan 30 m worden de reddingsladders of -trappen zo geplaatst dat een persoon die vlucht geen grotere afstand moet afleggen dan de halve breedte van de inkuiping plus 15 m om een reddingsladder of -trap te bereiken.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-86f05fd85bb4b4746c75ab22 (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984)

```text
ART. 5.17.4.3.7. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b30bef1f81f2714c4bf3fd8f (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
5.17.4.2.3.
5.17.4.2.3. (01/06/2015 - ...)
5.17.4.2.4.
5.17.4.2.4. (01/01/2025 - ...)
5.17.4.2.5.
5.17.4.2.5. (01/01/2025 - ...)
5.17.4.2.6.
5.17.4.2.6. (01/01/2025 - ...)
5.17.4.2.7.
5.17.4.2.7. (01/01/2025 - ...)
5.17.4.2.8.
5.17.4.2.8. (01/01/2025 - ...)
5.17.4.2.9.
5.17.4.2.9. (01/01/2025 - ...)
5.17.4.2.10.
5.17.4.2.10. (01/01/2025 - ...)
5.17.4.2.11.
5.17.4.2.11. (01/01/2025 - ...)
5.17.4.2.12.
5.17.4.2.12. (01/01/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1021c5afddf735c2b3b08030 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
5.17.4.2.13.
5.17.4.2.13. (01/01/2025 - ...)
[Subafdeling 5.17.4.3. Opslag van gevaarlijke vloeistoffen in bovengrondse houders (verv. BVR 16 mei 2014, art. 271, I: 1 juni 2015)]
5.17.4.3.1.
5.17.4.3.1. (01/01/2025 - ...)
5.17.4.3.2.
5.17.4.3.2. (01/06/2015 - ...)
5.17.4.3.3.
5.17.4.3.3. (01/01/2025 - ...)
5.17.4.3.4.
5.17.4.3.4. (01/01/2025 - ...)
5.17.4.3.5.
5.17.4.3.5. (01/01/2025 - ...)
5.17.4.3.6.
5.17.4.3.6. (01/06/2015 - ...)
5.17.4.3.7.
5.17.4.3.7. (01/06/2015 - ...)
5.17.4.3.8.
5.17.4.3.8. (23/02/2017 - ...)
5.17.4.3.9.
```

### flemish-vlarem-ii-1995 p-68dbc574365c1f8526a3cffe (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
5.17.4.3.9. (01/06/2015 - ...)
5.17.4.3.10.
5.17.4.3.10. (01/06/2015 - ...)
5.17.4.3.11.
5.17.4.3.11. (01/06/2015 - ...)
5.17.4.3.12.
5.17.4.3.12. (01/10/2019 - ...)
5.17.4.3.13.
5.17.4.3.13. (01/06/2015 - ...)
5.17.4.3.14.
5.17.4.3.14. (01/10/2019 - ...)
5.17.4.3.15.
5.17.4.3.15. (01/06/2015 - ...)
5.17.4.3.16.
5.17.4.3.16. (01/01/2025 - ...)
5.17.4.3.17.
5.17.4.3.17. (01/01/2025 - ...)
5.17.4.3.18.
5.17.4.3.18. (01/01/2025 - ...)
5.17.4.3.19.
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-ca8ab011699a36bf880a2977 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§5. Met behoud van de toepassing van de bijzondere milieuvoorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan is aan paragraaf 4;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2004 | 1 januari 2006
```

### flemish-vlarem-ii-1995 p-7f7ede0f5794009c4d2c16de (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§6. Bij vervanging van de houders, vermeld in paragraaf 1 en 2, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-547f0786e1f04932729c69b5 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§7. In afwijking van paragraaf 5 voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.17.3.6, 5.17.3.7 en 5.17.3.8, zoals van toepassing vóór 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-149f67a94539ff1cf9090106 (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.3.20. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-9f4f9d1c26069a75f657aa5c (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§1. Voor bovengrondse houders waarin gevaarlijke stoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 17.2 of 17.3 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16. §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.17.4.3.16 en 5.17.4.3.17.
```

### flemish-vlarem-ii-1995 p-5afc6a8316345afa73777828 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-5d1b6525b1e1bc812229b220 (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn zoals vermeld in artikel 5.17.4.3.19, §2.
```

### flemish-vlarem-ii-1995 p-93f969338ba0a6e5517597ce (cited by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§4. In afwijking van paragraaf 1 voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.17.4.3.1, 5.17.4.3.6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-36ab3397f2e3e03026f3bc4d (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§5. In tankenparken met houders zoals vermeld in paragraaf 1 die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.17.4.3.12 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-96396793-bddd-4bcd-b56c-51f2d2905984, lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-vlarem-ii-1995 p-1a9578bb24cdca5cb7a4eb6e (context by lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.3.3. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-86de77c570fa47688dc2326d (cited by lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127)

```text
ART. 5.17.4.3.4. (vanaf 2025-01-01)
Vóór het plaatsen van de vaste houder wordt gecontroleerd of de houder en de funderingen beantwoorden aan dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° de brandbestrijdingsmiddelen;
5° in voorkomend geval, het lekdetectiesysteem;
6° in voorkomend geval, de inkuiping;
7° in voorkomend geval, de vloeistofdichte piste;
8° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
9° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen, van een erkende stookolietechnicus.
```

### flemish-vlarem-ii-1995 p-58ad85b3ac3610b519ef8cfa (context by lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127)

```text
ART. 5.17.4.3.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-9cedb7f5-3bb1-4b1a-8a37-2786d3613127)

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

### flemish-vlarem-ii-1995 p-73511c0151f7843b3dcfd0b1 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
ART. 5.29.0.10. (vanaf 2012-03-31)
Gebruik van hexachloorethaan
Het gebruik van hexachloorethaan (HCE) is verboden bij de productie of de behandeling van non-ferrometalen.
```

### flemish-vlarem-ii-1995 p-5ab25b265ec9f7e7ffe9d0f5 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
ART. 5.30.0.8. (vanaf 2012-03-31)
Overeenkomstig het koninklijk besluit van 23 oktober 2001 tot beperking van het op de markt brengen en van het gebruik van bepaalde gevaarlijke stoffen en preparaten (asbest) is het gebruik en de productie van asbesthoudende materialen verboden.
```

### flemish-vlarem-ii-1995 p-8477da2d232599334686bc95 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
ART. 5.30.1.4. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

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

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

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

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a004)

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

### flemish-vlarem-ii-1995 p-8aebb31d879d55fb1eab2bea (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.13.2.1. (vanaf 2022-12-12)
Deze afdeling is van toepassing op de inrichtingen, vermeld in artikel 6.13.1.1, 1°, 2°, 3° en 4°.
```

### flemish-vlarem-ii-1995 p-3dfc7ebd22b1cfd32256f987 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.13.2.2. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-e6e80961ced80856567e1114 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
§ 1. Met behoud van de toepassing van het koninklijk besluit van 9 juli 1986 tot reglementering van de stoffen en preparaten die polychloorbifenylen en polychloorterfenylen bevatten, beantwoorden de transformatoren aan al de volgende voorwaarden:
1° transformatoren die pcb's of pct's bevatten, zoals askareltransformatoren, zijn verboden;
2° de transformatoren zijn beschermd tegen het binnendringen van regenwater of grondwater;
3° de bouwelementen van het lokaal waarin de transformator is geplaatst, voldoen aan al de volgende eisen:
a) de wanden hebben een brandwerendheid van EI 60, behalve de scheidingswanden die aan de buitenlucht grenzen, de vloeren en de plafonds of daken;
b) de binnendeuren en vensters hebben een brandwerendheid van EI1 30 en zijn voorzien van een automatisch sluitingsmechanisme, waarbij ze niet geblokkeerd mogen worden in open stand;
4° de nodige maatregelen zijn getroffen om bodem- en grondwaterverontreiniging te voorkomen. Daarvoor wordt onder de transformator in een vloeistofdichte inkuiping voorzien die bij een lekkage de diëlektrische vloeistof opvangt. Bij een bestaande transformator wordt die inkuiping aangebracht bij een eerste vernieuwing, wijziging, vervanging of verplaatsing van de transformator.
De voorwaarde, vermeld in het eerste lid, 3°, is niet van toepassing op transformatoren die in de openlucht of in gesloten metalen kasten opgesteld zijn.
```

### flemish-vlarem-ii-1995 p-e0ec376cb411efd47c1f27e0 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
§ 2. De voorwaarde, vermeld in paragraaf 1, eerste lid, 1°, is niet van toepassing op pcb- of pct-bevattende transformatoren die conform artikel 5.2.8.5, § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) verder mogen worden gebruikt. Met behoud van de toepassing van de voorwaarden, vermeld in paragraaf 1, worden voor de voormelde transformatoren die pcb's of pct's bevatten, de volgende voorwaarden nageleefd:
1° de transformatoren worden uitsluitend opgesteld in de openlucht of in een brandvrij lokaal dat daarvoor bestemd is. In dat lokaal worden geen transformatoren opgesteld die geen pcb's of pct's bevatten, tenzij in een brandweerstandbiedende scheiding tussen de verschillende transformatoren met een brandwerendheid EI1 30 is voorzien. Op de buitenwand van de toegangsdeur(en) tot het voormelde lokaal en in dat lokaal zelf wordt met letters van ten minste acht centimeter hoogte duidelijk leesbaar de volgende tekst aangebracht: "Opgelet: pcb-houdende transfo". De voormelde tekst mag worden vervangen door de reglementaire pictogrammen, die ter zake gelden. Het voormelde lokaal wordt verlucht via een verluchtingsrooster met een brandwerendheid van EI60. In de gesloten elektriciteitslokalen mogen alternatieve maatregelen worden getroffen op voorwaarde dat die gelijkwaardige veiligheidswaarborgen bieden;
2° de transformatoren worden regelmatig op lekken gecontroleerd. Eventuele lekken worden onmiddellijk gedicht. De toezichthouder wordt op de hoogte gebracht van elk vastgesteld lek en van de getroffen maatregelen;
3° alle materialen die met pcb's of pct's verontreinigd zijn, met inbegrip van poetsdoeken, werkkledij en dergelijke, worden afgevoerd naar een inrichting voor de verwijdering van gevaarlijke afvalstoffen;
4° het aflaten van olie met pcb's en pct's of het wegnemen van de buitenplaten, de zogenaamde ontkuiping, wordt uitsluitend uitgevoerd door een firma die daarvoor vergund is. Door mogelijke residuele pcb's of pct's mag het hervullen niet gebeuren met gewone (brandbare) olie, maar wel met bijvoorbeeld siliconenolie;
5° met behoud van de toepassing van het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gelden voor de bestaande transformatoren die pcb's bevatten, de volgende voorwaarden:
a) het bijvullen van transformatoren met pcb's is verboden;
b) het onderhoud van transformatoren die pcb's bevatten, mag, totdat ze conform het voormelde besluit van 17 februari 2012 met betrekking tot pcb's gereinigd worden, buiten gebruik worden gesteld of verwijderd worden, uitsluitend worden voortgezet als het doel ervan is ervoor te zorgen dat de pcb's die de apparaten bevatten, voldoen aan de technische normen of specificaties inzake diëlektrische kwaliteit, op voorwaarde dat de transformatoren in goede staat zijn en geen lekken vertonen.
```

### flemish-vlarem-ii-1995 p-915dd7f3d986d40fde72edae (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.13.1.5. (vanaf 2022-12-12)
Installaties die (technologische) warmte produceren in lokalen waar producten, gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, worden opgeslagen, mogen niet in direct contact staan met de opgeslagen producten en ook geen hogere oppervlaktetemperatuur dan 100 ° C bezitten.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995 p-eaa2ce0c302c741a4ec390a1 (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.13.1.2. (vanaf 2022-12-12)
De elektrische installaties en toestellen in de inrichting beantwoorden aan de bepalingen van de codex over het welzijn op het werk en van het Algemeen Reglement op de Elektrische Installaties (AREI).
```

### flemish-vlarem-ii-1995 p-84a03672c99efb4141d08120 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
ART 6.13.2.3. (vanaf 2022-12-12)
De vast opgestelde batterijen die geen droge batterijen zijn, zijn ondergebracht in een lokaal dat uitsluitend daarvoor bestemd is, of in een ruimte of kast die uitsluitend daarvoor bestemd is. Het daarvoor bestemde lokaal is gebouwd met bouwmaterialen brandklasse A1 voor de verticale wanden en het plafond en met bouwmaterialen brandklasse A1FL voor de vloer, met een brandwerendheid EI1 30. De deuren tussen het lokaal en de rest van de gebouwen hebben dezelfde brandwerendheid en zijn voorzien van een automatische sluiting.
De vloer van het lokaal, vermeld in het eerste lid, bestaat uit ondoordringbare materialen die inert zijn voor elektrolyten. Hij wordt zo aangelegd dat elke verontreiniging van het grondwater, het oppervlaktewater en de bodem wordt voorkomen.
```

### flemish-vlarema-2012 p-3c9c0ada545d8e0344a64f72 (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
§ 1. Apparaten en de daarin aanwezige pcb's die overeenkomstig artikel 5.2.8.1, eerste lid, moeten worden geïnventariseerd, worden onmiddellijk buiten gebruik gesteld en vervolgens gereinigd of verwijderd.
De termijn tussen het buiten gebruik stellen van een apparaat en de reiniging van pcb-houdende apparaten of verwijdering ervan mag niet meer dan zes maanden bedragen, behalve als de houder kan aantonen dat de inrichtingen voor reiniging of verwijdering tijdelijk in de onmogelijkheid verkeren om apparaten te accepteren.
```

### flemish-vlarema-2012 p-3ceb006e840b8c29a7e7fe96 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
§ 2. In afwijking van paragraaf 1 mogen de transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten pcb's bevatten, ofwel worden gereinigd overeenkomstig artikel 5.2.8.7, § 2, ofwel uiterlijk op 31 december 2025 worden verwijderd.
```

### flemish-vlarema-2012 p-7c0339db5043f14de81a1a4f (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
§ 3. Voor apparaten die vrijkomen tijdens het slopen van gebouwen, moet de uitvoerder van de sloopwerken ervoor zorgen dat de apparaten afzonderlijk worden ingezameld en dat ze worden afgevoerd naar een inrichting die overeenkomstig de toepasselijke milieuwetgeving die apparaten mag verwerken.
```

### flemish-vlarema-2012 p-95f3e2616b1a54dab182fd4f (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
Bij toestellen met minerale olie waarvan redelijkerwijs mag worden aangenomen dat er tijdens de productie of het gebruik van de toestellen een verontreiniging van de minerale olie met pcb's is opgetreden, moet in de volgende situaties het pcb-gehalte in de minerale olie worden gemeten :
1° bij het openen van de toestellen voor onderhouds- of herstellingswerkzaamheden;
2° bij het veranderen van exploitatieadres van de toestellen;
3° bij het veranderen van houder;
4° bij het buiten gebruik stellen van de toestellen.
Als de meting, vermeld in lid 1, aantoont dat de minerale olie van een toestel meer dan 0,005 gewichtsprocenten pcb's bevat, moet het toestel worden beschouwd als een pcb-houdend apparaat.
```

### flemish-vlarema-2012 p-e1df8943e73b0b02e10bede9 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
Transformatoren waarvan de vloeistoffen meer dan 0,05 gewichtsprocenten pcb's bevatten, mogen onder de volgende voorwaarden worden gereinigd :
1° het doel van de reiniging van pcb-houdende apparaten bestaat erin het gehalte aan pcb's te verlagen tot minder dan 0,05 gewichtsprocenten en, zo mogelijk, tot maximaal 0,005 gewichtsprocenten;
2° de vervangende vloeistof, die geen pcb's bevat, houdt duidelijk minder risico's in;
3° de vervanging van de vloeistof brengt de latere verwijdering van de pcb's niet in gevaar.
Transformatoren waarvan de vloeistoffen tussen 0,05 en 0,005 gewichtsprocenten 'pcb's bevatten, mogen worden gereinigd onder de voorwaarden, vermeld in lid 1, 2° en 3°, met als einddoel het gehalte aan pcb's te verlagen tot maximaal 0,005 gewichtsprocenten.
```

### flemish-vlarema-2012 p-f07e82666a72812b2b1b324e (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
§ 1. Pcb's moeten voor eindverwerking worden aangeboden bij een daartoe vergunde inrichting. Ze moeten verwijderd worden volgens handeling D8, D9, D10, D12 of D15, vermeld in artikel 4.2.1.
De toegelaten handeling D12 is in dit kader beperkt tot de veilige, diepe, ondergrondse opslag in rotsformaties en is alleen toegelaten voor apparaten die pcb's bevatten en niet kunnen worden gereinigd.
```

### flemish-vlarema-2012 p-9542163719486bb27636377c (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653)

```text
§ 2. Elke wijziging van de informatie, verstrekt overeenkomstig paragraaf 1, 1° en 2°, moet binnen drie maanden schriftelijk aan de OVAM worden meegedeeld.
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-ba4f2d9f1faee7af035b849a (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
11.1. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
11.1. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | | | A
11.1. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | A
11.1. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | A
11.1. | Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
11.2. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
11.2. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
11.2. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | N | | A
11.2. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | N | | A
11.2. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | N | | A
11.2. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
11.3. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
11.3. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
11.3. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | N
11.3. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | T | N
11.3. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | N
11.3. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | N
12. | Elektriciteit
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-a4b8537bc20f041fa3930453 (cited by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
12.1. | Elektriciteitsproductie niet in rubriek 20.1.5 en 20.1.6 bedoelde inrichtingen voor elektriciteitsproductie uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus: uitzonderingen: - elektriciteitsproductie op basis van zonne-energie is niet ingedeeld - verplaatsbare elektriciteitsproductiegroepen tijdelijk ingezet voor de elektrische voeding van werktuigen, toestellen en installaties gebruikt bij de uitvoering van de eigenlijke bouw-, sloop- of wegeniswerken en verplaatsbare elektrische noodgroepen zijn niet ingedeeld in rubriek 12.1. - noodstroomgroepen met een elektrisch schijnbaar vermogen van minder dan 400 kVA die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn, zijn niet ingedeeld in deze rubriek. De exploitant van die installaties registreert de uren waarin ze in bedrijf zijn opmerking: Voor noodstroomgroepen met minder dan 500 bedrijfsuren per kalenderjaar, moet het elektrisch (schijnbaar) vermogen maar voor 50 % in rekening worden gebracht voor het bepalen van het totaal elektrisch (schijnbaar) vermogen.
12.1.1. | Inrichtingen die wisselspanning opwekken, met een geïnstalleerd totaal elektrisch schijnbaar vermogen van:
| 1° | | | | a) 150 kVA tot en met 800 kVA als de inrichting volledig gelegen is in een industriegebied | | | 3 | | | | O
| | | | | b) 150 kVA tot en met 200 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | 3 | | | | O
| 2° | | | | a) meer dan 800 kVA tot en met 10.000 kVA als de inrichting volledig gelegen is in een industriegebied | | | 2 | T | | | A
| 2° | | | | b) Meer dan 200 kVA tot en met 10.000 kVA als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | 2 | T | | | A
| 3° | | | | meer dan 10.000 kVA | | | 1 | M,T | A | M2 | B
12.1.2. | inrichtingen die gelijkspanning opwekken, met een geïnstalleerd totaal elektrisch vermogen van:
| 1° | a) 150 kW tot en met 800 kW als de inrichting volledig gelegen is in een industriegebied | | | | | | 3 | | | | O
| 1° | b) 150 kW tot en met 200 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | | | | 3 | | | | O
| 2° | a) meer dan 800 kW tot en met 10.000 kW als de inrichting volledig gelegen is in een industriegebied | | | | | | 2 | T | | | A
| 2° | b) Meer dan 200 kW tot en met 10.000 kW als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | | | | | | 2 | T | | | A
| 3° | meer dan 10.000 kW | | | | | | 1 | M,T | A | M2 | B
12.2. | Transformatoren (gebruik van) met een individueel nominaal vermogen van: Uitzonderingen: Verplaatsbare transformatoren opgesteld op een bouwplaats voor de uitvoering van eigenlijke bouw, sloop- of wegenwerken zijn niet ingedeeld in rubriek 12.2.
12.2. | 1° | | | ...
12.2. | 2° | | | meer dan 1000 kVA | | | | 2 | T
12.3 | | | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
12.4. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
12.4. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-10-15-2026-11-03 p-c2ca6aae462061f1a3378721 (context by lk-9dc48910-e224-4416-8c06-1d58c9b54653, lk-ae6f76b9-e4b1-48b0-9637-e527ac82dab2, lk-c1795a55-fed3-4649-94fe-d4c52480a4e4, lk-c9545be5-16fd-41cb-8854-a6a734abfa32)

```text
12.4. | 2° | | | a) | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | A
12.4. | 2° | | | b) | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A
12.4. | 3° | | | a) | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | A
12.4. | 3° | | | b) | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | A
12.5. | | | | | | Shuntreactoren | | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
12.6 | 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 2
12.6 | 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | | B | M2 | O
12.6 | 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | | | | | | | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | | | | | | | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
13.2. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
13.2. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
13.2. | 2° | | | a) | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2
13.2. | 2° | | | b) | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | | | | | | | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
14. | 1° | | | a) | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | O
14. | 1° | | | b) | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3 | | | | O
```

### flemish-vlarem-ii-1995 p-8445d48035b3d15a8ac0eafb (cited by lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646)

```text
§2. Vaste houders worden op een steunblok of -vlak van voldoende afmetingen geplaatst om te beletten dat de belasting ongelijke inzakkingen veroorzaakt, waaruit een gevaar voor kanteling of voor breuk zou kunnen ontstaan. Voor de opstelling van houders met een individueel waterinhoudsvermogen vanaf 50.000 l wordt een stabiliteitsstudie gemaakt door de deskundige, vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-b09e80e1da2c71aeed0f89d0 (cited by lk-a052ff94-322a-4b11-8914-ff38ddd1d847, lk-bd3436e8-b658-45d8-9577-1b3631758646)

```text
§3. De inkuiping is bestand tegen de inwerking van de opgeslagen vloeistoffen en is vloeistofdicht. De inkuiping heeft een voldoende sterkte om te weerstaan aan de vloeistofmassa die bij breuk uit de grootste in de inkuiping geplaatste houder kan ontsnappen.
De vloer is zodanig aangelegd dat de verspreiding van de lekvloeistoffen minimaal blijft en dat de lekvloeistoffen gemakkelijk kunnen worden verwijderd.
```

### flemish-vlarem-ii-1995 p-f4cb1ce02c8b2f1d25f29ac3 (cited by lk-a052ff94-322a-4b11-8914-ff38ddd1d847)

```text
§4. In geval de inkuiping wordt gemaakt van aarden afdammingen bestaan deze afdammingen uit zeer kleiachtige, vaste en stevig verdichte aarde, waarvan de hellingen maximaal 4/4 en de dikte op de bovenkant minstens 50 cm bedragen. De vloer mag uit dezelfde materialen worden vervaardigd. De dammen worden met gras bezaaid. Aan de basis mogen evenwel zorgvuldig berekende steunmuren, van maximum één meter hoogte, opgetrokken worden.
```

### flemish-vlarem-ii-1995 p-bd29d5b30661185851990903 (context by lk-a245564b-46e0-4d9c-8d19-f45488971268)

```text
ART. 4.4.6.1.1. (vanaf 2016-09-05 tot 2026-12-11)
Met uitzondering van verticale bovengrondse vaste houders, is deze afdeling van toepassing op de proces- en de op- en overslaginstallaties van :
1° elke inrichting met een jaarlijkse fugitieve emissie van meer dan 10 ton VOS, berekend volgens de berekeningsmethode van hoofdstuk I van bijlage 4.4.6;
2° elke inrichting met een jaarlijkse fugitieve emissie van meer dan 2 ton VOS waaraan één of meer van de gevarenaanduidingen H340, H350, H350i, H360D of H360F zijn toegekend, berekend volgens de berekeningsmethode van hoofdstuk I van bijlage 4.4.6.
De bepalingen van deze afdeling zijn niet van toepassing op de activiteiten van de inrichtingen, vermeld in rubriek 59 van de indelingslijst, noch op koelinstallaties vermeld in rubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-e061048d245091fd77265e80 (cited by lk-a245564b-46e0-4d9c-8d19-f45488971268)

```text
ART 4.4.8.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om een certificaat te behalen als vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-d73e7686a3c03e67cd8bbc35 (context by lk-a245564b-46e0-4d9c-8d19-f45488971268)

```text
ART 4.4.8.2. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan de hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-a245564b-46e0-4d9c-8d19-f45488971268)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-a245564b-46e0-4d9c-8d19-f45488971268)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-a245564b-46e0-4d9c-8d19-f45488971268)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-5d416e57c6fb490d3907595e (context by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8)

```text
6.10.2.6. (23/01/2011 - ...)
6.10.2.7.
6.10.2.7. (23/01/2011 - ...)
6.10.2.8.
6.10.2.8. (15/10/2023 - ...)
6.10.2.9.
6.10.2.9. (31/07/2022 - ...)
[Afdeling 6.10.3. Bepalingen over bestaande vast opgestelde zendantennes (ing. BVR 16 december 2011, art.6)]
6.10.3.1.
6.10.3.1. (31/07/2022 - ...)
6.10.3.2.
6.10.3.2. (31/07/2022 - ...)
6.10.3.3.
6.10.3.3. (31/07/2022 - ...)
6.10.3.4.
6.10.3.4. (31/07/2022 - ...)
[HOOFDSTUK 6.11. VERBRANDING IN OPEN LUCHT (ing. BVR 16 mei 2014, art. 525, I: 4 oktober 2014)]
6.11.1.
6.11.1. (05/09/2016 - ...)
[HOOFDSTUK 6.12. BEHEERSING VAN STOFEMISSIES TIJDENS BOUW-, SLOOP- EN INFRASTRUCTUURWERKEN (ing. BVR 18 maart 2016, art. 168, I: 5 september 2016)]
```

### flemish-vlarem-ii-1995 p-12b7ee8841ef85945cd4f3bf (cited by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8)

```text
6.12.1.
6.12.1. (05/09/2016 - ...)
6.12.2.
6.12.2. (05/09/2016 - ...)
6.12.3.
6.12.3. (05/09/2016 - ...)
6.12.4.
6.12.4. (05/09/2016 - ...)
6.12.5.
6.12.5. (... - ...)
6.12.6.
6.12.6. (05/09/2016 - ...)
6.12.7.
6.12.7. (05/09/2016 - ...)
6.12.8.
6.12.8. (05/09/2016 - ...)
[HOOFDSTUK 6.13. NIET-INGEDEELDE ELEKTRISCHE APPARATEN EN NIET-INGEDEELDE INRICHTINGEN VOOR DE OPSLAG VAN ELEKTRICITEIT (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
[Afdeling 6.13.1. Gemeenschappelijke bepalingen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.1.1.
6.13.1.1. (12/12/2022 - ...)
```

### flemish-vlarem-ii-1995 p-36ab80914d25af064a88eda1 (context by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8)

```text
6.13.1.2.
6.13.1.2. (12/12/2022 - ...)
6.13.1.3.
6.13.1.3. (12/12/2022 - ...)
6.13.1.4.
6.13.1.4. (12/12/2022 - ...)
6.13.1.5.
6.13.1.5. (12/12/2022 - ...)
[Afdeling 6.13.2. Transformatoren, vast opgestelde batterijen en vaste inrichtingen voor het laden van batterijen (verv. BVR 24 juni 2022, art. 45, I: 12 december 2022)]
6.13.2.1.
6.13.2.1. (12/12/2022 - ...)
6.13.2.2.
6.13.2.2. (12/12/2022 - ...)
6.13.2.3.
6.13.2.3. (12/12/2022 - ...)
6.13.2.4.
6.13.2.4. (12/12/2022 - ...)
6.13.2.5.
6.13.2.5. (12/12/2022 - ...)
6.13.2.6.
```

### flemish-vlarem-ii-1995 p-1e1c7f43835c4003fa42e83b (cited by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8)

```text
ART 6.13.2.6. (vanaf 2022-12-12)
```

### flemish-vlarem-ii-1995 p-fd76128f3e8b032d22383fab (cited by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f)

```text
§ 1. Vaste inrichtingen voor het laden van batterijen zijn minstens 2,5 meter verwijderd van bouwmaterialen die niet voldoen aan de brandklasse A1 of van brandbare goederen, of zijn ondergebracht in een afzonderlijk lokaal, zoals vereist voor vast opgestelde batterijen conform artikel 6.13.2.3.
```

### flemish-vlarem-ii-1995 p-fe38a89c61bd96dcf5a9d92d (context by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f)

```text
§ 2. Tussen de bovengrondse opslag van gevaarlijke producten die worden gekenmerkt door het gevarenpictogram GHS02 conform de CLP-verordening, en brandbare vloeistoffen enerzijds, en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van vijf meter gerespecteerd.
Tussen een bovengrondse opslagplaats van een gas van groep 1 in verplaatsbare recipiënten met opslagcapaciteit van meer dan 5000 liter of in een vast ongekoeld gasreservoir met een opslagcapaciteit van meer dan 10.000 liter enerzijds en de plaats om het voertuig te stationeren tijdens het laden door een inrichting met een geïnstalleerd vermogen van meer dan 10 kW anderzijds, wordt een scheidingsafstand van 7,5 meter gerespecteerd.
BIJLAGE 5.3.2. 48° (vanaf 2022-11-26)
48. Verontreinigd hemelwater van inrichtingen voor de opslag van afvalstoffen (de inrichtingen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst), waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, overeenkomstig de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of bij ontstentenis overeenkomstig het goedgekeurde werkplan:
a) lozing in oppervlaktewater:
parameters, in mg/l tenzij anders vermeld | zijn direct van toepassing (*)
ondergrens pH pH-eenheid | 6,5
bovengrens pH pH-eenheid | 9,0
temperatuur in ° C | 30,0
zwevende stoffen | 60,0 met een gemiddelde van 40,0 (**)
bezinkbare stoffen ml/l | 0,50
perchloorethyleen extraheerbare apolaire stoffen | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0
olie en vet | n.v.w.b.
totaal stikstof | 15
totaal fosfor | 2
BZV mg O2/l | 25,0
CZV mg O2/l | 125,0
totaal koper | 0,15 met een gemiddelde van 0,075 (**)
totaal nikkel | 0,09 met een gemiddelde van 0,060 (**)
```

### flemish-vlarem-ii-1995 p-4e2c2e692efa65a0db5cc381 (context by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8)

```text
ART 6.13.2.4. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde batterijen en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden bestendig en doeltreffend verlucht conform NBN EN 62485-3.
```

### flemish-vlarem-ii-1995 p-3f0768264cf97e3ae5065c08 (cited by lk-ac6b03ad-0e0c-41a8-942b-36915c6f4c4f, lk-c3b4f36e-e210-43dd-a3fe-809ecb75e6d8)

```text
ART 6.13.2.5. (vanaf 2022-12-12)
De lokalen waarin de vast opgestelde transformatoren, de vast opgestelde batterijen die geen droge batterijen zijn, en de vaste inrichtingen voor het laden van batterijen zijn ondergebracht, worden alleen verwarmd door toestellen waarvan de plaatsing en het gebruik voldoende waarborgen bieden om elk brand- en ontploffingsgevaar te voorkomen.
In de lokalen, vermeld in het eerste lid, zijn draagbare en mobiele blustoestellen aanwezig naar rato van minimaal 1 bluseenheid per 150 m2, met minstens 2 bluseenheden per constructieniveau. Ten minste de helft van de mobiele blustoestellen heeft een capaciteit van 1 of 1,5 bluseenheid.
Het tweede lid is niet van toepassing op transformatoren in afgesloten elektriciteitscabines die voldoen aan de technische voorschriften voor de aansluiting van een elektriciteitscabine, vermeld in de voorschriften van C2/112 van Synergrid. Een staving met een keuring van een erkend controleorganisme, of met een keuring of document van de distributienetbeheerder waarin beschreven is dat aan de voorschriften van C2/112 voldaan wordt, wordt altijd ter beschikking van de toezichthouder gehouden.
In de lokalen, vermeld in het eerste lid, gelden de volgende verplichtingen:
1° met behoud van de toepassing van het Algemeen Reglement voor de Arbeidsbescherming en de codex over het welzijn op het werk mogen werkzaamheden met gereedschappen die vonken, gensters, een blanke vlam of een hittepunt met een temperatuur van boven de 400 ° C opwekken, alleen uitgevoerd worden met een vuurvergunning. Een vuurvergunning is een voorafgaandelijk geschreven machtiging die de werkgever of zijn aangestelde verleent, waarin alle afspraken en voorwaarden opgenomen zijn om een bepaald werk veilig uit te voeren;
2° het is verboden te roken. Dat rookverbod wordt in goed leesbare letters of met reglementaire pictogrammen op de buitenwand van de toegangsdeuren en in de lokalen aangeplakt;
3° de schoorstenen en lozingskanalen van de opgezogen dampen en nevels zijn opgetrokken uit materialen die ingedeeld zijn in brandklasse A1.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8, lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8, lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-564430d35758da4dc5ae8da9 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§1bis. Werkzaamheden worden binnen de gezoneerde gebieden uitgevoerd in overeenstemming met de veiligheidseisen en -voorwaarden in het explosieveiligheidsdocument en de zoneringsplannen. Zodra afgeweken wordt van voormelde veiligheidseisen en -voorwaarden, worden de werkzaamheden vooraf onderworpen aan een risicoanalyse en worden de maatregelen die daaruit afgeleid zijn, opgenomen in schriftelijke instructies voor de uitvoerders, bijvoorbeeld in een werkvergunning voor gevaarlijk werk.
```

### flemish-vlarem-ii-1995 p-c9ffa5f2eab02809d73146bb (cited by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§ 2. In de zone van open vuurverbod mogen herstel­lings- en onder­houds­werken van de installatie van het bevoorradingssta­tion, waarbij open vuur gebruikt wordt of waarbij vonken kunnen veroorzaakt worden, slechts uitgevoerd worden nadat de instal­latie is stilgelegd, en voor zover het gehalte aan brandbaar gas in de werk­zone minder bedraagt dan een vijfde van de laagste ontvlam­baarheidsgrens.
Dit gehalte moet tijdens de uitvoering van de werken voortdu­rend gecontro­leerd worden.
```

### flemish-vlarem-ii-1995 p-3074215f617b90ae0bdd7641 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
ART. 5.16.4.4.9. (vanaf 2019-10-01)
Controles
```

### flemish-vlarem-ii-1995 p-1688955e425d2190762ec0b6 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
ART. 5.16.4.4.3. (vanaf 2019-10-01)
Zone van open vuurverbod
```

### flemish-vlarem-ii-1995 p-764765c0dde88617c79289b7 (cited by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§ 1. De zone van open vuurverbod omvat de vulplaats en een strook van 3 m gelegen omheen de vulplaats en de verdeelzuil. Deze zone strekt zich uit tot minstens 1 m boven het hoogst gelegen punt van de leidingen en van de installatie-onderdelen die vloeibaar gemaakte petroleumgassen bevatten, zonder dat bedoelde hoogte kleiner mag zijn dan 2,50 m.
```

### flemish-vlarem-ii-1995 p-6f62d83e15c909ae996df953 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§ 2. In de in § 1 bedoelde zone is het verboden te roken en vuur te maken. De motor van de motorvoertuigen dient tijdens de bevoorrading stilgelegd.
```

### flemish-vlarem-ii-1995 p-8df7e6d2fb21dbf081f58181 (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-456e951fd3b2b9ba0805da11 (cited by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
ART. 5.16.4.4.8. (vanaf 2019-10-01)
Herstellings- en onderhoudswer­ken
```

### flemish-vlarem-ii-1995 p-13b39b2c8127604693b577ce (context by lk-b1926e16-2ba8-4b54-8d64-bdec0961bba8)

```text
§ 1. Elke beschadiging moet binnen de kortst moge­lijke tijd worden her­steld.
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-e42692225315c930593290ce (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 1bis. De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de desbetreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (cited by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-fb5dcb3b2ba70c8eed119d4a (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART. 6.8.1. (vanaf 2016-09-05)
...
```

### flemish-vlarem-ii-1995 p-361c3634d533370540abf974 (cited by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART 6.8.1.3. (vanaf 2016-09-05)
Voor niet-ingedeelde stationaire koelinstallaties gelden de voorwaarden, vermeld in artikel 5.16.3.3, § 3, 4°.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-8a049f6ec9abd2970eb89bd2 (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-83e7f5a913c05f213a52336b (cited by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995-codex-2026-12-10 p-2119866edb994c088fe89839 (context by lk-b27e60c0-16c5-492b-b0af-67a14edcccda)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-cd4d0620b084098af773fd9c (cited by lk-b41805ad-658b-48e7-9833-2a7f554db564)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-a259ad0f5685d821a2f4d40b (context by lk-b41805ad-658b-48e7-9833-2a7f554db564)

```text
ART. 6.5.4.3. (vanaf 2016-09-05)
Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht :
- zijn erkenningsnummer;
- de datum van de plaatsing van de opslaginstallatie;
- de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
Als de merkplaat ontbreekt, is het verboden de houder te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (context by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-03ac897c5555cebbd8f9c2c2 (context by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§8. In bestaande tankenparken voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997, waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
In bestaande tankenparken voor de opslag van gevaarlijke vloeistoffen van groep 3 die gelegen zijn binnen een waterwingebied of een beschermingszone zijn waarnemingsbuizen geplaatst conform artikel 5.17.4.3.12.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7fe55cd0474f3b2d6fe48c65 (cited by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
a) de erin geplaatste houder(s) zich beneden het peil van de belendende grond bevindt(en) zodanig dat het bovenste gedeelte van de houder(s) op ten minste 50 cm onder vermeld peil is gelegen;
b) geen grondwater in de groeve kan terechtkomen;
c) geen hemelwater in de groeve kan terechtkomen of indien de groeve niet is afgedekt, deze is uitgerust met een systeem dat toelaat het water te verwijderen, nadat is vastgesteld dat hierin geen van de opgeslagen producten aanwezig is;
- "permanent lekdetectiesysteem": een bestendig aanwezig systeem dat toelaat op een gemakkelijke manier lekken vast te stellen;
- "tankenpark": een verzameling van één of meer bovengrondse houders binnen één inkuiping en met een totale capaci-teit van meer dan 250 m3;
- "erkend technicus": milieudeskundige, erkend in de discipline verwarmingsinstallaties die gevoed zijn met vloeibare brandstof, in het bezit van een geldig en erkend attest inzake de controle en het onderhoud van stookolietanks als bedoeld in artikel 6.5.6.3;
- "bevoegd deskundige": een aan een inrichting verbonden deskundige waarvan de bevoegdheid voor de bouw, beveili-ging, onderhoud en controle van houders, leidingen en toebehoren overeenkomstig bijlage 5.17.8. bij dit besluit door de afdeling, bevoegd voor erkenningen is aanvaard;
- "benzine": een aardoliederivaat, met of zonder additieven, met een volgens de Reidmethode bepaalde dampdruk van 27,6 kilopascal of meer, dat voor gebruik als brandstof voor motorvoertuigen is bestemd, met uitzondering van vloeibaar petroleumgas (LPG);
- "mobiele tank": een over de weg, per spoor of over het water vervoerde houder met uitzondering van zeeschepen die wordt gebruikt voor de overbrenging van gevaarlijke vloeistoffen;
- « schip » : een binnenschip als gedefinieerd in artikel 1.01 van bijlage II van het koninklijk besluit van 19 maart 2009 betreffende de technische voorschriften voor binnenschepen;
- "verdeelinstallatie": een installatie waar gevaarlijke vloeistoffen overgeladen worden van een vaste houder naar een mobiele tank of naar verplaatsbare recipinten;
- “gevaarlijke vloeistoffen van groep 1”: ontvlambare vloeistoffen van gevarencategorie 1, 2 en 3 volgens de CLP-verordening met een vlampunt lager dan 55 °C;
- “gevaarlijke vloeistoffen van groep 2”:
a) ontvlambare vloeistoffen van gevarencategorie 3, uitsluitend gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening, met een vlampunt gelijk aan of hoger dan 55 °C, en
b) vloeibare brandstoffen en petroleumproducten gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt gelijk aan of hoger dan 55 °C;
- “gevaarlijke vloeistoffen van groep 3”: vloeistoffen gekenmerkt door minstens één gevarenpictogram volgens de CLP-verordening, andere dan gevaarlijke vloeistoffen van groep 1 en groep 2;
- “erkende stookolietechnicus”: erkende stookolietechnicus, zoals vermeld in artikel 6, 2°, d) van het VLAREL
Beheersing van de uitstoot van vluchtige organische stoffen (VOS) (afdeling 5.17.4)
-"damp, benzinedamp" : een gasvormige, uit benzine vervluchtigende verbinding;
- "opslaginstallatie": één of meerdere vaste houders die op een terminal voor de opslag van benzine wordt gebruikt;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-4eedb8a127291e7d94c33c59 (context by lk-bd3436e8-b658-45d8-9577-1b3631758646, lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
-"overslaginstallatie": het geheel van leidingen, pompen, laadarmen, tellers en injectiesystemen op een terminal of in een verdeelinstallatie - met uitzondering van de ermee verbonden opslaginstallatie(s) - waardoor benzine in mobiele tanks kan worden geladen en overgeslagen; overslaginstallaties voor tankwagens omvatten één of meer laadportalen;
- "laadportaal": een constructie op een terminal waarmee te allen tijde benzine in een tankwagen kan worden geladen;
- "terminal": een geheel van voorzieningen omvattende opslaginstallaties, overslaginstallaties en alle toebehoren, die voor de opslag en het laden of overslaan van benzine in tankwagens, tankwagons of schepen wordt gebruikt;
- "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie waarvan de exploitatie op 1 augustus 1995 is vergund of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op deze datum in behandeling was;
- "nieuwe opslaginstallatie, overslaginstallatie, verdeelinstallatie voor benzine": installatie die niet beantwoordt aan de criteria van een "bestaande opslaginstallatie, overslaginstallatie, verdeelinstallatie";
- "doorzet": de in de vermelde referentiejaren gemeten grootste totale jaarlijkse hoeveelheid benzine die vanuit of via de opslag- of overslaginstallatie van een terminal of van een verdeelinstallatie wordt overgeslagen in mobiele tanks;
- "dampterugwinningseenheid": een installatie voor de terugwinning van benzine uit damp, met inbegrip van eventuele buffertanksystemen van een terminal;
- "streefreferentiewaarde": het richtsnoer dat is vastgesteld voor de algemene beoordeling van de overeenstemming met de technische voorschriften in de bijlagen en dat niet bedoeld is als een grenswaarde waaraan de prestaties van afzonderlijke installaties, terminals en verdeelinstallaties voor benzine zullen worden afgemeten;
- "voorlopige dampopslag": de voorlopige dampopslag in een houder met vast dak op een terminal voor latere overbrenging naar en terugwinning op een andere terminal; de overbrenging van damp van de ene naar de andere opslaginstallatie op een terminal wordt niet beschouwd als voorlopige dampopslag zoals in dit besluit gedefinieerd;
-"fase II-benzinedampterugwinningssysteem" : apparatuur die bestemd is om benzinedamp die uit de brandstoftank van een motorvoertuig ontsnapt tijdens het tanken in een benzinestation, terug te winnen, en waarmee die benzinedamp naar een opslagtank bij het benzinestation wordt gevoerd of weer naar de benzinepomp om te worden verkocht;
- onafhankelijk opslagdepot : inrichting waar enkel opslagtanks gebruikt worden voor de tijdelijke opslag van gevaarlijke producten in opdracht van derden, die noch het product, noch de grondstof zijn van of voor een procesinstallatie van dezelfde exploitant;
- "benzinestation" : een installatie waar brandstoftanks van motorvoertuigen met benzine uit vaste opslagtanks worden gevuld;
- "bestaand benzinestation" : een benzinestation waarvoor de eerste omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend vóór 1 januari 2012;
- "nieuw benzinestation" : een benzinestation waarvoor de eerst omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is verleend op of na 1 januari 2012;
- "uitgebreid gerenoveerd benzinestation" : een benzinestation waarvan de infrastructuur, namelijk de tanks en de leidingen, sterk wordt gewijzigd of vernieuwd;
- "benzinedampafvangrendement" : de hoeveelheid benzinedamp die door het fase II-benzinedampterugwinningssysteem is afgevangen, vergeleken met de hoeveelheid benzinedamp die in de atmosfeer zou zijn uitgestoten zonder een dergelijk systeem, uitgedrukt als percentage;
- "damp-benzineverhouding" : de verhouding tussen het volume bij atmosferische druk van benzinedamp die door een fase II-benzinedampterugwinningssysteem loopt en het volume van de geleverde benzine;
- "automatisch bewakingssysteem" : een bewakingssysteem dat storingen in het juiste functioneren van het fase II-benzinedampterugwinningssysteem en in het automatische bewakingssysteem zelf automatisch opspoort, dat storingen aan de benzinestationhouder meldt en dat de benzinetoevoer naar de defecte pomp automatisch stopt als de storing niet binnen de zeven kalenderdagen is verholpen;
- "debiet" : de totale jaarlijkse hoeveelheid benzine die uit mobiele tanks aan een benzinestation wordt geleverd;
DEFINITIES LICHTHINDER (Hoofdstukken 4.6. en 6.3.)
```

### flemish-vlarem-ii-1995 p-31b3bc72f222f22882ba606f (context by lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt, binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en gevuld met zand, schuim of een gelijkwaardig inert materiaal. De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-f8d0bf10539dc2ec82eda533 (cited by lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
ART. 5.17.4.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-99410550b1163d0829f676d5 (context by lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§1. De houders worden in of boven een inkuiping geplaatst teneinde brandverspreiding, bodem- of grondwaterverontreiniging te voorkomen. Gelijkwaardige opvangsystemen kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden toegelaten.
Voor dubbelwandige houders, uitgerust met een permanent lekdetectiesysteem geldt deze verplichting niet. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f809e4d717a0251868026453 (cited by lk-cfc2b2b3-7982-4221-ba55-9a8a715b413a)

```text
§2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is het verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in vaste houders aan te leggen in kelders, in bovengrondse lokalen, rechtstreeks onder een gebouw of onder de verticale projectie ervan. Een luifel wordt niet beschouwd als een gebouw.
Het is verboden opslagplaatsen voor gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten aan te leggen in kelderverdiepingen.
```

### flemish-vlarem-ii-1995 p-f7e81a1f32572d4a67eeb4ca (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
§ 2. In de lokalen waarin springstoffen worden opgeslagen, bereid, behandeld of verwerkt is het verboden te roken alsmede werkzaamheden met de open vlam of die vonken kunnen veroorzaken uit te voeren.
```

### flemish-vlarem-ii-1995 p-c1e867213a6a4b2897152894 (cited by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
§ 3. Leidingen met ontvlambare gassen van gevarencategorie 1 of ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3 volgens de CLP-verordening zijn in lokalen waarin springstoffen worden opgeslagen, alsmede in de muren, de zoldering en de vloer ervan verboden.
```

### flemish-vlarem-ii-1995 p-f4479e4d1bd332b9c636c2ea (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
§ 4. Het opslaan van andere gemakkelijk brandbare materialen of producten gekenmerkt door het gevarenpictogram GHS01 of GHS02 volgens de CLP-verordening, in lokalen waarin springstoffen worden opgeslagen is verboden.
```

### flemish-vlarem-ii-1995 p-0d14201849589d34d5902ecc (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART. 5.38.0.1. (vanaf )
```

### flemish-vlarem-ii-1995 p-6d955f18dd8a3486c41e54da (cited by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrich­tin­gen bedoeld in rubriek 38 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9d5b8db765e4625fdbbf4195 (cited by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
§ 2. De bepalingen van dit hoofdstuk laten onverlet de regle­mentaire bepalin­gen ter uitvoering van de wet van 28 mei 1956 betreffende de ontplof­bare en voor deflag­ra­tie vatbare stoffen en mengsels en de daar­mee gela­den tuigen.
```

### flemish-vlarem-ii-1995 p-c0ebbb91eeef8868e78c4a0b (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART. 5.40.0.1. (vanaf )
Voor inrichtingen, bedoeld onder ru­briek 40 van de indelings­lijst, worden geen secto­rale voor­schriften bepaald. De alge­mene bepalingen en eventueel toe­passelijke sectorale en bij­zondere voor­waarden zijn onverminderd van toepas­sing.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-7b7d59c9bc4c308dcc9379fb (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
- Er is op 2 juni 2026 bij de Milieu- en Natuurraad van Vlaanderen een aanvraag ingediend voor advies. De Minaraad heeft op 9 juni 2026 laten weten geen advies te verlenen.
- Er is op 2 juni 2026 bij de Sociaal-Economische Raad van Vlaanderen een aanvraag ingediend voor advies. De SERV heeft op 15 juni 2026 laten weten geen advies te verlenen.
- De Raad van State heeft advies 79.799/1/V gegeven op 14 augustus 2026, met toepassing van artikel 84, §1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-1ae450f7aacb3d9786fd9473 (cited by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART 1. (vanaf 2026-11-03)
In bijlage 1 bij het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, wordt rubriek 38.1 vervangen door wat volgt:
“
38.1. | inrichtingen voor de bereiding, behandeling of verwerking van springstof, met inbegrip van de inrichtingen voor de terugwinning of vernietiging van explosieve stoffen, met uitzondering van: 1° de werkplaatsen voor het laden van jachtpatronen bij wapensmeden en andere kleinhandelaars; 2° de ruimtes voor het maken en herladen van munitie voor: a) eigen gebruik; b) traditionele of historische schietactiviteiten | 1 | M | A | | | B
".
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-5fed1e84ae23034b34f2798d (cited by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART 2. (vanaf 2026-11-03)
Dit besluit treedt in werking op 3 november 2026.
```

### flemish-vlarem-ii-1995 p-13425bd33f9607c34f93a1eb (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART. 5.32.10.7. (vanaf 2019-10-01)
Specifieke luchtemmissievoorwaarden voor indoorkartings met vaar- of motorvoertuigen met ontploffingsmotoren
Binnen een periode van zes maanden na het verkrijgen van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit worden op initiatief van en op kosten van de exploitant door een erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, metingen van CO uitgevoerd in de racehal. Die metingen worden bij normale werking en in de meest slechte omstandigheden uitgevoerd. Deze metingen worden ter evaluatie voorgelegd aan de gezondheidsinspectie en aan de milieudienst van de gemeente.
Tijdens het racen moet de racehal steeds optimaal geventileerd worden om de schadelijke uitlaatgassen af te voeren. Het gehalte aan koolmonoxide (CO) wordt als indicator beschouwd. De ventilatie, hetzij natuurlijk, hetzij door middel van extractoren of mechanische ventilatie, moet zo efficiënt zijn dat nergens in de racehal een CO-gehalte van 50 ppm overschreden wordt en dat over een glijdende uitmiddelingstijd van 8 uren de concentratie maximaal 25 ppm bedraagt. Zo nodig wordt een pauze voorzien om de hal optimaal te verluchten.
In de racehal wordt een CO-detector met alarm geplaatst op een voor de binnenluchtkwaliteit representatief punt, op afstand van de ventilatie-openingen. De detector geeft een auditief en visueel signaal bij een concentratie van 50 ppm CO in de lucht van de racehal. Bij die concentratie worden onmiddellijk alle activiteiten stilgelegd tot normalisatie van de luchtkwaliteit. De detector wordt jaarlijks door een installateur gekeurd.
```

### flemish-vlarem-ii-1995 p-6b2a4070f280e8cbac16ed84 (cited by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART. 5.38.0.3. (vanaf 2019-10-01)
Brandvoorkoming en -bestrijding
```

### flemish-vlarem-ii-1995 p-3f2c53b2bd5e63a355cdf2ec (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
§ 1. De verwarming van lokalen waarin springstoffen worden opgeslagen mag niet geschieden met toestellen die een vlam of gloeiend oppervlak vertonen.
```

### flemish-vlarem-ii-explosives-amendment-decree-2026-09-11 p-2c70b77fd2076f40bbceebdf (context by lk-d1fd0af1-34e2-4593-89a8-a3a178b523a5)

```text
ART 3. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

