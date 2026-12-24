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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe

- inputSha256: `816620630e2f091215f1ec8c94ca4e24aa2e18d0ccb61eae6a3d8af5c336c5de`
- dependencyDigests: `{"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b": "6f3d7b82dc84f25c5059c92ec3fa8d8b9f152d4710ebce06173af5f0ca568e68"}`
- passages: royal-decree-2001-01-25/p-6b45302ac7ae0b5313aa89e7 (cited), royal-decree-2001-01-25/p-29476fafd3f85bfec811bf57 (cited), royal-decree-2001-01-25/p-9f3653943dfd66a9d9aa70fe (context), royal-decree-2001-01-25/p-b27006bf5fe25ee48ff5b273 (context), royal-decree-2001-01-25/p-a2bab809481e2feeaeecc42e (context), royal-decree-2001-01-25/p-a7ed52e1eba652d83769d8a4 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe","kind":"obligation","title":"Royal decree of 25 January 2001 art. 42 § 3: on a site where one single contractor carries out the works (section V), the contractor gives the principal the necessary information on the risks of its works where § 2 applies (structure for professional, profit-making or commercial use) and cooperates in the coordination and cooperation of § 2, 3° and 4°; not for single-contractor works in an establishment where the principal employs workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"§ 3. De aannemer is ertoe gehouden :"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-29476fafd3f85bfec811bf57","quote":"2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a7ed52e1eba652d83769d8a4","quote":"werken worden uitgevoerd door één enkele aannemer."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"opdrachtgever werknemers tewerkstelt."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-6b45302ac7ae0b5313aa89e7","quote":"<KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The single contractor (aannemer).","evidenceIds":["e1","e5","e6"]},"action":{"text":"1° Where § 2 applies, give the principal the necessary information on the risks specific to its works; 2° cooperate in the coordination and cooperation referred to in § 2, 3° and 4°.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section V applies to sites where the works are carried out by one single contractor (art. 41).","evidenceIds":["e5","e6"]},{"text":"Point 1° applies where § 2 applies, that is where the structure is intended for professional, profit-making or commercial use.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"The decree, except its section VI, does not apply to works carried out by one single contractor in an establishment where the principal employs workers (art. 2 § 2, 3°; record lk-5c660fc9-e689-480d-b878-5a2caaebc3eb), so this rule does not apply to those works.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Passages p-a7ed52e1eba652d83769d8a4 (art. 41), p-b27006bf5fe25ee48ff5b273, p-6b45302ac7ae0b5313aa89e7, p-29476fafd3f85bfec811bf57 and p-9f3653943dfd66a9d9aa70fe (art. 42 §§ 1-4); context passage p-34cdaf24face9d2c58c859b6 (art. 2 § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-46a4a315-9051-42af-8b87-25060bddebdc, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the contractor's duties (§ 3) only, which the original recorded as a condition of the principal's duty; the art. 2 § 2, 3° exclusion was added after review. The original keeps its text and history.","Negative scenario: an employer client orders a repair by one contractor in its own workshop where it employs workers; the decree except section VI, and so art. 42, does not apply (art. 2 § 2, 3°). Which other well-being rules apply to such work by an outside contractor was not researched here.","For Flie: a construction company acting as the single contractor could keep the risk information it gives the principal as an attachment to the work order; Flie must not present it as proof of compliance.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-46a4a315-9051-42af-8b87-25060bddebdc","evidenceIds":["e2","e3"],"note":"Atomic successor: the contractor's duties under art. 42 § 3."},{"type":"DEPENDS_ON","target":"lk-0a70e30b-8d2a-43a2-93ac-f3c48cd0979b","evidenceIds":["e2","e3"],"note":"§ 3 applies 'bij toepassing van § 2' and refers to the coordination of § 2, 3° and 4°, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e11"],"note":"Start of the current wording of art. 42 § 2, which since then names profit-making use beside professional and commercial use. An earlier wording applied from 1 May 2001."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b

- inputSha256: `e88e3a9776d9347244fd8aac1c3cd3316058815f6ffe78e91348774f0ad7daca`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (cited), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (cited), royal-decree-2001-01-25/p-6f8baedc5746b885f4e8dd8d (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 4: workers are protected collectively against falling objects where technically possible; materials and equipment are placed or stacked so they cannot collapse, shift, fall over or tip; where necessary, covered passageways are provided or access to danger zones is made impossible; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"voorwerpen worden beschermd."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"verschuiven, omvallen of kantelen."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-89f0d91d81cd087e70755f09","quote":"Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e6"]},"action":{"text":"Protect workers as a group with collective means against falling objects, where technically possible; place or stack materials and equipment so that they cannot collapse, shift, fall over or tip; where necessary, provide covered passageways on the site or make access to danger zones impossible.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e8"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 4 (falling objects) only, with the qualifier 'where technically possible' that the original title dropped; the stacking and covered-passage sentences were added. The original keeps its text and history.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","For Flie: no worker-screen feature follows from this item; a site checklist, if any, is the company's own record and not proof of compliance.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e1"],"note":"Atomic successor: annex III part B section II item 4 (falling objects)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of annex III, part B, section II, and art. 50. The passage index files the annex under 'Art. 72', which is only a mechanical label."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d5c8d71-2ec2-40de-baec-386ee4332f34

- inputSha256: `00c11d295c1efb9774145de44042c5bf322bd11035880e2843e4355acffafbba`
- dependencyDigests: `{"lk-0f8744dc-b678-4289-b11b-e8234519240f": "11db0a755ef5158cddca33174e165986529d6b163b261b3d3fc66c32f6b356a8"}`
- passages: procurement-execution-rules-2013/p-66e17f31946a1222499864b0 (context), procurement-execution-rules-2013/p-9cdc9dec807032cd80a633e6 (cited), procurement-execution-rules-2013/p-2a2150d3c6178e08530b5195 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d5c8d71-2ec2-40de-baec-386ee4332f34","kind":"deadline","title":"Public works, guarantee period (royal decree of 14 January 2013, art. 92 § 2, last paragraph): the guarantee period starts on the date of provisional acceptance and is one year where the contract documents set no guarantee period","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"De waarborgtermijn gaat in op de datum van de voorlopige oplevering. Indien de opdrachtdocumenten geen waarborgtermijn vooropstellen, wordt hij op"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"jaar gesteld."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The parties to a public works contract: the contracting authority, which sets any guarantee period in the contract documents, and the contractor, whose work is under guarantee.","evidenceIds":["e3"]},"action":{"text":"Count the guarantee period from the date of provisional acceptance; where the contract documents set none, it is one year.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The contract documents may set the length of the guarantee period; the one-year length applies only where they set none.","evidenceIds":["e3","e4"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e13","e12"]},{"text":"Derogation (art. 9 § 4): art. 92 is not among the provisions art. 9 §§ 1 to 3 shield from derogation, so the contract documents may derogate from it only in duly justified cases where the special requirements of the contract make it necessary; the list of provisions derogated from is stated at the front of the specifications. For contracts covering the financing, design and execution of works, that first-paragraph limit does not apply, but the list must still be given.","evidenceIds":["e17","e18","e19"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"Starts on the date of provisional acceptance; one year by default.","evidenceIds":["e3","e4"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 92 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","The quote on the one-year default is cut before characters the extraction could not decode (\"één\"); the full sentence was read in the passage. The provisional acceptance report is in lk-0f8744dc-b678-4289-b11b-e8234519240f and final acceptance before the end of the guarantee period in lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a. Whether a minimum or maximum length applies to a period set by the contract documents was not found in art. 92 and was not researched elsewhere.","For Flie: a public-works project could show the end of the guarantee period computed from the provisional acceptance date the office enters; it is a reminder, not a legal determination.","LR5 improvement 2026-12-16: split from lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53 (art. 92 §§ 2-4), which two blind Opus final reviews (run-lr5-opus-w10-017c1-fa and -fb, package lp-b178f6e3a90d95c2e3667d5b) found to bundle independently amendable rules with different triggers and actors; this record states the start and default length of the guarantee period. Scope (arts. 5 and 6), the art. 9 § 4 derogation rule (now with its third-paragraph carve-out for financing, design and execution contracts) and the amendment and transition position are carried over; quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53","evidenceIds":["e3"],"note":"Atomic successor: Public works, guarantee period (royal decree of 14 January 2013, art. 92 § 2, last paragraph)."},{"type":"DEPENDS_ON","target":"lk-0f8744dc-b678-4289-b11b-e8234519240f","evidenceIds":["e3"],"note":"The guarantee period starts on the date of provisional acceptance."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e20","e21","e22","e23"],"note":"Start of the wording quoted in this record: the quoted § 4 of Art. 9 dates from 30 June 2017 (royal decree of 22 June 2017), and no other quoted part has a later start date in the archived text. The amendment of Art. 9 that started on 1 January 2025 (royal decree of 12 August 2024) concerns only §§ 2, 3 and 3/1, which are not quoted here. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f

- inputSha256: `f8c258790f92f231386fddc9c579cc229271a41b3e26e156e07902a10aada96a`
- dependencyDigests: `{"lk-f95eccd4-d3ce-40d7-9ced-76eff72f0418": "89462d2e01ad6e564e1c469be929909484a5e871200ddcb6076863cfb76c82e3"}`
- passages: procurement-execution-rules-2013/p-bd81e7cb0cc54ad417413b47 (context), procurement-execution-rules-2013/p-175120853aab21dee8450506 (cited), procurement-execution-rules-2013/p-267db119de407830f8121925 (cited), procurement-execution-rules-2013/p-d5ebcb13cda022839d37320e (context), public-procurement-act-2016/p-60be53c0160709ea9a1751c6 (context), public-procurement-act-2016/p-f8f067c3a46d31395ce78984 (cited), public-procurement-act-2016/p-d88d021286a5b54d6932e241 (context), public-procurement-act-2016/p-cc8a5a275566441aed10937e (context), public-procurement-act-2016/p-2d8f0208baccd91d518ac357 (cited), public-procurement-act-2016/p-d3daf9e6156ac956f2230777 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f","kind":"financial","title":"Public contracts, advances under art. 67 of the royal decree of 14 January 2013, read with arts. 12/1 to 12/8 of the Public Procurement Act: the decree lists the cases in which advances may be granted (for works: contracts needing very large prior investments used only for their performance, as the contract documents set out), caps them at fifty percent of the original contract amount (except in cases 2° to 4°), requires the contractor's written dated request and offsets them against later payments; since 1 January 2024 the Act, which ranks above the decree, governs whether and how much advance is paid (see lk-f95eccd4-d3ce-40d7-9ced-76eff72f0418), and how far the decree's list and cap still operate beside it was not determined","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-175120853aab21dee8450506","quote":"Er kunnen voorschotten aan de opdrachtnemer worden toegestaan in de hierna opgesomde gevallen :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-175120853aab21dee8450506","quote":"voor opdrachten die ten aanzien van hun bedrag zeer belangrijke voorafgaande investeringen vergen, die uitsluitend voor hun uitvoering bestemd zijn"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-175120853aab21dee8450506","quote":"Het bedrag van de voorschotten mag vijftig percent van"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-175120853aab21dee8450506","quote":"het oorspronkelijke opdrachtbedrag]3 niet overschrijden"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-175120853aab21dee8450506","quote":"De betaling van het voorschot is onderworpen aan het indienen door de opdrachtnemer van een schriftelijke gedateerde"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-175120853aab21dee8450506","quote":"De aanbesteder houdt het door middel van de voorschotten reeds betaalde bedrag ter compensatie in op de bedragen die na deze betaling opeisbaar worden"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-267db119de407830f8121925","quote":"(4)<W 2023-12-22/14, art. 10, 007; Inwerkingtreding : 01-02-2024>"},{"id":"e8","sourceId":"public-procurement-act-2016","passageId":"p-f8f067c3a46d31395ce78984","quote":"Er wordt door de aanbesteders geen voorschot toegekend, tenzij indien anders bepaald in de opdrachtdocumenten. In dit laatste geval mag het voorschot niet hoger zijn dan twintig procent van de in artikel 12/5 bedoelde refe-rentiewaarde."},{"id":"e9","sourceId":"public-procurement-act-2016","passageId":"p-f8f067c3a46d31395ce78984","quote":"(1)<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>"},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-2d8f0208baccd91d518ac357","quote":"De aanbesteder kan in de onderstaande gevallen voorschotten toekennen die hoger zijn dan het in de artikelen 12/1 tot 12/3 vermelde maximumpercentage van twintig procent, overeenkomstig de door de aanbesteder vastgestelde voorwaarden:"},{"id":"e11","sourceId":"public-procurement-act-2016","passageId":"p-2d8f0208baccd91d518ac357","quote":"mag het voorschot niet hoger zijn dan vijftig procent van het oorspronkelijke opdrachtbedrag."},{"id":"e12","sourceId":"public-procurement-act-2016","passageId":"p-f8f067c3a46d31395ce78984","quote":"In afwijking van het eerste lid betalen de in artikel 2, 1"},{"id":"e13","sourceId":"public-procurement-act-2016","passageId":"p-f8f067c3a46d31395ce78984","quote":"leidt de toepassing van de artikelen 12/1 tot 12/8 niet tot de toekenning van een voorschot van meer dan 225.000 euro. De Koning kan het voormelde bedrag aanpassen in het licht van de opgetreden inflatie of deflatie."},{"id":"e14","sourceId":"public-procurement-act-2016","passageId":"p-2d8f0208baccd91d518ac357","quote":"De Koning kan in dat geval ook een begrenzing van het voorschot in absolute bedragen instellen."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-267db119de407830f8121925","quote":"<W 2023-12-22/14, art. 10, 007; Inwerkingtreding : 01-02-2024>"},{"id":"e16","sourceId":"public-procurement-act-2016","passageId":"p-f8f067c3a46d31395ce78984","quote":"<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>"}],"actor":{"text":"The contracting authority (aanbesteder) that may grant and pays an advance, and the contractor (opdrachtnemer) of a public contract that requests it.","evidenceIds":["e1","e5"]},"action":{"text":"Under art. 67 of the decree, advances may be granted to the contractor in the listed cases; payment requires the contractor's written dated request, and the authority offsets the advances already paid against amounts that fall due later, following the contract documents.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Art. 67 § 1 of the decree: for works the relevant case is a contract needing very large prior investments, intended only for its performance, under the arrangements of the contract documents. Payment requires the contractor's written dated request (art. 67 § 2, wording from 1 February 2024).","evidenceIds":["e1","e2","e5","e7"]},{"text":"Since 1 January 2024 arts. 12/1 to 12/8 of the Public Procurement Act govern advances: no advance unless the contract documents provide one, then at most twenty percent of the reference value; the authorities of art. 2, 1°, a) and b) must pay an advance in certain cases; more than twenty percent only in the cases of art. 12/4 § 2 (including very large prior investments, at most fifty percent of the original contract amount). These statutory rules, their percentages and the EUR 225,000 cap are stated in lk-f95eccd4-d3ce-40d7-9ced-76eff72f0418. Art. 67 of the decree must be read with them; how far its list and cap still operate beside them was not determined.","evidenceIds":["e8","e9","e12","e10","e11","e13"]}],"timing":[{"text":"Art. 67 § 2 in the wording from 1 February 2024; the Act's advance rules from 1 January 2024.","evidenceIds":["e7","e9"]}],"quantities":[{"text":"Decree: advances at most fifty percent of the original contract amount, except in cases 2° to 4°. Act: at most twenty percent of the reference value when the documents provide an advance; fifty percent of the original amount in the art. 12/4 § 2 case of very large prior investments; outside the art. 12/4 § 2 cases and without prejudice to art. 12/4 § 1, fourth sentence (an absolute cap the King may set), no advance under arts. 12/1 to 12/8 exceeds EUR 225,000, an amount the King may adjust for inflation or deflation (adjustment not checked).","evidenceIds":["e3","e4","e8","e11","e13","e14"]}],"limitations":["LR5 improvement 2026-12-11: split from the compound record lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7, which a blind final review (ATOMICITY, MAJOR) found joined four independently amendable rules (art. 66 § 1 payment and claim, art. 66 § 2 part payment on suspension, art. 67 of the decree on advances and arts. 12/1 to 12/8 of the Public Procurement Act). This successor holds the advance rules: art. 67 of the decree, read with the statutory regime of arts. 12/1 to 12/8 of the Act, which is owned by lk-f95eccd4-d3ce-40d7-9ced-76eff72f0418 and only summarised here, based on the same archived passages; the original keeps its text, evidence and history.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Source for the Act: Public Procurement Act of 17 June 2016, arts. 12/1 to 12/8 inserted by the Act of 22 December 2023 (in force 1 January 2024), archived as public-procurement-act-2016 (passages p-f8f067c3a46d31395ce78984, p-2d8f0208baccd91d518ac357).","Scope: below EUR 30,000 the decree does not apply (art. 5, subject to art. 6; not quoted here), and arts. 92 and 162 of the Act exclude arts. 12 to 12/8 (with art. 14) for such contracts while the rest of title 1 still applies (see lk-f95eccd4-d3ce-40d7-9ced-76eff72f0418). LR5 improvement 2026-12-11: this replaces the original's overstated wording that neither the decree nor the Act applies below EUR 30,000 (final review, SCOPE, MINOR).","The suspension of advance payments for breach of contract or of art. 7 of the Act (art. 67 § 2) was not stated as a claim. Quotes cut at bracketed amendment markers and at characters the extraction could not decode (°, §).","Negative scenario: a works contract whose documents provide no advance and which falls outside the mandatory cases of the Act gives no advance.","For Flie: Flie does not issue advance requests or calculate advances.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7","evidenceIds":["e1","e8"],"note":"Atomic successor: the advance rules (art. 67 of the decree read with arts. 12/1 to 12/8 of the Act), which the original stated as conditions and quantities."},{"type":"DEPENDS_ON","target":"lk-f95eccd4-d3ce-40d7-9ced-76eff72f0418","evidenceIds":["e8","e9","e10","e11","e13"],"note":"Whether an advance is paid and its maximum are governed since 1 January 2024 by arts. 12/1 to 12/8 of the Public Procurement Act, stated in the target; art. 67 of the decree is read with them."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-01","evidenceIds":["e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 67, Art. 12/1, Art. 12/4. An earlier wording may have applied before this date. First application, from a text that is not archived: under art. 11 of the bill as adopted by the Chamber (DOC 55 3609/006), which became the Act of 22 December 2023, arts. 12/1 to 12/8 start on 1 January 2024 and the other changes, including Art. 67, on 1 February 2024. Each set applies only to contracts published, or that should have been published, from its start date or, where there is no duty to publish, for which the invitation to tender was sent from that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-693d5375-1899-4280-88dd-3d81617b7604

- inputSha256: `58236c892fca53030bd19ddbd37dcf759955bda77361d695961a2fbc9ba284c3`
- dependencyDigests: `{}`
- passages: public-procurement-act-2016/p-33abca544092245cea878e27 (context), public-procurement-act-2016/p-1816f8fc2e943a7cd09f740b (cited), public-procurement-act-2016/p-a3c1ad27dba4ef74531ec7b5 (cited), public-procurement-act-2016/p-7ae6296f6a59f8c8bfb1c9f2 (context), e-invoicing-public-procurement-royal-decree-2022/p-9d945952a1f81b30327cd8b5 (context), e-invoicing-public-procurement-royal-decree-2022/p-ffc9154f30d59ed16bcafce7 (cited), e-invoicing-public-procurement-royal-decree-2022/p-b9c52176bf7a38c65868b57b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-693d5375-1899-4280-88dd-3d81617b7604","kind":"obligation","title":"Public contracts, electronic invoices (Public Procurement Act of 17 June 2016, arts. 14/1 and 14/2): economic operators must send their invoices to contracting authorities electronically (the authorities state this in the contract documents and must receive and process them); the electronic invoice must meet the European standard EN 16931-1:2017 and CEN/TS 16931-2:2017 (or an updated standard) and contain at least thirteen core element groups, from process and invoice identifiers, invoice period, seller, buyer, payee and tax representative, contract reference and delivery details to payment instructions, allowances or charges, invoice lines, totals and the VAT breakdown per rate; the duty does not apply to contracts at or below an amount set by the King or to certain authorities and contexts","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen. Deze laatsten vermelden deze verplichting in de opdrachtdocumenten."},{"id":"e2","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"De aanbesteders ontvangen en verwerken de elektronische facturen die naar hen worden verstuurd."},{"id":"e3","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven"},{"id":"e4","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning."},{"id":"e5","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"De elektronische facturen moeten voldoen aan de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017."},{"id":"e6","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"moet de verwijzing naar de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017 worden gelezen als een verwijzing naar de geactualiseerde norm."},{"id":"e7","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"Een elektronische factuur bevat minimaal de volgende kernelementen:"},{"id":"e8","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"verwijzing naar de overeenkomst;"},{"id":"e9","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"uitsplitsing van de btw per tarief."},{"id":"e10","sourceId":"public-procurement-act-2016","passageId":"p-1816f8fc2e943a7cd09f740b","quote":"<Ingevoegd bij W 2019-04-07/03, art. 6, 002; Inwerkingtreding : 01-03-2024>"},{"id":"e11","sourceId":"public-procurement-act-2016","passageId":"p-a3c1ad27dba4ef74531ec7b5","quote":"<Ingevoegd bij W 2019-04-07/03, art. 7, 002; Inwerkingtreding : 26-04-2019>"},{"id":"e12","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"1° de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor Europese bekendmaking"},{"id":"e13","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"2° de eerste dag van de maand die volgt op het verstrijken van een termijn van twaalf maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan de drempel voor Europese bekendmaking maar hoger of gelijk is aan 30 000 euro exclusief belasting over de toegevoegde waarde"},{"id":"e14","sourceId":"e-invoicing-public-procurement-royal-decree-2022","passageId":"p-ffc9154f30d59ed16bcafce7","quote":"op 1 maart 2024, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan 30 000 euro exclusief belasting over de toegevoegde waarde"}],"actor":{"text":"Economic operators invoicing contracting authorities under a public contract.","evidenceIds":["e1"]},"action":{"text":"Send invoices electronically in a format meeting EN 16931-1:2017 and CEN/TS 16931-2:2017, with at least the listed core elements (including the contract reference and the VAT breakdown per rate).","evidenceIds":["e1","e5","e7","e8","e9"]},"conditions":[{"text":"Contracting authorities state the obligation in the contract documents and must receive and process the electronic invoices.","evidenceIds":["e1","e2"]},{"text":"A later updated European standard adopted by the Commission replaces the reference.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not applicable to contracts at or below the amount set by the King, and the first paragraph does not apply to autonomous public enterprises, holders of special or exclusive rights, development cooperation, diplomatic posts and international exhibitions.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-daf73a673ef548eac806f898b2387f04. Assigned passages p-1816f8fc2e943a7cd09f740b, p-a3c1ad27dba4ef74531ec7b5.","Source: Justel consolidated Dutch text of the Public Procurement Act of 17 June 2016 (Justel note: text updated to 16 February 2026). Force on 9 December 2026 and later amendments were not verified; the implementing royal decrees (thresholds and detailed rules) were not read.","The Act governs the award (and some execution aspects) of public contracts by contracting authorities; private construction contracts are outside it.","Duplicates in part: the phased start of the duty and the EUR 3,000 threshold set by the royal decree of 9 March 2022 are in lk-ab851672 and lk-27879d01; this proposition adds the Act's own text and the core-element list. Art. 14/1 is in force from 1 March 2024 per the Justel footnote; art. 14/2 from 26 April 2019.","For Flie: Flie does not issue invoices. If the office exports invoice data from Flie (for example per work order), the export should keep the contract reference so the accounting tool can build an EN 16931 invoice.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-01","evidenceIds":["e10","e11","e12","e13","e14"],"note":"Start of the last phase of art. 14/1, for contracts estimated below EUR 30,000 (excluding VAT). The same wording applied earlier to larger contracts under art. 1, 1° and 2° of the royal decree of 9 March 2022: first to new contracts at or above the European publication threshold, then to new contracts from EUR 30,000 up to that threshold. Art. 14/2 is in force since 26 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-854df95f-61da-4218-9f13-0d588d100e15

- inputSha256: `89fbd9267047764548b1e30137d0cf7f44643879eeaab3df910925ad6f0a36a7`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-a19d91b355047e065a96d0ef (context), procurement-execution-rules-2013/p-498d60715a6c08ef5d39cbe2 (cited), procurement-execution-rules-2013/p-bd3d42a460dc31f3e777eff1 (context), procurement-execution-rules-2013/p-95335473cd621c8005d0bcc0 (context), procurement-execution-rules-2013/p-b4a56620e5787abf7e347ac5 (cited), procurement-execution-rules-2013/p-7fc615792ba14bb551faa544 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-854df95f-61da-4218-9f13-0d588d100e15","kind":"exception","title":"Public contracts, slowing down or suspending execution for late payment (royal decree of 14 January 2013, art. 70, with the Report to the King): when, through the contracting authority's fault, payment is not made thirty days after the processing period, the contractor may slow down or suspend execution after notifying the authority by registered or equivalent dated electronic sending at least fifteen days before; it is entitled to an extension of time equal to the days of further delay (if requested in writing before the contractual periods end) and to damages if execution was actually slowed or suspended","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"de betaling niet is verricht na verloop van dertig dagen na de gestelde [5 behandelingstermijn]5, kan de opdrachtnemer het uitvoeringstempo van de werken, leveringen of diensten vertragen of onderbreken."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"in ieder geval, ongeacht of er een vertraging van het uitvoeringstempo of een onderbreking is of niet, op een termijnverlenging die gelijk is aan het aantal dagen begrepen tussen het verloop van de voornoemde periode van dertig dagen en de betalingsdatum, voor zover de aanvraag schriftelijk wordt ingediend"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"op schadevergoeding, indien er werkelijk een vertraging van het uitvoeringstempo of een onderbreking is geweest en voorzover de rekening voor schadevergoeding wordt ingediend binnen de termijnen [4 bepaald in artikel 38/16]4."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"De beslissing om het uitvoeringstempo te vertragen of de werken, leveringen of diensten te onderbreken wegens achterstal van betaling, dient evenwel bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ten laatste vijftien dagen"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"Ingeval meerdere overschrijdingen van [5 behandelingstermijnen]5 elkaar overlappen, mogen deze slechts"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"De bepalingen van dit artikel kunnen slechts worden ingeroepen op voorwaarde dat dit is gerechtvaardigd door het belang van de achterstallige betalingen in de loop van de beschouwde periode."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-b4a56620e5787abf7e347ac5","quote":"Deze beslissing moet evenwel gerechtvaardigd zijn op grond van de omvang van de achterstallige betalingen."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"(5)<KB 2024-08-12/15, art. 7, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-498d60715a6c08ef5d39cbe2","quote":"<KB 2024-08-12/15, art. 7, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contractor (opdrachtnemer) of a public works, supply or services contract.","evidenceIds":["e1"]},"action":{"text":"May slow down or suspend execution, after notifying its decision to the contracting authority by registered sending or an equivalent dated electronic sending.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Payment has not been made, through the contracting authority's fault, thirty days after the end of the processing period.","evidenceIds":["e1"]},{"text":"The decision must be justified by the size of the arrears in the period concerned.","evidenceIds":["e6","e7"]},{"text":"Extension of time is due in any case, whether or not execution was slowed, if requested in writing before the contractual periods expire; damages only if execution was actually slowed or suspended and the claim is filed within the periods of art. 38/16.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Overlapping overruns of processing periods count only once.","evidenceIds":["e5"]}],"timing":[{"text":"Notice at the latest fifteen days before the day of slowing down or actual suspension.","evidenceIds":["e4"]},{"text":"The extension equals the days between the end of the thirty-day period and the payment date.","evidenceIds":["e2"]},{"text":"The wording 'behandelingstermijn' (processing period) in art. 70 applies from 1 January 2025 (royal decree of 12 August 2024).","evidenceIds":["e8"]}],"limitations":["Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075; assigned passage p-b4a56620e5787abf7e347ac5, Report to the King) and rq-417718a736298188739fce89596fa219 (P1-074; operative article p-498d60715a6c08ef5d39cbe2). P1-074 proposed arts. 66, 67, 69, 70 and 95 together in lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7; on 2026-12-09 that bundle was split so that each article is stated once: art. 70 is stated here.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Art. 38/16 (time limits for claims for damages) was not read in this batch. The Report to the King refers to the 2013 'payment period'; since 1 January 2025 the operative text refers to the 'behandelingstermijn' (processing period).","For Flie: a public-works site could carry an office note that execution was slowed or suspended for non-payment, with the date of the registered notice; Flie should not decide whether the conditions are met.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 70. An earlier wording may have applied before this date. The transitional rule is unverified: the amending royal decree of 12 August 2024 is not archived. Legal commentary says that the new wording applies to contracts published from 1 January 2025; contracts published earlier may therefore keep the earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-89283e42-d65c-4d71-9a43-efee66967e49

- inputSha256: `13f6ba5462c86635cdc889c14af2ae0d05910f88e3cc6cbaa0a60725d6a1fb72`
- dependencyDigests: `{"lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c": "6a687377386578b95502244f5bae4b2827bc12ac21cb21ca8f0012a41f9172f1"}`
- passages: procurement-execution-rules-2013/p-ff7b03ef762392d0bfadf8bd (context), procurement-execution-rules-2013/p-bf355b96ce2626d94c21c835 (cited), procurement-execution-rules-2013/p-8d82c9f6a3a69ce72bbd158e (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89283e42-d65c-4d71-9a43-efee66967e49","kind":"obligation","title":"Ex officio measures against a defaulting public works contractor (royal decree of 14 January 2013, art. 87): the defaulting contractor stops the works from the day indicated, and works carried out afterwards are acquired by the authority free of charge; where the measures of art. 47 § 2, first paragraph, 2° and 3° are applied, delay fines are imposed at their maximum under art. 86 § 6, and the contractor bears the extra costs of the new manner of execution and the costs of contracting for its account, set at one percent of the original amount of the new contract or contracts, at most EUR 15,000","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Ingeval de werken reeds aangevat zijn, legt de in gebreke gebleven aannemer zijn werken stil vanaf de dag die hem wordt aangeduid."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Alle werken die daarna wordt uitgevoerd, blijven kosteloos verworven door de aanbestedende overheid."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"staat het uitblijven van dit bevel de toepassing van ambtshalve maatregelen niet in de weg."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Ingeval de maatregelen bedoeld in artikel 47,"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"worden toegepast, worden de vertragingsboetes voor hun maximum bedrag opgelegd"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"worden de vertragingsboetes voor hun maximum bedrag opgelegd, overeenkomstig artikel 86,"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"vallen de extra kosten ingevolge de nieuwe wijze van uitvoering ten laste van de in gebreke gebleven aannemer."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Vallen eveneens voor rekening van de in gebreke gebleven aannemer, de kosten van het voor rekening aangaan van de nieuwe opdracht of opdrachten."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"worden deze kosten op"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"percent van de oorspronkelijke aannemingssom van deze opdracht of opdrachten aangerekend, zonder vijftien duizend euro te overschrijden."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor of a public works contract that has defaulted, and the contracting authority taking ex officio measures.","evidenceIds":["e1"]},"action":{"text":"A defaulting contractor whose works have started stops the works from the day indicated to it; all works carried out afterwards remain acquired by the contracting authority free of charge.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where the default is found before the order to start the works is issued, the absence of that order does not prevent ex officio measures (§ 1, first paragraph).","evidenceIds":["e3"]},{"text":"The maximum delay fines and the cost rules of § 2 apply where the ex officio measures of art. 47 § 2, first paragraph, 2° and 3° (performance for the contractor's account) are applied; the references '2° and 3°' are read in the original because the extraction replaces the degree sign.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Delay fines are imposed at their maximum amount in accordance with art. 86 § 6 (the art. 86 rule is recorded in lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c).","evidenceIds":["e4","e6"]},{"text":"Besides penalties, delay fines and demolition costs, the defaulting contractor bears the extra costs of the new manner of execution and the costs of contracting the new contract or contracts for its account, set at one percent of the original amount of the new contract or contracts, at most EUR 15,000, whatever the award procedure.","evidenceIds":["e7","e8","e9","e10"]}],"limitations":["Cited passage: p-bf355b96ce2626d94c21c835 (art. 87). Read but not stated as separate claims: § 1 also provides for an inventory of the works, equipment and materials after the contractor is summoned, lets the authority take any conservation measure and use the contractor's equipment and materials against payment (except on termination), and obliges the contractor to remove what the authority does not keep; § 2 defines the extra costs as the positive difference (VAT included where applicable) between the ex officio works and what the contractor would have charged, and excludes ordered variations within art. 80 § 1, price revisions of art. 38/7 § 1 and new unit prices under arts. 80 § 2 and 81 from that calculation; § 3 lets the authority, after formal notice by report under art. 44 § 2, carry out repairs for the contractor's account during and at the end of the guarantee period.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Quotes cut at bracketed amendment markers and at characters the extraction could not decode ('één percent' is cut to 'percent'; '§ 6' after 'artikel 86,' is cut). The art. 87 § 1 sentence quoted reads 'wordt uitgevoerd' (sic) in the archived text.","For Flie: Flie does not compute delay penalties or ex officio costs; at most the office could record on the project that the authority took ex officio measures, with the dates.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: split from the compound record lk-eb8c6773-e076-444c-ab7a-d7c5725f5732, which an LR5 review (ATOMICITY, MAJOR) found joined independently amendable rules. This successor records art. 87 (ex officio measures); art. 82 (control of works and products) is in lk-f8c4b910-e860-4473-b068-3364aeefa4b9. Quotations and claims come from the original (evidence renumbered); per review B (COVERAGE, MINOR) the § 1 rule that works carried out after the stop date are acquired free of charge, the § 1 rule on default before the start order and the § 2 maximum delay fines were added as claims from the same passage; the original keeps all its evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb8c6773-e076-444c-ab7a-d7c5725f5732","evidenceIds":["e1","e7"],"note":"Atomic successor: the art. 87 ex officio measures and their costs, which the original stated together with art. 82."},{"type":"DEPENDS_ON","target":"lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c","evidenceIds":["e6"],"note":"The maximum delay fines are imposed 'overeenkomstig artikel 86, § 6'; art. 86 is recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e11","e12","e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 87. The limits on scope and derogation in the limitations (arts. 5, 6 and 9 § 4) are given in the wording that applies since 30 June 2017; an earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a

- inputSha256: `22137a2f9b69bae26cb76855bc1be10fbfed86874ec7e373d32ae0689375ed53`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-af86fce8790174f8a89b647a (context), procurement-execution-rules-2013/p-9656dc660c20914187b804f8 (cited), procurement-execution-rules-2013/p-1b2002b20fb1dea971c759f1 (cited), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-f9ccf6a71aa8d888c875406b (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a","kind":"deadline","title":"Public works, contractor's right to demand termination for a late start date (royal decree of 14 January 2013, art. 76 § 3): the contractor may demand termination of the contract when the contracting authority has not set the start date after the 120th or 150th day after conclusion (depending on whether the 60-day or 75-day window applies), by registered or equivalent electronic sending within at most thirty days after notification of the order to start","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"De aannemer heeft het recht de verbreking van de opdracht te eisen wanneer de"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"de aanvangsdatum van de werken niet heeft vastgesteld na het verstrijken van de honderdtwintigste of honderdvijftigste dag na het sluiten van de opdracht"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"aanvragen binnen een termijn van maximum dertig dagen na de betekening van het bevel om de werken aan te vatten."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"naargelang de bovengenoemde respectieve termijnen van zestig of vijfenzeventig dagen op de opdracht van toepassing zijn."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aanvragen"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-1b2002b20fb1dea971c759f1","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor of a public works contract.","evidenceIds":["e1"]},"action":{"text":"May demand termination of the contract by registered or equivalent electronic sending.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The contracting authority has not set the start date after the 120th day (where the 60-day window applies) or the 150th day (where the 75-day window applies) after conclusion of the contract.","evidenceIds":["e2","e4"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e7","e6"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary.","evidenceIds":["e11"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"The request must be made within at most thirty days after notification of the order to start the works.","evidenceIds":["e3"]}],"quantities":[{"text":"120 or 150 days after conclusion; at most thirty days to request termination.","evidenceIds":["e2","e3"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 76 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Related successors of the same split: start date set by the authority lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, contractor starts and continues lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, contractor's termination right lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a. The working-day rules of §§ 4-5 are in lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a.","Whether the contractor may claim compensation in addition to termination is not stated in § 3 and was not researched.","For Flie: no behaviour; Flie does not manage contract termination.","LR5 improvement 2026-12-16: split from the compound record lk-d40665f3-a040-437d-a65b-93d4e8a15f80, which two blind Opus initial reviews (run-lr5-opus-w10-017c-a and -b, package lp-017ce9faa8b3b0a3979222b6) found to bundle separate rules with different actors, triggers or consequences; this record states the contractor's right to demand termination (art. 76 § 3). The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d40665f3-a040-437d-a65b-93d4e8a15f80","evidenceIds":["e1"],"note":"Atomic successor: termination right (art. 76 § 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e16","e17","e12","e13","e14","e15"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 76. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63

- inputSha256: `e8d2752b31cd95af3654291287e98b9c331da79052b68937a00c7532cd8cb314`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-af86fce8790174f8a89b647a (context), procurement-execution-rules-2013/p-9656dc660c20914187b804f8 (cited), procurement-execution-rules-2013/p-1b2002b20fb1dea971c759f1 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63","kind":"obligation","title":"Public works, start and regular continuation of the works (royal decree of 14 January 2013, art. 76 § 2, last paragraph, with § 1): the contractor must start the works on the day notified to it and continue them regularly so that they are fully completed within the contractually agreed execution period, which may cover the whole contract or separate parts or phases","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"De aannemer is verplicht de werken aan te vangen op de dag die hem werd medegedeeld en deze regelmatig voort te zetten zodat zij volledig binnen de contractueel bedongen uitvoeringstermijn zullen voltooid zijn."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"De uitvoeringstermijn kan betrekking hebben op de volledige opdracht. De opdracht kan ook uit verschillende delen of fasen bestaan, ieder met een eigen uitvoeringstermijn en een eigen bedrag."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-9656dc660c20914187b804f8","quote":"Indien de opdracht niet uit delen of fasen bestaat kunnen de opdrachtdocumenten bovendien gedeeltelijke uitvoeringstermijnen bepalen die al dan niet bindend zijn."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor of a public works contract.","evidenceIds":["e1"]},"action":{"text":"Start the works on the notified start date and continue them regularly so that they are fully completed within the contractually agreed execution period.","evidenceIds":["e1"]},"conditions":[{"text":"The execution period may cover the whole contract or separate parts or phases, each with its own period and amount; where there are no parts or phases, the contract documents may set partial periods, binding or not (art. 76 § 1).","evidenceIds":["e2","e3"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e5","e4"]},{"text":"Under art. 9 § 4 the contract documents may derogate from this article only in duly justified cases where the special requirements of the contract make it necessary.","evidenceIds":["e9"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"From the start date notified by the contracting authority until the end of the contractual execution period.","evidenceIds":["e1"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 76 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","Related successors of the same split: start date set by the authority lk-67ef0a0d-0a3b-4915-ab03-220f6da84763, contractor starts and continues lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, contractor's termination right lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a. The working-day rules of §§ 4-5 are in lk-d120a2ad-1e52-490c-8ebf-fb2f7e9ca76a.","Consequences of not starting or not progressing (findings of default, delay fines and ex officio measures under arts. 44 to 50 and 86 to 87) are stated in other propositions and were not restated here.","For Flie: a public-works project could show the notified start date and the planned end of the contractual execution period for planning; Flie must not compute legal deadlines as fact.","LR5 improvement 2026-12-16: split from the compound record lk-d40665f3-a040-437d-a65b-93d4e8a15f80, which two blind Opus initial reviews (run-lr5-opus-w10-017c-a and -b, package lp-017ce9faa8b3b0a3979222b6) found to bundle separate rules with different actors, triggers or consequences; this record states the contractor's duty to start on the notified day and continue regularly (art. 76 § 2, last paragraph, with § 1). The decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text; Report to the King statements are kept only as explanatory limitations. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d40665f3-a040-437d-a65b-93d4e8a15f80","evidenceIds":["e1"],"note":"Atomic successor: contractor starts and continues (art. 76 § 2, last paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14","e15","e10","e11","e12","e13"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 76. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-904f5307-970e-4c49-b906-82299bad5f32

- inputSha256: `70296d7d965837feec2802baf748d34f2d059cc6932456ce11c3b6f697c26ec3`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-66e17f31946a1222499864b0 (context), procurement-execution-rules-2013/p-9cdc9dec807032cd80a633e6 (cited), procurement-execution-rules-2013/p-2a2150d3c6178e08530b5195 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-904f5307-970e-4c49-b906-82299bad5f32","kind":"obligation","title":"Public works, acceptance inspection (royal decree of 14 January 2013, art. 92 § 4, first paragraph): the inspection for provisional or final acceptance takes place in the contractor's presence or after the contractor was duly summoned by registered or equivalent electronic sending at least seven days before the acceptance day","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"geschiedt in aanwezigheid van de aannemer ofwel nadat hij tenminste zeven dagen v"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"de dag van de oplevering behoorlijk bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd opgeroepen."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contracting authority, which carries out the acceptance inspection; the contractor of a public works contract, who is present or summoned.","evidenceIds":["e7","e20"]},"action":{"text":"Carry out the inspection for provisional or final acceptance in the contractor's presence, or after summoning the contractor by registered sending or an electronic sending that equally guarantees the exact date of sending at least seven days before the acceptance day.","evidenceIds":["e7","e20"]},"conditions":[{"text":"Applies to the inspection for both provisional and final acceptance.","evidenceIds":["e7"]},{"text":"Scope (art. 5, first paragraph, with art. 2): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act.","evidenceIds":["e13","e12"]},{"text":"Derogation (art. 9 § 4): art. 92 is not among the provisions art. 9 §§ 1 to 3 shield from derogation, so the contract documents may derogate from it only in duly justified cases where the special requirements of the contract make it necessary; the list of provisions derogated from is stated at the front of the specifications. For contracts covering the financing, design and execution of works, that first-paragraph limit does not apply, but the list must still be given.","evidenceIds":["e17","e18","e19"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e14","e15","e16"]}],"timing":[{"text":"Summons at least seven days before the day of acceptance, unless the contractor is present.","evidenceIds":["e7","e20"]}],"limitations":["Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). Art. 92 was amended by the royal decrees of 22 May 2014 (in force 9 June 2014) and 22 June 2017 (in force 30 June 2017), as the Justel markers in the article show. The transitional provisions of those amending decrees, which decide whether a contract published before their entry into force keeps the earlier text, are in the amending decrees themselves, which are not archived; which version governs such a contract stays unknown. Art. 161 (inserted in 2018) extends only arts. 38/1 and 38/19 to contracts published before 30 June 2017.","Applies only to public contracts within the decree's scope (arts. 5 and 6); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","The quote on the seven-day summons is cut before characters the extraction could not decode (\"vóór\"); the full sentence was read in the passage. Whether the seven days are calendar days and how they are counted was not researched (the decree's general counting rules were not read for this record). The acceptance deadlines are in lk-0f8744dc-b678-4289-b11b-e8234519240f and lk-2ffbee90-16b1-4e18-a033-6a3d95b63b9a.","For Flie: a public-works project could record the date of a summons received; Flie does not send or validate the summons.","LR5 improvement 2026-12-16: split from lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53 (art. 92 §§ 2-4), which two blind Opus final reviews (run-lr5-opus-w10-017c1-fa and -fb, package lp-b178f6e3a90d95c2e3667d5b) found to bundle independently amendable rules with different triggers and actors; this record states the presence or seven-day summons for acceptance inspections. Scope (arts. 5 and 6), the art. 9 § 4 derogation rule (now with its third-paragraph carve-out for financing, design and execution contracts) and the amendment and transition position are carried over; quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-81999e15-c50a-4f95-bb5a-cd8352b8ca53","evidenceIds":["e7"],"note":"Atomic successor: Public works, acceptance inspection (royal decree of 14 January 2013, art. 92 § 4, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e25","e26","e21","e22","e23","e24"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 92. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99445b26-ba82-4e45-94d7-6363a9aea5db

- inputSha256: `d83b24cfb9ec7bce9a192bacae2c715cc8a78665b1096a24116f1b9f5c0228bd`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-65abd6557213ee974f545c60 (context), procurement-execution-rules-2013/p-f6087ee65650b177bea414b4 (cited), procurement-execution-rules-2013/p-66e17f31946a1222499864b0 (context), procurement-execution-rules-2013/p-e2de87bc5f4670101431b50b (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (cited), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99445b26-ba82-4e45-94d7-6363a9aea5db","kind":"obligation","title":"Public works, finds during excavation or demolition (royal decree of 14 January 2013, art. 90, first and second sentences): every find of some importance during excavation or demolition is reported to the contracting authority without delay; pending its decision, and without prejudice to the contractor's right to compensation, the contractor interrupts the works in the immediate vicinity of the find and prohibits all access","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-f6087ee65650b177bea414b4","quote":"Iedere vondst van enig belang tijdens het graaf- of slopingswerk wordt onverwijld ter kennis gebracht van de [1 aanbesteder]1."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-f6087ee65650b177bea414b4","quote":"en zonder afbreuk te doen aan zijn recht op schadevergoeding, onderbreekt de aannemer de uitvoering van de werken in de onmiddellijke omgeving van de vondst en verbiedt elke toegang."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-845bc1b8d414d430e5ebe823","quote":"wet: de wet van 17 juni 2016 inzake overheidsopdrachten;"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-f6087ee65650b177bea414b4","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor of a public works contract within the decree's scope. The first sentence is passive and does not name who reports; the second names the contractor for the interruption.","evidenceIds":["e1","e2"]},"action":{"text":"Report every find of some importance made during excavation or demolition to the contracting authority without delay; pending the authority's decision, interrupt the execution of the works in the immediate vicinity of the find and prohibit all access.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope (art. 5, first paragraph, with art. 2, 1°): the decree governs the execution of public contracts within titles 2 and 3 of the Public Procurement Act of 17 June 2016 and title 2 of the Defence and Security Act; art. 90 is in chapter 3, section 1, on all public works contracts.","evidenceIds":["e6","e5"]},{"text":"Art. 90 is not among the provisions of art. 9 § 1 from which no derogation is allowed, nor among those whose derogation must be expressly reasoned under art. 9 § 4; under art. 9 § 4 the contract documents may derogate from it only in duly justified cases where the special requirements of the contract make it necessary. Art. 90 itself provides no contract-documents exception for reporting or interruption.","evidenceIds":["e10"]}],"exceptions":[{"text":"Not applicable to contracts estimated below EUR 30,000 (art. 5, second paragraph, subject to art. 6 § 5), nor, whatever their value, to the contracts listed in art. 6 § 1 (for example certain negotiated supply contracts, insurance and banking services, mixed companies and appointments of an auditor); provisions that do not apply mandatorily may be made applicable by the contract documents (art. 6 § 5).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Reporting: without delay (onverwijld). Interruption: pending the contracting authority's decision.","evidenceIds":["e1","e2"]}],"limitations":["Cited passage: p-f6087ee65650b177bea414b4 (art. 90, first and second sentences); scope and derogation passages p-845bc1b8d414d430e5ebe823 (art. 2), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-35bfbb6cc2a21ad20599fa07 (art. 9 § 4). Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075) and rq-5e8bf43e356d79506820e3bdcf9e2e23 (P1-074).","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 laying down the general execution rules for public contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). Binding text leads: the Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified; the archived extraction renders some characters (§, °, accented letters) as U+FFFD, so quotes stop before them.","Entry into force and transition: the decree entered into force on 1 July 2013 (Justel). In art. 90 the Justel marker shows that the term 'aanbesteder' was inserted by the royal decree of 22 June 2017, art. 2 (in force 30 June 2017); the rest of the article carries no amendment marker. The transitional provisions of that amending decree, which decide whether a contract published before 30 June 2017 keeps the earlier text, are in the amending decree itself, which is not archived; which version governs such a contract stays unknown.","The interruption is 'without prejudice to his right to compensation' (zonder afbreuk te doen aan zijn recht op schadevergoeding); art. 90 does not itself set the amount or conditions of that compensation, which are not stated here.","The custody of artistic, archaeological, scientific, rare or precious objects (art. 90, third sentence) is a separate rule with its own contract-documents exception, recorded in lk-029d8029-e5cd-45d6-b046-2855cbdad25d; that exception does not apply to reporting or interruption.","The Report to the King on art. 90 (p-bf70c2766a181d1cca752fd0) says the article takes over art. 29 § 2 of the former general contract conditions on finds and the contractor's duty to inform the authority; explanatory only.","Historical only, not an exception in force: the Report to the King on art. 96 (p-496b6325311adb36538eb9cc) described art. 96 as excluding arts. 74, 77, first paragraph, and 90 for a works promotion contract where the promoter owns the land. Art. 96 and the whole section on promotion contracts were repealed by the royal decree of 22 June 2017, art. 46, in force 30 June 2017 (consolidated text, p-b26a2f329443e2173adfe552). Whether a contract published before 30 June 2017 keeps the old text depends on the transitional provisions of that amending decree, which is not archived.","Regional heritage and archaeology rules (for example a duty to report archaeological finds to the regional heritage agency) are separate, were not read here and stay unknown; this record does not say whether they apply in addition.","Applies only to public contracts within the decree's scope; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules and derogations.","For Flie: a worker or site supervisor could flag an unexpected find on a site with a work-order note or photo, which alerts the office to inform the contracting authority and stop nearby work; this would be an optional company feature, off by default for worker screens. Flie does not notify the authority itself.","LR5 improvement 2026-12-16: split from the compound record lk-eb394734-5bf4-44ef-81e8-600e71643919, which two blind Opus final reviews (run-lr5-opus-w10-017c2-fa and -fb, package lp-41b08d747c378a617a37b274) found (ATOMICITY, MAJOR) stored the custody rule of the third sentence as a condition of the reporting duty and attached its contract-documents exception to the whole record. This successor states the reporting and interruption duty for every find of some importance; the decree's scope (arts. 5 and 6), the art. 9 § 4 derogation rule and the amendment and transition position were added from the archived text. Quotations re-checked against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb394734-5bf4-44ef-81e8-600e71643919","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 90, first and second sentences (reporting a find and interrupting nearby works), which the original stated together with the custody rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e15","e16","e11","e12","e13","e14"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 2, 5, 6 and 90. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414

- inputSha256: `ac18b2f9efa00603ae6b8518800e3bd5f400c65b0cd8a1ba66018ebc7f519e40`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-d5ebcb13cda022839d37320e (context), procurement-execution-rules-2013/p-a19d91b355047e065a96d0ef (cited), procurement-execution-rules-2013/p-498d60715a6c08ef5d39cbe2 (context), procurement-execution-rules-2013/p-375cfcf4f68cfc1c25876d90 (context), procurement-execution-rules-2013/p-95335473cd621c8005d0bcc0 (cited), procurement-execution-rules-2013/p-b4a56620e5787abf7e347ac5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414","kind":"financial","title":"Public works and other public contracts, late payment interest (royal decree of 14 January 2013, art. 69, with the Report to the King): when the contractor has met its obligations and the contracting authority's processing period of arts. 95, 127 or 160 passes without payment, the contractor is entitled by law and without notice of default to simple interest per day of delay at the ECB main refinancing rate plus eight percentage points, and to a flat EUR 40 for recovery costs plus reasonable compensation for other recovery costs; the regular invoice counts as the claim for that interest","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"Wanneer de opdrachtnemer zijn contractuele en wettelijke verplichtingen heeft vervuld en de in artikel 95, "},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"bedoelde behandelingstermijn wordt overschreden zonder dat de betaling werd verricht,]3 heeft de opdrachtnemer van rechtswege en zonder ingebrekestelling recht op de betaling van een intrest naar rato van het aantal dagen overschrijding."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"Deze enkelvoudige intrest is hetzij de door de Europese Centrale Bank voor haar meest recente basisherfinancieringstransacties toegepaste intrestvoet"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"De bedoelde intrestvoet wordt vermeerderd met acht procent."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"heeft de opdrachtnemer van rechtswege en zonder ingebrekestelling recht op de betaling van een forfaitaire vergoeding van veertig euro voor invorderingskosten."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"Naast dit forfaitaire bedrag kan de opdrachtnemer voor dezelfde opdrachten aanspraak maken op een redelijke schadeloosstelling voor alle andere invorderingskosten die ontstaan zijn door de laattijdige betaling."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"geldt in voorkomend geval als schuldvordering voor de betaling van de in paragraaf 1 bedoelde intrest en de in paragraaf 2 bedoelde invorderingskosten, maar heeft geen invloed op het tijdstip waarop de intrest begint te lopen."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"De in de eerste paragraaf bedoelde intrest wordt berekend op basis van het in het eerste lid bedoelde bedrag exclusief de belasting over de toegevoegde waarde."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"De bepalingen van dit artikel zijn niet van toepassing op de betalingen die betrekking hebben op schadevergoedingen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-95335473cd621c8005d0bcc0","quote":"De opdrachtnemer heeft recht op deze verwijlintresten zonder ingebrekestelling. Bijgevolg dient de aanbestedende overheid die te berekenen en ze hem automatisch te storten."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-95335473cd621c8005d0bcc0","quote":"Het gaat nochtans wel degelijk om een jaarlijkse rentevoet die periodiek wordt aangepast en van toepassing is op de periode waarvoor een betalingsachterstand wordt vastgesteld."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-95335473cd621c8005d0bcc0","quote":"de einddatum van de vertragingstermijn die in aanmerking wordt genomen voor de berekening van de intrest, overeenstemt met de dag waarop de verschuldigde bedragen werkelijk op de rekening, waarop de betaling moet gebeuren, worden gestort."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-a19d91b355047e065a96d0ef","quote":"<KB 2024-08-12/15, art. 6, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contractor (opdrachtnemer) of a public contract, against the contracting authority.","evidenceIds":["e1","e2"]},"action":{"text":"Is entitled, by law and without notice of default, to simple late-payment interest per day by which the processing period is exceeded and to a flat EUR 40 recovery fee, plus reasonable compensation for other recovery costs; according to the Report to the King the authority must calculate and pay the interest automatically.","evidenceIds":["e2","e5","e6","e10"]},"conditions":[{"text":"The contractor has fulfilled its contractual and legal obligations and the processing period of art. 95 (works), 127 (supplies) or 160 (services) has passed without payment.","evidenceIds":["e1","e2"]},{"text":"The regular invoice or claim submitted under arts. 95, 127, 141 or 160 serves as the claim for the interest and recovery costs but does not change when interest starts to run.","evidenceIds":["e7"]}],"exceptions":[{"text":"Not applicable to payments of damages.","evidenceIds":["e9"]},{"text":"Interest is calculated on the amount excluding VAT (the operative text adds a case where VAT is included when the authority is not a public-law body within VAT Code art. 6).","evidenceIds":["e8"]}],"timing":[{"text":"Interest runs per day from the end of the processing period; according to the Report to the King it ends on the day the amount is actually credited to the payment account.","evidenceIds":["e2","e12"]}],"quantities":[{"text":"Rate: the ECB rate for its most recent main refinancing operations (or the marginal rate of variable-rate tenders) plus eight percentage points; the Report explains it is an annual rate adjusted periodically.","evidenceIds":["e3","e4","e11"]},{"text":"Flat recovery fee: EUR 40.","evidenceIds":["e5"]}],"limitations":["Research packages rq-9a2ca00b7895b89951498d702edf3df4 (P1-075; assigned passage p-95335473cd621c8005d0bcc0, Report to the King) and rq-417718a736298188739fce89596fa219 (P1-074; operative article p-a19d91b355047e065a96d0ef). P1-074 proposed arts. 66, 67, 69, 70 and 95 together in lk-cc0ed7d1-9e0c-4b33-a413-0213d82625e7; on 2026-12-09 that bundle was split so that each article is stated once: art. 69 is stated here.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions, and under art. 6 § 4 art. 69 does not apply to contracts placed by public enterprises in the special sectors). The contract documents may not derogate from art. 69 (art. 9 § 1, 2°), and under art. 9 § 3 a clause or practice that excludes late-payment interest is manifestly unfair and counts as unwritten. Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The Report to the King describes the 2013 version (rate plus 8%, removal of the EUR 5 minimum for contracts concluded from 16 March 2013); paragraphs 1 and 3/1 were amended in 2014, 2017 and with effect from 1 January 2025. The half-yearly rate published by the Minister of Finance in the Belgian Official Gazette was not looked up.","Related general rule for transactions between undertakings and public authorities: Late Payment Act 2002 (see lk-4a49a5a7).","For Flie: Flie is not an accounting package. If public-works invoices or claims are ever tracked in Flie, the office could see the processing-period end and the days overdue; computing the legal interest needs the published rate and stays a display aid.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 69. An earlier wording may have applied before this date. The transitional rule is unverified: the amending royal decree of 12 August 2024 is not archived. Legal commentary says that the new wording applies to contracts published from 1 January 2025; contracts published earlier may therefore keep the earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736

- inputSha256: `c9cb0b4ae085b48efdcdc9298b7e2e60cc8ad9cc9dd82d62379ce4e2fcdadabf`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-545e12fb15b9e17ee372b01b (context), procurement-execution-rules-2013/p-1c0c21fba332112d6ec2898a (cited), procurement-execution-rules-2013/p-225c89d741b8e0b6d291bb9c (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736","kind":"obligation","title":"Public contracts, supervision and the contractor's cooperation (royal decree of 14 January 2013, art. 39): the contracting authority or entity may have the preparation or performance of the services supervised or checked everywhere by all appropriate means; the contractor must give the authority's representatives all necessary information and facilities for their task, and cannot rely on that supervision or check to be released from liability where the performance is later refused for a defect","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"overal toezicht laten houden of controle laten uitvoeren op de voorbereiding of de uitvoering van de prestaties."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"De opdrachtnemer is verplicht alle noodzakelijke inlichtingen en faciliteiten aan de gemachtigden van de"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"te verstrekken voor het vervullen van hun taak."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"niet beroepen om van zijn aansprakelijkheid te worden ontheven wanneer de prestaties"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"gebrek naderhand zouden worden geweigerd."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"kan met alle ge"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-1c0c21fba332112d6ec2898a","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor performing a public contract within the decree, towards the representatives (gemachtigden) of the contracting authority or entity.","evidenceIds":["e2","e3"]},"action":{"text":"Gives the aanbesteder's representatives all necessary information and facilities to carry out their supervision and checks.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The aanbesteder may have the preparation or performance supervised or checked everywhere, by all appropriate means; the duty applies to its representatives carrying out that task.","evidenceIds":["e6","e1"]},{"text":"Scope: a public contract whose performance the decree governs, i.e. a contract within titles 2 and 3 of the Public Procurement Act of 17 June 2016 or title 2 of the Defence and Security Act (art. 5, first paragraph), estimated at EUR 30,000 or more (art. 5, second paragraph, without prejudice to art. 6 § 5), and not one of the contracts art. 6 § 1 excludes whatever their value (for example certain negotiated supply contracts, insurance and banking services, social and other specific services of annex III of the Act, contracts for a company auditor).","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"Supervision or a check by the aanbesteder does not release the contractor from liability where the performance is later refused because of a defect.","evidenceIds":["e4","e5"]},{"text":"The contract documents may derogate from art. 39 only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); for contracts covering financing, design and execution of works together that paragraph does not apply and other derogation rules of art. 9 § 4 govern.","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree entered into force on 1 July 2013; the word 'aanbesteder' in art. 39 was substituted by the royal decree of 22 June 2017, art. 2, in force 30 June 2017 according to the Justel annotation.","evidenceIds":["e8","e7"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Passages: p-1c0c21fba332112d6ec2898a (art. 39), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-35bfbb6cc2a21ad20599fa07 (art. 9 § 4).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Amendments after 16 September 2024 and force on 16 December 2026 were not verified.","The words 'geëigende middelen' and 'één of ander gebrek' are garbled in the extraction, so the quotes stop before or start after them. The designation of the leading official (art. 11) is the separate record lk-d40bb35a-dff5-481c-ba8f-6911a3b7ed0e.","Private works for private clients are outside the decree; the contract documents of a specific contract must be read for the applicable rules.","For Flie: time and site records Flie holds may be information the contractor provides on request, chosen by the company; Flie never sends them to an authority itself.","LR5 improvement 2026-12-16: split from the compound record lk-b49a7243-381b-4893-a43b-523055cc0a17, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined art. 11 (designation of the leading official) and art. 39 (supervision and the contractor's duty to cooperate), rules with different actors and consequences; this record states only art. 39, with complete quotations for the supervision power and the liability rule. It adds the decree's scope (arts. 5 and 6) and the art. 9 § 4 derogation rule. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b49a7243-381b-4893-a43b-523055cc0a17","evidenceIds":["e2"],"note":"Atomic successor: art. 39 (supervision, the contractor's duty to cooperate and liability)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e17","e18","e14","e15","e16"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 5, 6 and 39. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2b90934-7f67-4fc1-af51-888404f3636d

- inputSha256: `a17ec7b3286a3c2fd20d93d79e0466501a733e9c8b9954baed4ed4f7a9c7d70f`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-c47c54acaac189ebdb465ee6 (context), procurement-execution-rules-2013/p-15d3b25029a75c6db3342d78 (cited), procurement-execution-rules-2013/p-b6d2ee892029821a5abe586c (context), procurement-execution-rules-2013/p-9cdc9dec807032cd80a633e6 (context), procurement-execution-rules-2013/p-2a2150d3c6178e08530b5195 (cited), procurement-execution-rules-2013/p-2aeb1a2342c857e66d1a1ae1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2b90934-7f67-4fc1-af51-888404f3636d","kind":"deadline","title":"Release of the performance bond in public works contracts (royal decree of 14 January 2013, arts. 33 and 93, art. 33 wording in force from 1 November 2023): once the authority accepts the provisional and/or final acceptance, the bond is released in half or in full, even without the contractor's request; with two acceptances it is released in halves (after provisional acceptance of the whole contract and after final acceptance), with a single acceptance at once; the authority grants release within fifteen days after acceptance, failing which the contractor is entitled to interest or to the costs of keeping the guarantee","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"binnen vijftien dagen na de voorlopige en/of definitieve oplevering"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-2a2150d3c6178e08530b5195","quote":"Ingeval van twee opleveringen, een voorlopige en een definitieve, wordt de borgtocht bij helften vrijgegeven"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-2a2150d3c6178e08530b5195","quote":"Wanneer slechts in"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"Na deze termijn heeft de opdrachtnemer recht op de betaling :"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-2a2150d3c6178e08530b5195","quote":"gebeurt de vrijgave ineens na die oplevering."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-2a2150d3c6178e08530b5195","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contracting authorities releasing the bond (with the contractor as the party entitled).","evidenceIds":["e1","e2"]},"action":{"text":"Release the bond in halves or at once after acceptance, within fifteen days, even without a request.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"Only where a bond is required under art. 25. For works with two acceptances (provisional and final) the bond is released in halves, after deduction of sums the contractor may owe the authority; where only one acceptance is provided, it is released at once after that acceptance (art. 93).","evidenceIds":["e3","e4","e7"]}],"timing":[{"text":"Release within fifteen days after the provisional and/or final acceptance, even without a request; after that period the contractor is entitled to interest (cash or public funds) or to the costs of keeping the guarantee (joint or bank or insurance guarantee).","evidenceIds":["e1","e2","e5"]},{"text":"The wording of art. 33 quoted here is in force from 1 November 2023.","evidenceIds":["e6"]}],"limitations":["Cited passages: p-15d3b25029a75c6db3342d78 (art. 33), p-2a2150d3c6178e08530b5195 (art. 93).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions); private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Art. 25 § 7 (p-9ca93f640e61b6bc56d8c66e) applies arts. 26 to 33 only where a bond is lodged under art. 25; the bond's existence and amount are recorded in lk-3792370f-a909-479b-944b-48d70475cc11.","Art. 33 refers to arts. 93, 133, 144 and 158; only art. 93 (works) is stated here. Release of the bond in supply contracts (art. 133) is in lk-50b47910-4b7d-4ee9-8c03-9401cca4a703; arts. 144 and 158 were not read for this record.","Read but not stated as claims: the interest is calculated under art. 69 § 1, less interest paid by the Deposit and Consignment Office, and the request for return counts as the claim for that interest (art. 33, 1°).","For Flie: no behaviour; Flie computes no bond amount or deadline and never claims a contract obligation is met.","LR5 improvement 2026-12-11 (run-lr5-opus-i92): split from the compound record lk-ca8b333f-6c96-4f49-a2fd-39cd14157d57, which an LR5 review (ATOMICITY, MAJOR) found joined six bond rules with different actors, triggers and amendment histories. This successor records arts. 33 and 93 (release and interest after fifteen days); art. 25 (amount, rounding, no-bond option and EUR 50,000 floor) is in lk-3792370f-a909-479b-944b-48d70475cc11; art. 27 (lodging period, suspension, forms and proof) is in lk-aa55cdc8-351d-44e2-88aa-3670dc8c5c6a; art. 29 (failure to lodge and top-up) is in lk-f990fcd3-792d-464e-ae84-a90b68652361; art. 32 (carry-over to extensions) is in lk-8bab39b4-b275-43b3-b043-994f9dcd47a2; art. 33/1 (bond fields in the award-notice form) is in lk-da3600f2-ff39-4367-9f84-ff56ec639f55. Quotations and claims come from the original (evidence renumbered); the art. 33 amendment note and the complete art. 93 single-acceptance sentence were added verbatim from the same passages; the original keeps all its evidence and history.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ca8b333f-6c96-4f49-a2fd-39cd14157d57","evidenceIds":["e1","e3"],"note":"Atomic successor: arts. 33 and 93 (release and interest after fifteen days), which the original stated together with five other bond rules."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-11-01","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 33, Art. 93. An earlier wording may have applied before this date. The transitional rule is unverified: the amending royal decree of 4 September 2023 is not archived. Legal commentary says that the new rules apply to contracts published from 1 November 2023; contracts published earlier may therefore keep the earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a

- inputSha256: `213d4583c9f45a0fac38a6352c4a9cc15d5d09f0df53f2ef42648a2ba11d08a1`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-ff7b03ef762392d0bfadf8bd (context), procurement-execution-rules-2013/p-bf355b96ce2626d94c21c835 (cited), procurement-execution-rules-2013/p-8d82c9f6a3a69ce72bbd158e (cited), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context), procurement-execution-rules-2013/p-f6087ee65650b177bea414b4 (context), procurement-execution-rules-2013/p-66e17f31946a1222499864b0 (cited), procurement-execution-rules-2013/p-9cdc9dec807032cd80a633e6 (cited), procurement-execution-rules-2013/p-2a2150d3c6178e08530b5195 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-133932760616fa7b1e1c925c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 1, second sentence: during the guarantee period the contractor of a public works contract carries out on the work, as required, all works and repairs needed to keep it in good condition or good working order; if it fails, the contracting authority may, after formal notice by report, carry them out at the contractor's expense (art. 87 § 3)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-bf355b96ce2626d94c21c835","quote":"Wanneer de aannemer gedurende de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 1, niet nakomt, kan de [2 aanbesteder]2, na ingebrekestelling bij proces-verbaal overeenkomstig artikel 44, § 2, de herstellings- en verbouwingswerken voor rekening van de in gebreke gestelde aannemer uitvoeren of doen uitvoeren."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-66e17f31946a1222499864b0","quote":"Door de voorlopige oplevering beschikt de [1 aanbesteder]1 over heel het door de aannemer uitgevoerde bouwwerk."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-66e17f31946a1222499864b0","quote":"Zodra de [1 aanbesteder]1 het bouwwerk geheel of gedeeltelijk in bezit heeft genomen, is de aannemer evenwel niet meer verplicht de aan het gebruik te wijten beschadigingen te herstellen."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-9cdc9dec807032cd80a633e6","quote":"De waarborgtermijn gaat in op de datum van de voorlopige oplevering. Indien de opdrachtdocumenten geen waarborgtermijn vooropstellen, wordt hij op"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-8d82c9f6a3a69ce72bbd158e","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"2° [4 ...]4"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope; the contracting authority for the remedy.","evidenceIds":["e1","e2","e3"]},"action":{"text":"During the guarantee period, carries out on the work, as required, all works and repairs needed to keep it in good condition or good working order.","evidenceIds":["e1"]},"conditions":[{"text":"If the contractor does not meet this duty, the contracting authority may, after formal notice by report under art. 44 § 2, carry out or have carried out the repair and alteration works for the account of the defaulting contractor (art. 87 § 3).","evidenceIds":["e2"]},{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); a derogation from art. 84 must be expressly justified in the specifications, failing which it is deemed unwritten, unless the contract is signed by the parties (art. 9 § 4, second paragraph). These two paragraphs do not apply to contracts covering the financing, the design and the execution of works (and any related services): for those, derogation from mandatory provisions other than art. 9 §§ 2 and 3 is allowed subject only to the fourth paragraph: for all contracts the list of provisions derogated from is stated expressly at the start of the specifications (art. 9 § 4, third and fourth paragraphs).","evidenceIds":["e6","e7","e12","e13"]}],"exceptions":[{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]},{"text":"The duty does not cover damage due to use: by provisional acceptance the contracting authority disposes of the whole work (art. 91, first paragraph), and once it has taken possession of the work in whole or in part the contractor is no longer obliged to repair damage due to use (art. 91, last paragraph). After provisional acceptance the contractor is also not liable for damage that is not its fault (art. 84 § 1, third sentence; stated as a separate record in lk-c2c33183-2a12-491e-8159-27e42899f26f).","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"During the guarantee period, which starts on the date of provisional acceptance and, if the contract documents set no guarantee period, lasts one year (art. 92 § 2, last paragraph); it ends with final acceptance (art. 92 § 3).","evidenceIds":["e1","e11"]}],"limitations":["The guarantee period set in the contract documents of a specific tender may differ from the one-year default of art. 92 § 2; the contract documents must be read for the period and the rules that actually apply.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Some quotes were cut short where an earlier extraction had decoded characters wrongly. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","LR5 improvement 2026-12-16: split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which two blind Opus initial reviews (run-lr5-opus-w7-a55c-a and -b, package lp-a55c4221f12de617be2c7543) found combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 1, second sentence (upkeep and repairs during the guarantee period). Quotations re-checked against the archived text; the art. 5-6 scope and the art. 9 derogation rules are recorded. The original keeps its text and history.","LR5 improvement 2026-12-16: after two blind Opus final reviews (run-lr5-opus-w7-a55c2-fin-a and -b, package lp-3ea95fe80459b461b5576d04) added the art. 91 exception for damage due to use after possession or provisional acceptance and the art. 84 § 1 third-sentence limit; stated the guarantee period start and one-year default from art. 92 § 2; added the art. 9 § 4 third-paragraph rule for financing-design-execution contracts; corrected the art. 9 § 4 paragraph numbers (express justification and the signed-contract exemption are in the second paragraph, checked against the paragraph breaks of the archived HTML); and dropped the stale Civil Code repeal mention from the split note, as this record does not refer to the Civil Code.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 1, second sentence (upkeep and repairs during the guarantee period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e18","e19","e20","e14","e15","e16","e17"],"note":"Start of the rule as this record states it. The quoted text of art. 9 § 4 dates from 30 June 2017 (Justel marker 3); since 28 April 2018, when point 2° was deleted (marker 4), an agreement signed by the parties is the only listed case in which a missing justification does not void the derogation. The archive shows no later marker for the quoted parts of arts. 5, 6, 84, 87, 91 and 92. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 28 April 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee

- inputSha256: `a349c5e8c89ffde75eb20ab482199f748aef6b1bddb84b4b5b5b1f650107a499`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-b6d2ee892029821a5abe586c (context), procurement-execution-rules-2013/p-d1c98377efcde7b8b373d0af (cited), procurement-execution-rules-2013/p-6882f87e78dc4abd2e38dfdd (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee","kind":"obligation","title":"Public contracts, conformity and rules of the art (royal decree of 14 January 2013, art. 34): the works, supplies and services must conform in all respects to the contract documents and, even where the contract documents contain no technical specifications, meet the rules of the art (regels van de kunst) on all points","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-d1c98377efcde7b8b373d0af","quote":"De werken, leveringen en diensten dienen in alle opzichten overeen te stemmen met de opdrachtdocumenten."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-d1c98377efcde7b8b373d0af","quote":"Zelfs bij ontstentenis van technische specificaties in de opdrachtdocumenten, voldoen ze op alle punten aan de regels van de kunst."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-d1c98377efcde7b8b373d0af","quote":"KB 2014-02-07/10, art. 69, 002; Inwerkingtreding : 03-03-2014"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"The contractor performing a public contract within the decree (the article is worded on the works, supplies and services themselves).","evidenceIds":["e1"]},"action":{"text":"Performs works, supplies and services that conform in all respects to the contract documents and meet the rules of the art on all points, even without technical specifications.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: a public contract whose performance the decree governs, i.e. a contract within titles 2 and 3 of the Public Procurement Act of 17 June 2016 or title 2 of the Defence and Security Act (art. 5, first paragraph), estimated at EUR 30,000 or more (art. 5, second paragraph, without prejudice to art. 6 § 5), and not one of the contracts art. 6 § 1 excludes whatever their value (for example certain negotiated supply contracts, insurance and banking services, social and other specific services of annex III of the Act, contracts for a company auditor).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"The contract documents may derogate from art. 34 only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); for contracts covering financing, design and execution of works together that paragraph does not apply and other derogation rules of art. 9 § 4 govern.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The decree entered into force on 1 July 2013; art. 34 was last amended by the royal decree of 7 February 2014, art. 69 (later paragraphs repealed), in force 3 March 2014 according to the Justel annotation.","evidenceIds":["e4","e3"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Passages: p-d1c98377efcde7b8b373d0af (art. 34), p-13520a31e0b7068cdf33235a (art. 5), p-f883e0991051e43ee029f500 (art. 6), p-35bfbb6cc2a21ad20599fa07 (art. 9 § 4).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes stop before them. Amendments after 16 September 2024 and force on 16 December 2026 were not verified.","Art. 36 (detail and working drawings) is split into separate records: lk-1fa2bbbd-860f-4a95-aac7-b4b9b1feff37 (drawings at the contractor's cost), lk-c091fe34-8b56-4425-ba43-e0c627bd164d (approval periods and extension) and lk-0ad56766-33fe-40e8-a5c9-000774b39f0f (reproduction ban). What the rules of the art require in a given trade is not stated in the decree.","Private works for private clients are outside the decree; the contract documents of a specific contract must be read for the applicable rules.","For Flie: no behaviour; drawings are outside Flie's scope beyond work-order attachments the company chooses to keep.","LR5 improvement 2026-12-16: split from the compound record lk-3f45e2c8-7f0b-4aef-86c2-b22cda5a9aef, which two blind Opus initial reviews (run-lr5-opus-w10-3952-a and -b, package lp-39527d3e18ec24aaaafe1b52) found joined art. 34 (conformity) with the separate rules of art. 36 (drawings at the contractor's cost, the authority's approval periods and the reproduction ban); this record states only art. 34. It adds the decree's scope (arts. 5 and 6) and the art. 9 § 4 derogation rule. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3f45e2c8-7f0b-4aef-86c2-b22cda5a9aef","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 34 (conformity with the contract documents and the rules of the art)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e13","e14","e10","e11","e12"],"note":"Start of the wording quoted in this record: art. 9 § 4 has it since 30 June 2017 (Justel marker 3), and the archive shows no later marker for the quoted parts of arts. 5, 6 and 34. The change of art. 9 on 1 January 2025 (marker 5) covers only §§ 2, 3 and 3/1, which this record does not quote. An earlier wording may have applied before 30 June 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8333f01-10dd-4800-859e-9ecf77fd8965

- inputSha256: `fadb8c33c607688ad667576cdf4cf0770438a49fab0840e6cad1306bd921c4ce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-5c69255d59a4c361b4c4bcc3 (context), flemish-energy-decree-2010/p-b8eba2b4a4bbfa5b893cef2d (cited), flemish-energy-decree-2010/p-10b543eb2f4ecf0c07a452cf (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (context), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-ca9e93dbb0185c209259ccfd (context), flemish-energy-decree-2010/p-f002a876d900b5412126e615 (cited), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-984e6a627fe6078fd2c7cdb9 (context), flemish-energy-decree-2010/p-6df54e1ef4e62e035f3994f9 (cited), flemish-energy-decree-2010/p-3f13b4b8c5dfe2314ce6ddf2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8333f01-10dd-4800-859e-9ecf77fd8965","kind":"obligation","title":"Flemish Energiebesluit art. 9.2.8/1, § 1, first and second paragraphs: an owner who creates or transfers a building right (opstalrecht) or long lease (erfpacht) on a non-residential building or non-residential building unit must have a non-residential EPC, at the latest at the first advertising or, without advertising, before the private deed or else the authentic deed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;\nf) ...;\ng) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;\nh) elektriciteitscabines;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-6df54e1ef4e62e035f3994f9","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;"}],"actor":{"text":"Owner creating or transferring superficies or emphyteusis over a non-residential building or unit","evidenceIds":["e1"]},"action":{"text":"Have an energy performance certificate for non-residential buildings (EPC NR) and make sure it is available in time.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The object is a non-residential building or a non-residential building unit; art. 9.2.8/1 names both.","evidenceIds":["e1"]},{"text":"A non-residential building (niet-residentieel gebouw) is a building with a non-residential main use that is not one of the excluded buildings listed under the exceptions (Energy Decree of 8 May 2009, art. 1.1.3, 92°/1/0/1). Art. 1.1.1, § 1, of the Energiebesluit applies the definitions of the decree. For title IX a building is a whole building, or a part designed or adapted for separate use, for which energy is used to reach a specific indoor temperature (art. 1.1.1, § 2, 44°, a).","evidenceIds":["e8","e9","e10","e12"]},{"text":"For a non-residential unit (niet-residentiële eenheid), art. 1.1.1, § 2, 72°/0/1, requires a building unit with a non-residential main use that is not one of the excluded units listed under the exceptions. If a unit has parts with different uses, the main use is industry when the industrial parts take more than 70% of the useful floor area; otherwise it is the use other than industry with the largest useful floor area, and non-residential if no largest area can be determined (art. 1.1.1, § 2, 47°/2/1). Every non-residential building unit is regarded as climate-conditioned (art. 9.2.6, § 2).","evidenceIds":["e14","e21","e13"]},{"text":"The certificate relates to one non-residential building unit (art. 9.2.6, § 2) and concerns an existing building or unit (art. 1.1.1, § 2, 36°).","evidenceIds":["e16","e15"]}],"exceptions":[{"text":"Excluded from the term non-residential building (Energy Decree art. 1.1.3, 92°/1/0/1): stand-alone buildings with a total useful floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings used for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods (art. 1.1.3, 68°/1/0); workshops (werkplaatsen); buildings of a farm not meant for housing; electricity cabins.","evidenceIds":["e9","e10","e11"]},{"text":"Excluded from the term non-residential unit (Energiebesluit art. 1.1.1, § 2, 72°/0/1): units in temporary buildings in principle used for no longer than two years; units used for worship and religious activities; workshops (werkplaatsen); industrial building units; units of an agricultural building not meant for housing; electricity cabins. This list has no 50 m² limit.","evidenceIds":["e14"]},{"text":"Alternative certificate, not an exemption: for a small non-residential unit an EPC for small non-residential buildings can be drawn up, by derogation from arts. 9.2.6 to 9.2.6/1 (art. 9.2.7/1, § 1). A small unit has a useful floor area of at most 500 m², and the contiguous whole of non-residential building units in the same building to which it belongs has at most 1000 m² and contains no non-residential unit above 500 m² (art. 1.1.1, § 2, 60°/1). No text read says that this certificate also meets art. 9.2.8/1 (see limitations).","evidenceIds":["e17","e18"]},{"text":"Art. 9.2.10: by way of derogation from art. 9.2.8/1, § 1, first paragraph, the owner or holder of a real right of a non-residential building or unit who already has a valid EPC at construction covering the whole building or the whole non-residential unit may use that certificate to meet the obligations of art. 9.2.8/1, § 1, second and third paragraphs, § 2 and § 3.","evidenceIds":["e2"]},{"text":"Art. 9.2.10/0, first paragraph: the obligation does not apply to authentic deeds with declaratory effect.","evidenceIds":["e3"]},{"text":"Art. 9.2.10/0, second paragraph: the split of a legal person, or its merger with or takeover by another legal person, does not give rise to the obligation for the buildings of those legal persons.","evidenceIds":["e4"]}],"timing":[{"text":"The certificate must be available: where the right is advertised, at the latest at the first publication of the advertisement; where it is not advertised, at the latest before the private deed is concluded or, if there is no private deed, before the authentic deed is executed (art. 9.2.8/1, § 1, second paragraph).","evidenceIds":["e5","e6","e7"]},{"text":"The EPC for non-residential buildings is valid for five years from the date it was drawn up (art. 9.2.6, § 4); the EPC for small non-residential buildings for ten years (art. 9.2.7/1, § 4). For both, the remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e19","e20"]}],"limitations":["Publisher version 1483084, recorded period 2023-09-07T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","LR5 improvement 2026-12-17: added the derogations of arts. 9.2.10 (EPC at construction, version 1483087) and 9.2.10/0 (declaratory authentic deeds; split, merger or takeover of legal persons, version 1483088), both from 7 September 2023 with no future version, and the availability timing of § 1, second paragraph. Art. 9.2.8/1 (version 1483084 from 7 September 2023) has no future version and is not amended by the Government decree of 29 May 2026. UNKNOWN: art. 9.2.10/1 lets the minister set, per building type, the date from which an EPC must be available for arts. 9.2.8 and 9.2.9 only; the archived text does not say whether such a date also governs art. 9.2.8/1, and no ministerial determination is archived. UNKNOWN: whether an EPC for small non-residential buildings (art. 9.2.7/1) meets this duty for a small non-residential unit is not stated in art. 9.2.8/1. The duties of § 1, third and fourth paragraphs (producing and handing over the certificate), § 2 and § 3 are separate rules. The earlier formal review no longer binds the changed record and was cleared.","Which definition governs: art. 9.2.8/1 speaks of a 'niet-residentieel gebouw' (the term of the Energy Decree) and a 'niet-residentiële gebouweenheid'. The defined term of the Energiebesluit is 'niet-residentiële eenheid', itself described as a building unit with a non-residential main use; reading the two as the same is an interpretation. The two lists of exclusions differ: only the decree has the 50 m² limit.","UNKNOWN: how the duty works for a building that also contains workshops or industrial units. The texts read do not define 'werkplaats', and the 70% rule is written for a building unit, not for a building.","UNKNOWN: art. 9.2.8/1, § 1, names only the owner (eigenaar), while arts. 9.2.9 and 9.2.10 also name the holder of a real right. Whether the holder of a building right or long lease who transfers that right to someone else is bound is not stated.","The expropriation exception of art. 9.2.8, § 4, refers only to §§ 1 to 3 of art. 9.2.8 and is not repeated in art. 9.2.8/1.","Independently of a transaction, large non-residential units have had to hold a valid EPC NR continuously since 1 January 2024, 2025 or 2026, depending on the user and floor area (art. 9.2.6/2, p-5c69255d59a4c361b4c4bcc3). That duty, with its own demolition exception, is not part of this record.","The definitions of art. 1.1.1 of the Energiebesluit are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for them. The definitions of the Energy Decree are cited from the version from 13 August 2026, archived without an end date; earlier versions were not compared.","LR5 improvement 2026-12-24: the title now names the two rights and the timing instead of 'real rights' in general; the definitions of non-residential building and unit with their exclusions, the main-use rule, the small-unit certificate and the validity periods were added, together with the open points on the actor and on mixed buildings."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.3 of the Energy Decree, the latest version start among the quoted passages. Art. 9.2.8/1 itself is archived from 7 September 2023. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 1.1.1 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2001-01-25 p-6b45302ac7ae0b5313aa89e7 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
§ 2. Wanneer het bouwwerk voor professioneel (, winstgevend,) of commercieel gebruik bestemd is, is de
opdrachtgever ertoe gehouden : <KB 2005-01-19/31, art. 33, 004; Inwerkingtreding : 27-01-2005>
1° bij de toepassing van (de artikelen 4octies of 13), de bepalingen van het veiligheids- en gezondheidsplan die
op hem, in de hoedanigheid van opdrachtgever, van toepassing zijn, na te leven; <KB 2005-01-19/31, art. 33,
004; Inwerkingtreding : 27-01-2005>
2° erover te waken dat de aannemer de nodige informatie ontvangt met betrekking tot de risico's inzake het
welzijn van de betrokken personen op de plaats waar de werken worden uitgevoerd;
3° indien de werken in een inrichting van een werkgever worden uitgevoerd, erover te waken dat de activiteiten
op de plaats van uitvoering van de werken worden gecoördineerd en dat met de aannemer wordt samengewerkt
bij de uitvoering van de maatregelen inzake veiligheid en gezondheid van de personen betrokken bij het uitvoeren
van de werken;
4° in de andere dan de onder 3° bedoelde gevallen, de activiteiten op de plaats van uitvoering van de werken te
coördineren en met de aannemer samen te werken bij de uitvoering van de maatregelen inzake veiligheid en
gezondheid van de personen betrokken bij het uitvoeren van de werken.
Pagina 14 van 37 Copyright Belgisch S taatsblad 18-04-2023
```

### royal-decree-2001-01-25 p-29476fafd3f85bfec811bf57 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
§ 3. De aannemer is ertoe gehouden :
1° bij toepassing van § 2, aan de opdrachtgever de nodige informatie te verstrekken over de risico's eigen aan
die werken;
2° zijn medewerking te verlenen aan de coördinatie en samenwerking bedoeld in § 2, 3° en 4°.
```

### royal-decree-2001-01-25 p-9f3653943dfd66a9d9aa70fe (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
§ 4. Bij de toepassing van § 2, 3°, is de werkgever, in wiens inrichting de werken worden verricht, ertoe
gehouden zijn medewerking te verlenen aan de coördinatie en samenwerking.
```

### royal-decree-2001-01-25 p-b27006bf5fe25ee48ff5b273 (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
Art. 42. § 1. Bij de toepassing van (de artikelen 4octies of 13) is de opdrachtgever ertoe gehouden een
exemplaar van het veiligheids- en gezondheidsplan aan de aannemer over te maken. <KB 2005-01-19/31, art.
33, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-a2bab809481e2feeaeecc42e (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
Art. 40. De coördinator-verwezenlijking zit de coördinatiestructuur voor.
Hij roept ze samen op eigen initiatief of op het gemotiveerd verzoek van een lid of van de met het toezicht
belaste ambtenaar.
Afdeling V. - Bouwplaatsen waar de werken door één enkele aannemer worden uitgevoerd.
```

### royal-decree-2001-01-25 p-a7ed52e1eba652d83769d8a4 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
Art. 41. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar de
werken worden uitgevoerd door één enkele aannemer.
```

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
§ 2. Dit besluit is niet van toepassing op :
1° de boor- en winningswerkzaamheden in de winningsindustrieën;
2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties
en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken
Pagina 3 van 37 Copyright Belgisch S taatsblad 18-04-2023
die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;
3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de
opdrachtgever werknemers tewerkstelt.
De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°.
```

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (context by lk-1f3599a1-759a-4db5-8c58-3f92d3387bbe)

```text
Art. 3. Voor de toepassing van dit besluit, wordt verstaan onder :
1° "wet" : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk;
2° "tussenkomende partij" : elke persoon bedoeld in artikel 14 van de wet, met uitzondering van de
werknemers;
3° "coördinator-ontwerp" : "coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het
ontwerp van het bouwwerk", bedoeld in de wet;
4° "coördinator-verwezenlijking" : "coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het
bouwwerk", bedoeld in de wet.
(5° "totale oppervlakte van een bouwwerk" : de som van de horizontaal gemeten oppervlaktes van de
verschillende niveaus van het te verwezenlijken bouwwerk.
Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van
eenzelfde project.
De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de
wanden zelf inbegrepen.
Op de niveaus waar de buitenwanden van een bouwwerk of van een deel ervan, geheel of gedeeltelijk afwezig
zijn, of in de gevallen waar het bouwwerk van dergelijke aard is dat het niet toelaat één of meer niveaus te
definiëren, worden de oppervlaktes begrensd door de verticale projectie van de buitenste contouren van het
bouwwerk.
Op de plaatsen waar openingen in de vloer van een niveau zijn aangebracht, inzonderheid voor de
```

### royal-decree-2001-01-25 p-a00e75c1ec21c8c918c23483 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
9. Verkeersroutes.
Voor zover gebruik en uitrusting van de ruimten dat noodzakelijk maken om de veiligheid van de werknemers te
garanderen, dienen de verkeersroutes duidelijk te worden afgebakend.
10. Specifieke maatregelen voor roltrappen en -paden.
Roltrappen en -paden moeten veilig functioneren.
Zij dienen van de nodige veiligheidsinrichtingen te zijn voorzien.
Zij dienen met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen te zijn uitgerust.
11. Afmetingen en luchtvolume van de ruimten.
Arbeidsruimten dienen een zodanige oppervlakte en hoogte te bezitten dat de werknemers zonder gevaar voor
hun veiligheid, gezondheid of welzijn hun werk kunnen doen.
Afdeling II. - Werkplekken in de open lucht op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. Hoger of lager gesitueerde mobiele of vaste werkplekken moeten stevig en stabiel zijn, waarbij rekening
wordt gehouden met :
- het aantal werknemers dat zich op een plek bevindt;
- de maximale belasting en de verdeling daarvan;
- eventuele externe invloeden.
Indien de ondersteunende en de andere samenstellende delen van deze werkplekken zelf niet stabiel zijn, moet
men voor stabiliteit zorgen door middel van geschikte, veilige bevestigingsmiddelen ten einde een toevallige of
ongewilde verplaatsing van de gehele werkplek of delen ervan te voorkomen.
```

### royal-decree-2001-01-25 p-6edb3788e87485e275df4164 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
1. b. Controle
De stabiliteit en de stevigheid moeten adequaat en vooral na een eventuele wijziging van de hoogte of van de
diepte van de werkplek worden gecontroleerd.
2. Installaties voor energiedistributie.
2. a. Op de bouwplaats aanwezige installaties voor energiedistributie, met name die welke aan externe invloeden
blootstaan, dienen regelmatig te worden gecontroleerd en onderhouden.
2. b. Installaties die al voor het begin van de werkzaamheden op de bouwplaats aanwezig waren dienen te
worden geïdentificeerd, gecontroleerd en duidelijk gekenmerkt.
2. c. Wanneer er bovengrondse elektriciteitsleidingen zijn, dienen deze zoveel mogelijk hetzij buiten de
bouwplaats om te worden geleid, hetzij spanningloos te worden gemaakt.
Indien dit niet mogelijk is, moeten er hekken of waarschuwingen worden geplaatst om voertuigen en installaties
op een afstand te houden.
Wanneer voertuigen op de bouwplaats onder elektriciteitsleidingen door moeten rijden, dienen passende
waarschuwingen en een bescherming onder deze draden te zijn aangebracht.
3. Ongunstige weersomstandigheden.
De werknemers moeten worden beschermd tegen ongunstige weersomstandigheden die hun veiligheid en
gezondheid in gevaar kunnen brengen.
4. Vallende voorwerpen.
Pagina 32 van 37 Copyright Belgisch S taatsblad 18-04-2023
De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende
```

### royal-decree-2001-01-25 p-89f0d91d81cd087e70755f09 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
voorwerpen worden beschermd.
Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,
verschuiven, omvallen of kantelen.
Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot
gevaarlijke zones onmogelijk worden gemaakt.
5. Naar beneden vallen van een hoogte.
5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog
genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige
voorziening hebben.
5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate
uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten.
Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient
te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere
veiligheidsvoorzieningen met verankering.
6. Bouwsteigers en ladders.
6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan
instorten of bij toeval gaan schuiven.
6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,
gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden
getroffen.
```

### royal-decree-2001-01-25 p-6f8baedc5746b885f4e8dd8d (context by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
6. c. De steigers moeten door een bevoegd persoon worden geïnspecteerd :
1° voor hun ingebruikname;
2° daarna, op gezette tijden;
3° na iedere wijziging, periode van niet-gebruiken, blootstelling aan weer en wind of aardschokken, of andere
omstandigheden waardoor de stevigheid of stabiliteit ervan mogelijk is aangetast.
6. d. De ladders moeten stevig genoeg zijn en op de juiste wijze worden onderhouden.
Zij moeten op de juiste wijze worden gebruikt op de plaatsen waarvoor zij bestemd zijn.
6. e. De verrijdbare steigers moeten worden beveiligd tegen ongewilde verplaatsingen.
7. Hefwerktuigen.
7. a. Ieder hefwerktuig en elk hulpstuk, met inbegrip van de bestanddelen, bevestigingspunten, verankeringen
en steunen moeten :
1° goed zijn ontworpen en geconstrueerd en stevig genoeg zijn voor het gebruik dat ervan wordt gemaakt;
2° op de juiste wijze worden geïnstalleerd en gebruikt;
3° in een goede staat van onderhoud zijn;
4° overeenkomstig de vigerende wetsvoorschriften regelmatig worden nagekeken en aan tests en controles
worden onderworpen;
5° worden bediend door gekwalificeerde werknemers die hiervoor speciaal zijn opgeleid.
7. b. Op elk hefwerktuig en elk hulpstuk moet het maximumlaadvermogen duidelijk zichtbaar zijn aangegeven.
7. c. De hefwerktuigen en de hulpstukken mogen niet voor andere doeleinden worden gebruikt dan die
waarvoor zij bestemd zijn.
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-36f0b898f680ba95dd56852c (context by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
6. c. Transparante of lichtdoorlatende wanden en met name volledig glazen wanden in de ruimten of in de
onmiddellijke omgeving van werkplekken en verkeersroutes, dienen duidelijk te worden gemarkeerd en van
veiligheidsmateriaal vervaardigd te zijn of goed gescheiden te zijn van deze werkplekken en verkeersroutes en
wel zodanig dat de werknemers niet met deze wanden in aanraking kunnen komen en niet gewond kunnen raken
bij verbrijzeling ervan.
7. Ramen en bovenlichten van de ruimten.
7. a. Ramen, bovenlichten en ventilatie-inrichtingen dienen door de werknemers zonder risico te kunnen worden
geopend, gesloten, geregeld en vastgezet.
In geopende stand mogen zij geen gevaar voor de werknemers opleveren.
7. b. Ramen en bovenlichten dienen zodanig te zijn ontworpen en uitgerust dat zij kunnen worden
schoongemaakt zonder gevaar voor de werknemers die dit schoonmaakwerk verrichten of voor de aanwezige
werknemers.
8. Deuren en poorten.
8. a. De lokatie, het aantal, de gebruikte materialen en de afmetingen van deuren en poorten zijn afhankelijk van
de aard en de bestemming van de ruimten.
8. b. Op doorzichtige deuren dient op ooghoogte een markering te worden aangebracht.
8. c. Klapdeuren en poorten moeten transparant zijn of van transparante kijkvensters zijn voorzien.
8. d. Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van
veiligheidsmateriaal zijn vervaardigd en de vrees bestaat dat werknemers bij het verbrijzelen van een van deze
oppervlakten gewond kunnen raken, dienen deze oppervlakten tegen indrukken of induwen te zijn beschermd.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### procurement-execution-rules-2013 p-66e17f31946a1222499864b0 (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 91.Door de voorlopige oplevering beschikt de [1 aanbesteder]1 over heel het door de aannemer uitgevoerde bouwwerk.
Vóór de voorlopige oplevering mag de [1 aanbesteder]1 wanneer zij dit wenselijk acht, over de verschillende delen van het bouwwerk beschikken naargelang ze beëindigd worden, op voorwaarde dat hiervan een plaatsbeschrijving wordt opgemaakt.
De volledige of gedeeltelijke inbezitneming van het bouwwerk door de [1 aanbesteder]1 kan niet gelden als voorlopige oplevering.
Zodra de [1 aanbesteder]1 het bouwwerk geheel of gedeeltelijk in bezit heeft genomen, is de aannemer evenwel niet meer verplicht de aan het gebruik te wijten beschadigingen te herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-9cdc9dec807032cd80a633e6 (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-a2b90934-7f67-4fc1-af51-888404f3636d, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 92.§ 1. Het bouwwerk dat niet aan de bepalingen of voorwaarden van de opdracht voldoet of niet volgens de regels van vakmanschap en bouwkunde is uitgevoerd, wordt door de aannemer gesloopt en herbouwd. Zo niet geschiedt dit van ambtswege op bevel van de [3 aanbesteder]3 op zijn kosten en risico, overeenkomstig de middelen van optreden bepaald in artikel 87. De aannemer stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht.
De [3 aanbesteder]3 kan de aannemer op dezelfde manier verplichten het bouwwerk of delen ervan waarin niet aanvaarde producten werden verwerkt of die in een verbodsperiode werden uitgevoerd, te slopen en te herbouwen. Desnoods handelt ze ambtshalve op kosten en risico van de aannemer.
§ 2. Wanneer het bouwwerk op de daartoe vastgestelde datum wordt voltooid en voor zover de resultaten van de keuringen en van de voorgeschreven proeven gekend zijn, wordt binnen vijftien dagen na bovengenoemde datum, naargelang het geval, een proces-verbaal van voorlopige oplevering of van weigering van oplevering opgemaakt.
Wanneer het bouwwerk vóór of na die datum wordt voltooid, geeft de aannemer daarvan bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 kennis aan de leidend ambtenaar en vraagt terzelfdertijd de voorlopige oplevering. Binnen vijftien dagen na de datum waarop het verzoek van de aannemer wordt ontvangen en voorzover de resultaten van de keuringen en van de voorgeschreven proeven zijn gekend, wordt een proces-verbaal van voorlopige oplevering of van weigering van oplevering opgemaakt.
[1 ...]1
Het bouwwerk dat in staat van voorlopige oplevering is bevonden, wordt tot bewijs van het tegendeel, vermoed in die toestand te hebben verkeerd op de datum waarop het diende te zijn voltooid of, wat de gevallen van het tweede lid betreft, op de datum van de werkelijke voltooiing die door de aannemer in zijn [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd vermeld.
De waarborgtermijn gaat in op de datum van de voorlopige oplevering. Indien de opdrachtdocumenten geen waarborgtermijn vooropstellen, wordt hij op één jaar gesteld.
§ 3. Binnen de vijftien dagen vóór de dag waarop de waarborgtermijn verstrijkt, wordt naargelang het geval een proces-verbaal van definitieve oplevering of van weigering van oplevering opgesteld.
In dit laatste geval moet de aannemer achteraf bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 aan de [3 aanbesteder]3 meedelen dat het geheel van het bouwwerk in staat van definitieve oplevering is gesteld. Het bouwwerk wordt binnen de vijftien dagen volgend op de ontvangst van die mededeling door de [3 aanbesteder]3 opgeleverd.
Het bouwwerk dat in staat van definitieve oplevering is bevonden, wordt tot bewijs van het tegendeel vermoed in die toestand te hebben verkeerd op de einddatum van de waarborgtermijn of, wat de gevallen van het tweede lid betreft, op de datum van de definitieve oplevering die door de aannemer in zijn [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd vermeld.
§ 4. Het nazicht met het oog op de voorlopige of de definitieve oplevering van het bouwwerk, geschiedt in aanwezigheid van de aannemer ofwel nadat hij tenminste zeven dagen vóór de dag van de oplevering behoorlijk bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 werd opgeroepen.
Wanneer ingevolge ongunstige weersomstandigheden de staat van het bouwwerk niet kan worden opgenomen gedurende de voor de voorlopige of voor de definitieve oplevering vastgestelde termijn van vijftien dagen, wordt die onmogelijkheid bij proces-verbaal na oproeping van de aannemer vastgesteld, en wordt het proces-verbaal van oplevering of van weigering van oplevering binnen de vijftien dagen na de dag waarop de onmogelijkheid heeft opgehouden te bestaan, opgesteld.
De aannemer kan die omstandigheden niet inroepen om zich te onttrekken aan de verplichting het bouwwerk in goede staat van oplevering aan te bieden.
Het bouwwerk wordt pas als voltooid beschouwd nadat de aannemer ieder depot, iedere belemmering of iedere wijziging van de plaatsgesteldheid aangebracht voor de uitvoering van de opdracht heeft doen verdwijnen.
----------
(1)<KB 2014-05-22/03, art. 8, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-2a2150d3c6178e08530b5195 (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-a2b90934-7f67-4fc1-af51-888404f3636d, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 93.Ingeval van twee opleveringen, een voorlopige en een definitieve, wordt de borgtocht bij helften vrijgegeven : de ene helft na de voorlopige oplevering van de gehele opdracht, de andere helft na de definitieve oplevering, in beide gevallen na aftrek van de sommen die de aannemer eventueel aan de [1 aanbesteder]1 verschuldigd is.
Wanneer slechts in één enkele oplevering is voorzien, gebeurt de vrijgave ineens na die oplevering.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Opdrachtprijs bij vertraging van de uitvoering
```

### procurement-execution-rules-2013 p-e2de87bc5f4670101431b50b (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db)

```text
Artikel 1.[1 Dit besluit voorziet in de gedeeltelijke omzetting van de richtlijn 2011/7/EU van het Europees Parlement en van de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties, alsook van de richtlijn 2014/24/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van overheidsopdrachten en tot intrekking van richtlijn 2004/18/EG en van de richtlijn 2014/25/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende het plaatsen van opdrachten in de sectoren water- en energievoorziening, vervoer en postdiensten en houdende intrekking van richtlijn 2004/17/EG.]1
----------
(1)<KB 2017-06-22/01, art. 3, 004; Inwerkingtreding : 30-06-2017>
Definities
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 9.§ 1. [3 Voor zover ze toepasselijk zijn, overeenkomstig de artikelen 5, 6, §§ 1 tot 3, en artikel 7, mag niet worden afgeweken van de bepalingen van :
1° hoofdstuk 1;
2° de artikelen 12/1, 12/3, 37 tot 38/6, 38/19, 62, 62/1, 67, 69 en 78/1;
3° de artikelen 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/18.
Het eerste lid, 3°, is evenwel niet van toepassing is op de in paragraaf 4, derde lid, bedoelde opdrachten.]3
§ 2. [5 Tenzij wat de in paragraaf 3/1 bedoelde afwijkingsmogelijkheden betreft, mag in de opdrachtdocumenten niet worden afgeweken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn. Elke andersluidende bepaling wordt voor niet geschreven gehouden. Onverminderd de paragrafen 1 en 4 is het onderhavige lid echter niet toepasselijk mits voldaan is aan elk van de volgende voorwaarden:
1° de opdrachtdocumenten voorzien uitdrukkelijk in een langere behandelingstermijn;
2° deze afwijking is objectief gerechtvaardigd op grond van de bijzondere aard of eigenschappen van de opdracht;
3° de behandelingstermijn is in geen geval langer dan zestig dagen;
4° deze verlenging behelst jegens de opdrachtnemer geen kennelijke onbillijkheid als bedoeld in paragraaf 3.]5
§ 3. [5 Een contractuele bepaling of een praktijk die jegens de opdrachtnemer een kennelijke onbillijkheid behelst, zal met betrekking tot de behandelingsdatum of -termijn, de intrestvoet voor betalingsachterstand of de vergoeding van invorderingskosten voor niet geschreven worden gehouden.
Bij de beoordeling van de vraag of een contractuele bepaling of een praktijk jegens de opdrachtnemer een kennelijke onbillijkheid behelst, worden alle omstandigheden in aanmerking genomen, inzonderheid:
1° elke aanmerkelijke afwijking van de goede handelspraktijken die in strijd is met de goede trouw en de eerlijke behandeling;
2° de aard van de werken, leveringen of diensten;
3° de vraag of de aanbesteder objectieve redenen heeft om af te wijken van de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn.
Voor de toepassing van deze paragraaf:
1° worden als kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die de betaling van intrest voor betalingsachterstand uitsluiten;
2° worden als vermoedelijk kennelijk onbillijk beschouwd, contractuele bedingen en praktijken die een vergoeding van invorderingskosten uitsluiten.]5
[5 § 3/1. Voor overheidsopdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor opdrachten in verband met die specifieke activiteit, mag de aanbesteder, via een bepaling in die zin in de opdrachtdocumenten, afwijken van de in de artikelen 95, §§ 3 en 4, 127 of 160 bedoelde termijnen en voorzien dat gewerkt wordt met een afzonderlijke verificatietermijn van maximaal dertig dagen en een afzonderlijke betalingstermijn van zestig dagen, waarbij deze laatste termijn slechts ingaat vanaf de datum van beëindiging van de verificatie, voor zover de aanbesteder over de regelmatig opgemaakte factuur en de andere vereiste documenten beschikt. In dat geval wordt door de aanbesteder in de opdrachtdocumenten de looptijd van de verificatietermijn bepaald, die dertig niet mag overschrijden.
Er mag slechts gebruik gemaakt worden van de in het eerste lid bedoelde afwijkingsmogelijkheid, voor zover in de opdrachtdocumenten daadwerkelijk voorzien wordt in een procedure voor verificatie. De in het eerste lid bedoelde verificatietermijn mag daarenboven niet louter worden aangewend om tot een langere globale betalingstermijn te komen.
```

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor werken, gaat de verificatietermijn in vanaf de datum van ontvangst door de aanbesteder van de schuldvordering en de gedetailleerde staat van de gerealiseerde werken als bedoeld in artikel 95, § 1. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor leveringen, gaat de verificatietermijn in vanaf de levering die wordt vastgesteld overeenkomstig artikel 120. Indien de aanbesteder gebruik maakt van de in het eerste lid bedoelde afwijkingsmogelijkheid voor een opdracht voor diensten, gaat de verificatietermijn in vanaf de datum van de volledige of gedeeltelijke beëindiging van de diensten die wordt vastgesteld overeenkomstig de bepalingen van de opdrachtdocumenten.
Indien toepassing wordt gemaakt van voornoemde afwijkingsmogelijkheid, wordt in geval van overschrijding van de toepasselijke verificatietermijn, de betalingstermijn verminderd naar rato van het aantal dagen overschrijding van de verificatietermijn. Omgekeerd wordt de betalingstermijn geschorst naar rato van het aantal dagen:
1° overschrijding van de termijn waarover de opdrachtnemer beschikt om zijn factuur in te dienen;
2° dat nodig is om het antwoord van de opdrachtnemer te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]5
§ 4. [3 Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken. Van de artikelen 38/7, 38/9, §§ 1 tot 3 en 38/10, §§ 1 tot 3 kan echter afgeweken worden in behoorlijk verantwoorde gevallen zonder dat het noodzakelijk karakter van de afwijking moet worden aangetoond.
De motiveringen van de afwijkingen moeten niet opgenomen worden in het bestek. De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden. Deze sanctionering geldt niet in onderstaande gevallen :
1° in geval van een door de partijen ondertekende overeenkomst;
2° [4 ...]4
Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband. Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid.
De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld.]3
----------
(1)<KB 2014-05-22/03, art. 5, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 9, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 7, 005; Inwerkingtreding : 28-04-2018>
(5)<KB 2024-08-12/15, art. 3, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Gemeenschappelijke bepalingen opdrachten voor werken, leveringen en diensten
Afdeling 1. - Algemeen kader
Gebruik elektronische middelen
```

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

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
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-5d5c8d71-2ec2-40de-baec-386ee4332f34, lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63, lk-904f5307-970e-4c49-b906-82299bad5f32, lk-99445b26-ba82-4e45-94d7-6363a9aea5db)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-bd81e7cb0cc54ad417413b47 (context by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 66/1. [1 In het elektronisch formulier dat daartoe is opgemaakt door de federale overheidsdienst Beleid en Ondersteuning, vullen aanbesteders de velden in betreffende de in de artikelen 95, §§ 3 en 4, 127 en 160 bedoelde termijn.
Ze vermelden of ze opteren voor de toepassing van de termijn die is vastgesteld in de in het vorige lid bedoelde bepalingen of voor een van de in artikel 9, §§ 2 of 3/1, bedoelde afwijkingen. In dit laatste geval vermelden ze de termijn die is opgenomen in de opdrachtdocumenten.
Dit formulier moet worden ingevuld naar aanleiding van de in de artikelen 62, eerste lid, en 143, § 1, eerste lid, van de wet, bedoelde aankondiging van gegunde opdracht, of naar aanleiding van de in de artikelen 62, tweede lid, en 143, § 1, tweede lid, van de wet bedoelde vereenvoudigde aankondiging van gegunde opdracht.]1
----------
(1)<Ingevoegd bij KB 2024-08-12/15, art. 4, 008; Inwerkingtreding : 01-01-2025>
Voorschotten
```

### procurement-execution-rules-2013 p-175120853aab21dee8450506 (cited by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 67.§ 1. Er kunnen voorschotten aan de opdrachtnemer worden toegestaan in de hierna opgesomde gevallen :
1° overeenkomstig de in de opdrachtdocumenten vastgestelde modaliteiten voor opdrachten die ten aanzien van hun bedrag zeer belangrijke voorafgaande investeringen vergen, die uitsluitend voor hun uitvoering bestemd zijn :
a) hetzij voor het oprichten van bouwwerken of installaties;
b) hetzij voor de aankoop van materieel, machines of gereedschappen;
c) hetzij voor de aankoop van octrooien, productie- of verbeteringslicenties;
d) hetzij voor studies, proeven, aanpassingen of de bouw van prototypes;
2° voor de overheidsopdrachten voor leveringen of voor diensten die dienen te worden gegund :
a) aan andere Staten of een internationale organisatie;
b) aan leveranciers of dienstverleners waarmede verplicht moet gehandeld worden en die het storten van voorschotten als voorwaarde stellen voor het aanvaarden van de opdracht;
c) aan een bevoorradings- of herstellingsinrichting die door Staten is opgericht;
d) in het kader van de gemeenschappelijk door verschillende Staten of internationale instellingen gefinanceerde programma's voor navorsing, uittesten, studie, vervolmaking, ontwikkeling of productie;
3° voor de overheidsopdrachten voor diensten van luchtvervoer van passagiers van categorie 3 van bijlage II, A, van de wet of van categorie 6 van bijlage 1 van de wet defensie en veiligheid, al naargelang;
4° voor de opdrachten voor leveringen of diensten die, volgens de gebruiken, hetzij op basis van een abonnement zijn gesloten, hetzij een voorafgaande betaling vereisen;
5°[2 ...]2
Het bedrag van de voorschotten mag vijftig percent van [3 het oorspronkelijke opdrachtbedrag]3 niet overschrijden, behoudens in de [2 gevallen vermeld onder 2° tot 4°]2.
§ 2. [2 De betaling van het voorschot is onderworpen aan het indienen door de opdrachtnemer van een schriftelijke gedateerde [4 ...]4 aanvraag [4 ...]4.
De betaling van voorschotten kan worden geschorst indien vastgesteld wordt dat de opdrachtnemer zijn contractuele verplichtingen niet nakomt of de bepalingen van artikel 7 van de wet of artikel 41 van de wet defensie en veiligheid, al naargelang, overtreedt.
De aanbesteder houdt het door middel van de voorschotten reeds betaalde bedrag ter compensatie in op de bedragen die na deze betaling opeisbaar worden, overeenkomstig de modaliteiten van de opdrachtdocumenten.]2
----------
(1)<KB 2014-02-07/10, art. 73, 002; Inwerkingtreding : 03-03-2014>
```

### procurement-execution-rules-2013 p-267db119de407830f8121925 (cited by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
(2)<KB 2017-06-22/01, art. 32, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
(4)<W 2023-12-22/14, art. 10, 007; Inwerkingtreding : 01-02-2024>
Betaling in geval van verzet tegen betaling of van derdenbeslag
```

### procurement-execution-rules-2013 p-d5ebcb13cda022839d37320e (context by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f, lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414)

```text
Art. 68.In geval van verzet tegen de betaling of van bewarend derdenbeslag ten laste van de opdrachtnemer, wordt de [3 behandelingstermijn]3 geschorst [1 ...]1. De schorsing eindigt op de dag dat de [2 aanbesteder]2 verwittigd wordt dat het beletsel tegen de betaling is opgeheven.
----------
(1)<KB 2014-05-22/03, art. 6, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2024-08-12/15, art. 5, 008; Inwerkingtreding : 01-01-2025>
Intrest voor laattijdige betaling en vergoeding voor invorderingskosten
```

### public-procurement-act-2016 p-60be53c0160709ea9a1751c6 (context by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 12.Betalingen mogen alleen worden gedaan voor verstrekte en aanvaarde prestaties. Als zodanig worden beschouwd, volgens wat in de opdrachtdocumenten is bepaald, de voorraden die aangelegd zijn voor de uitvoering van de opdracht en die door de aanbesteder zijn goedgekeurd.
[1 ...]1
----------
(1)<W 2023-12-22/14, art. 2, 005; Inwerkingtreding : 01-01-2024>
Voorschotten
```

### public-procurement-act-2016 p-f8f067c3a46d31395ce78984 (cited by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 12/1. [1 Er wordt door de aanbesteders geen voorschot toegekend, tenzij indien anders bepaald in de opdrachtdocumenten. In dit laatste geval mag het voorschot niet hoger zijn dan twintig procent van de in artikel 12/5 bedoelde refe-rentiewaarde.
In afwijking van het eerste lid betalen de in artikel 2, 1°, a) en b), bedoelde aanbesteders in de onderstaande gevallen een voorschot:
1° wanneer ze gebruik maken van de onderhandelingsprocedure zonder voorafgaande bekendmaking of de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging en daarbij de toepassing van artikel 42, § 1, eerste lid, 1°, a) of c), of 4°, a), dan wel van artikel 124, § 1, 1°, 2° of 3°, inroepen;
2° wanneer ze gebruik maken van een andere procedure dan de onderhandelingsprocedure zonder voorafgaande bekendmaking of de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging en de opdrachtnemer een kmo blijkt te zijn in de zin van artikel 163, § 3, tweede lid.
De in het tweede lid bedoelde verplichting is eveneens van toepassing op aanbesteders van wie de werkzaamheden hoofdzakelijk door de in het tweede lid bedoelde aanbesteders gefinancierd worden en van wie het beheer aan hun toezicht onderworpen is.
Het tweede lid is niet van toepassing in de onderstaande gevallen:
1° overheidsopdrachten die zowel betrekking hebben op het financieren als op het uitvoeren van werken en, in voorkomend geval, op elke dienstverlening in dat verband;
2° overheidsopdrachten die betrekking hebben op leasing, huur of huurkoop;
3° overheidsopdrachten voor verzekeringsdiensten;
4° overheidsopdrachten gesloten op basis van een abonnement of overheidsopdrachten waarbij betaald wordt op basis van een periodiek verbruik;
5° overheidsopdrachten met een uitvoeringstermijn die korter is dan twee maanden.
Behoudens de in artikel 12/4, § 2, bedoelde gevallen en onverminderd artikel 12/4, § 1, vierde zin, leidt de toepassing van de artikelen 12/1 tot 12/8 niet tot de toekenning van een voorschot van meer dan 225.000 euro. De Koning kan het voormelde bedrag aanpassen in het licht van de opgetreden inflatie of deflatie.]1
----------
(1)<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>
```

### public-procurement-act-2016 p-d88d021286a5b54d6932e241 (context by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 12/2. [1 In de in artikel 12/1, tweede lid, 1°, bedoelde hypothese bedraagt het voorschot vijftien procent van de in artikel 12/5 bedoelde referentiewaarde.
In afwijking van het eerste lid kan de aanbesteder een hoger percentage bepalen, zonder dat dit evenwel hoger mag zijn dan twintig procent, tenzij in de in artikel 12/4, § 2, bedoelde gevallen. De aanbesteder neemt, wanneer hij een hoger percentage bepaalt, de nadere regels van dit hoger percentage op een duidelijke, precieze en ondubbelzinnige wijze op in de opdrachtdocumenten.]1
----------
(1)<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>
```

### public-procurement-act-2016 p-cc8a5a275566441aed10937e (context by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 12/3. [1 In de in artikel 12/1, tweede lid, 2°, bedoelde hypothese wordt het bedrag van het voorschot berekend aan de hand van volgende percentages op een referentiewaarde bepaald overeenkomstig artikel 12/5:
1° indien de opdrachtnemer een micro-onderneming is, namelijk een onderneming waar minder dan tien personen werkzaam zijn en waarvan de jaaromzet of het jaarlijkse balanstotaal twee miljoen euro niet overschrijdt, bedraagt het in aanmerking te nemen percentage twintig procent, tenzij in de in artikel 12/4, § 2, bedoelde gevallen;
2° indien de opdrachtnemer een kleine onderneming is, namelijk een onderneming waar minder dan vijftig personen werkzaam zijn en waarvan de jaaromzet of het jaarlijkse balanstotaal tien miljoen euro niet overschrijdt, bedraagt het in aanmerking te nemen percentage tien procent, tenzij de opdrachtdocumenten een hoger percentage bepalen, maar zonder dat dit percentage hoger mag liggen dan twintig procent, tenzij in de in artikel 12/4, § 2, bedoelde gevallen;
3° indien de opdrachtnemer een middelgrote onderneming is, namelijk een onderneming waar minder dan tweehonderdvijftig personen werkzaam zijn en waarvan de jaaromzet vijftig miljoen euro of het jaarlijkse balanstotaal drieënveertig miljoen euro niet overschrijdt, bedraagt het in aanmerking te nemen percentage vijf procent, tenzij de opdrachtdocumenten een hoger percentage bepalen, maar zonder dat dit percentage hoger mag liggen dan twintig procent, tenzij in de in artikel 12/4, § 2, bedoelde gevallen.]1
----------
(1)<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>
```

### public-procurement-act-2016 p-2d8f0208baccd91d518ac357 (cited by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 12/4. [1 § 1. De Koning kan voorzien in gevallen waarin door de aanbesteder, omwille van uitzonderlijke economische omstandigheden, voorschotten kunnen of moeten worden verleend. In dat geval bepaalt de Koning het maximale bedrag of het bedrag van het voorschot aan de hand van een percentage op de in artikel 12/5 bedoelde referentiewaarde. Dit percentage mag niet meer bedragen dan dertig procent. De Koning kan in dat geval ook een begrenzing van het voorschot in absolute bedragen instellen.
§ 2. De aanbesteder kan in de onderstaande gevallen voorschotten toekennen die hoger zijn dan het in de artikelen 12/1 tot 12/3 vermelde maximumpercentage van twintig procent, overeenkomstig de door de aanbesteder vastgestelde voorwaarden:
1° voor de overheidsopdrachten voor diensten van luchtvervoer van passagiers;
2° voor de overheidsopdrachten voor leveringen of voor diensten die dienen te worden gegund:
a) aan andere Staten of een internationale organisatie;
b) aan leveranciers of dienstverleners waarmede verplicht moet gehandeld worden en die het storten van voorschotten als voorwaarde stellen voor het aanvaarden van de opdracht;
c) aan een bevoorradings- of herstellingsinrichting die door Staten is opgericht;
d) in het kader van de gemeenschappelijk door verschillende Staten of internationale instellingen gefinancierde programma's voor navorsing, uittesten, studie, vervolmaking, ontwikkeling of productie;
3° voor de opdrachten voor leveringen of diensten die, volgens de gebruiken, hetzij op basis van een abonnement zijn gesloten, hetzij een voorafgaande betaling vereisen;
4° opdrachten die ten aanzien van hun bedrag zeer belangrijke voorafgaande investeringen vergen, die uitsluitend voor hun uitvoering bestemd zijn:
a) hetzij voor het oprichten van bouwwerken of installaties;
b) hetzij voor de aankoop van materieel, machines of gereedschappen;
c) hetzij voor de aankoop van octrooien, productie- of verbeteringslicenties;
d) hetzij voor studies, proeven, aanpassingen of de bouw van prototypes.
In het geval als bedoeld in het eerste lid, 4°, mag het voorschot niet hoger zijn dan vijftig procent van het oorspronkelijke opdrachtbedrag.]1
----------
(1)<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>
```

### public-procurement-act-2016 p-d3daf9e6156ac956f2230777 (context by lk-65c3e72e-dc6e-4d90-9fc8-29a47bc9c59f)

```text
Art. 12/5. [1 Indien de looptijd van de opdracht twaalf maanden of minder bedraagt, is de referentiewaarde die van belang is voor de berekening van het voorschot gelijk aan het oorspronkelijke bedrag van de opdracht, inclusief alle belastingen.
Indien de looptijd van de opdracht meer dan twaalf maanden bedraagt, is de referentiewaarde een bedrag dat gelijk is aan twaalf keer het oorspronkelijke bedrag van de opdracht, inclusief belastingen, gedeeld door de in maanden uitgedrukte looptijd van de opdracht.
In het geval van een opdracht van onbepaalde duur wordt als referentiewaarde de waarde per maand van de overeenkomst vermenigvuldigd met twaalf genomen.
Voor de berekening van het oorspronkelijke bedrag van de opdracht wordt geen rekening gehouden met de voorwaardelijke gedeelten, noch met de verlengingen.]1
----------
(1)<Ingevoegd bij W 2023-12-22/14, art. 3, 005; Inwerkingtreding : 01-01-2024>
```

### public-procurement-act-2016 p-33abca544092245cea878e27 (context by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 14/1. [1 Elektronische facturering
```

### public-procurement-act-2016 p-1816f8fc2e943a7cd09f740b (cited by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 14/1. De ondernemers moeten hun facturen elektronisch naar de aanbesteders versturen. Deze laatsten vermelden deze verplichting in de opdrachtdocumenten.
De aanbesteders ontvangen en verwerken de elektronische facturen die naar hen worden verstuurd.
Het eerste lid is niet van toepassing op de opdrachten geplaatst door autonome overheidsbedrijven als bedoeld in artikel 54/1 van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven of door personen die genieten van bijzondere of exclusieve rechten. Het eerste lid is evenmin van toepassing op de opdrachten die worden geplaatst in het kader van ontwikkelingssamenwerking, die worden geplaatst door diplomatieke vertegenwoordigingen of consulaten of die worden geplaatst in het kader van de deelname aan een internationale tentoonstelling van het Internationaal Bureau van Tentoonstellingen.
Dit artikel is niet van toepassing op opdrachten waarvan het geraamde bedrag lager is dan of gelijk is aan het bedrag bepaald door de Koning.]1
----------
(1)<Ingevoegd bij W 2019-04-07/03, art. 6, 002; Inwerkingtreding : 01-03-2024>
```

### public-procurement-act-2016 p-a3c1ad27dba4ef74531ec7b5 (cited by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 14/2. [1 De elektronische facturen moeten voldoen aan de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017.
Indien de Europese Commissie overeenkomstig artikel 5 van richtlijn 2014/55/EU een geactualiseerde norm vaststelt moet de verwijzing naar de Europese norm voor elektronische facturering EN 16931-1:2017 en CEN/TS 16931-2:2017 worden gelezen als een verwijzing naar de geactualiseerde norm.
Een elektronische factuur bevat minimaal de volgende kernelementen:
1° proces- en factuurkenmerken;
2° factuurperiode;
3° informatie over de verkoper;
4° informatie over de koper;
5° informatie over de begunstigde van de betaling;
6° informatie over de fiscaal vertegenwoordiger van de verkoper;
7° verwijzing naar de overeenkomst;
8° leveringsdetails;
9° betalingsinstructies;
10° informatie over kortingen of toeslagen;
11° informatie over de factuurposten;
12° totalen op de factuur;
13° uitsplitsing van de btw per tarief.]1
----------
(1)<Ingevoegd bij W 2019-04-07/03, art. 7, 002; Inwerkingtreding : 26-04-2019>
Voorbehouden opdrachten
```

### public-procurement-act-2016 p-7ae6296f6a59f8c8bfb1c9f2 (context by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 15. Een aanbesteder kan, overeenkomstig de beginselen van het Verdrag betreffende de werking van de Europese Unie, de toegang tot de plaatsingsprocedure voorbehouden aan sociale werkplaatsen en aan ondernemers die de maatschappelijke en professionele integratie van gehandicapten of kansarmen tot doel hebben, of de uitvoering van deze opdrachten voorbehouden in het kader van programma's voor beschermde arbeid, mits ten minste dertig procent van de werknemers van deze werkplaatsen, ondernemingen of programma's gehandicapte of kansarme werknemers zijn.
In de aankondiging van een opdracht of, bij ontstentenis daarvan, een ander opdrachtdocument, wordt het in het eerste lid bedoelde voorbehoud vermeld met verwijzing naar onderhavig artikel.
De aanbesteder kan verwijzen naar een werkplaats, een ondernemer of een programma dat overeenstemt met de in een decreet of ordonnantie gebruikte terminologie en vastgelegde voorwaarden.
Echter moet hij werkplaatsen, ondernemers en programma's aanvaarden die beantwoorden aan gelijkwaardige voorwaarden.
Raming van de waarde van de opdracht
```

### e-invoicing-public-procurement-royal-decree-2022 p-9d945952a1f81b30327cd8b5 (context by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Tekst
```

### e-invoicing-public-procurement-royal-decree-2022 p-ffc9154f30d59ed16bcafce7 (cited by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Artikel 1.De artikelen 6, 14 en 20 van de wet van 7 april 2019 tot wijziging van de wet van 17 juni 2016 inzake overheidsopdrachten, de wet van 17 juni 2016 betreffende de concessieovereenkomsten, de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied en tot wijziging van de wet van 4 mei 2016 inzake het hergebruik van overheidsinformatie treden in werking op :
1° de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor Europese bekendmaking, die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsmede voor de overheidsopdrachten en concessieovereenkomsten waarvoor, bij gebreke van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte. Voor deze overheidsopdrachten en concessieovereenkomsten is de in aanmerking te nemen datum van bekendmaking deze van de bekendmaking in het Bulletin der Aanbestedingen;
2° de eerste dag van de maand die volgt op het verstrijken van een termijn van twaalf maanden die ingaat op de dag na de bekendmaking van het onderhavige besluit in het Belgisch Staatsblad, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan de drempel voor Europese bekendmaking maar hoger of gelijk is aan 30 000 euro exclusief belasting over de toegevoegde waarde, die vanaf die datum worden bekendgemaakt of hadden moeten worden bekendgemaakt, alsmede voor de overheidsopdrachten en concessieovereenkomsten waarvoor, bij gebreke van een verplichting tot voorafgaande bekendmaking, vanaf die datum wordt uitgenodigd tot het indienen van een offerte;
3° [1 op 1 maart 2024, voor de overheidsopdrachten en concessieovereenkomsten waarvan de geraamde waarde lager is dan 30 000 euro exclusief belasting over de toegevoegde waarde en waarbij:
a) vanaf die datum wordt uitgenodigd tot het indienen van een offerte; of
b) vanaf die datum een bestelling wordt verstuurd, bij gebreke van een uitnodiging tot het indienen van een offerte.]1
----------
(1)<KB 2023-09-04/06, art. 4, 002; Inwerkingtreding : 31-10-2023>
```

### e-invoicing-public-procurement-royal-decree-2022 p-b9c52176bf7a38c65868b57b (context by lk-693d5375-1899-4280-88dd-3d81617b7604)

```text
Art. 2. Het bedrag bedoeld in artikel 14/1, vierde lid, van de wet van 17 juni 2016 inzake overheidsopdrachten, ingevoegd bij de wet van 7 april 2019, bedraagt 3 000 euro, exclusief belasting over de toegevoegde waarde.
```

### procurement-execution-rules-2013 p-a19d91b355047e065a96d0ef (cited by lk-854df95f-61da-4218-9f13-0d588d100e15, lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414)

```text
Art. 69.§ 1. [1 [3 Wanneer de opdrachtnemer zijn contractuele en wettelijke verplichtingen heeft vervuld en de in artikel 95, §§ 3 en 4, 127 en 160 bedoelde behandelingstermijn wordt overschreden zonder dat de betaling werd verricht,]3 heeft de opdrachtnemer van rechtswege en zonder ingebrekestelling recht op de betaling van een intrest naar rato van het aantal dagen overschrijding. Deze enkelvoudige intrest is hetzij de door de Europese Centrale Bank voor haar meest recente basisherfinancieringstransacties toegepaste intrestvoet, hetzij de marginale intrestvoet die het gevolg is van variabele rentetenders voor de meest recente basisherfinancieringstransacties van de Europese Centrale Bank. De bedoelde intrestvoet wordt vermeerderd met acht procent.
De minister bevoegd voor Financiën maakt halfjaarlijks de voor ieder semester toepasselijke enkelvoudige intrest bekend in het Belgisch Staatsblad.]1
§ 2. [1 Als er, overeenkomstig paragraaf 1, intrest voor laattijdige betaling verschuldigd is, heeft de opdrachtnemer van rechtswege en zonder ingebrekestelling recht op de betaling van een forfaitaire vergoeding van veertig euro voor invorderingskosten.
Naast dit forfaitaire bedrag kan de opdrachtnemer voor dezelfde opdrachten aanspraak maken op een redelijke schadeloosstelling voor alle andere invorderingskosten die ontstaan zijn door de laattijdige betaling.]1
§ 3. Het indienen van de regelmatig opgestelde factuur of de schuldvordering overeenkomstig de artikelen 95, 127, 141 en 160 geldt in voorkomend geval als schuldvordering voor de betaling van de in paragraaf 1 bedoelde intrest en de in paragraaf 2 bedoelde invorderingskosten, maar heeft geen invloed op het tijdstip waarop de intrest begint te lopen.
[2 § 3/1. De in de eerste paragraaf bedoelde intrest wordt berekend op basis van de hoofdsom inclusief toepasselijke belastingen, rechten, heffingen of kosten als vermeld in de rechtmatig opgestelde factuur of in de schuldvordering overeenkomstig de artikelen 95, 127, 141 en 160. Wat evenwel de belasting op de toegevoegde waarde betreft is het tweede lid van toepassing.
De in de eerste paragraaf bedoelde intrest wordt berekend op basis van het in het eerste lid bedoelde bedrag exclusief de belasting over de toegevoegde waarde. In het geval waarbij de aanbesteder niet beschouwd wordt als een publiekrechtelijk lichaam in de zin van artikel 6 van het Wetboek van de belasting over de toegevoegde waarde, wordt de intrest echter berekend op basis van het in het eerste lid bedoelde bedrag inclusief de belasting over de toegevoegde waarde.]2
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de betalingen die betrekking hebben op schadevergoedingen.
----------
(1)<KB 2014-05-22/03, art. 7, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 33, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2024-08-12/15, art. 6, 008; Inwerkingtreding : 01-01-2025>
Onderbreking of vertraging van de uitvoering door de opdrachtnemer
```

### procurement-execution-rules-2013 p-498d60715a6c08ef5d39cbe2 (cited by lk-854df95f-61da-4218-9f13-0d588d100e15, lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414)

```text
Art. 70.Wanneer door de schuld van de [2 aanbesteder]2 de betaling niet is verricht na verloop van dertig dagen na de gestelde [5 behandelingstermijn]5, kan de opdrachtnemer het uitvoeringstempo van de werken, leveringen of diensten vertragen of onderbreken.
In dit geval heeft de opdrachtnemer recht :
1° in ieder geval, ongeacht of er een vertraging van het uitvoeringstempo of een onderbreking is of niet, op een termijnverlenging die gelijk is aan het aantal dagen begrepen tussen het verloop van de voornoemde periode van dertig dagen en de betalingsdatum, voor zover de aanvraag schriftelijk wordt ingediend vóór het verstrijken van de contractuele termijnen;
2° op schadevergoeding, indien er werkelijk een vertraging van het uitvoeringstempo of een onderbreking is geweest en voorzover de rekening voor schadevergoeding wordt ingediend binnen de termijnen [4 bepaald in artikel 38/16]4.
De beslissing om het uitvoeringstempo te vertragen of de werken, leveringen of diensten te onderbreken wegens achterstal van betaling, dient evenwel bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ten laatste vijftien dagen vóór de dag van vertraging van het uitvoeringstempo of van de daadwerkelijke onderbreking aan de [2 aanbesteder]2 te worden gemeld.
Ingeval meerdere overschrijdingen van [5 behandelingstermijnen]5 elkaar overlappen, mogen deze slechts één keer in rekening worden gebracht.
De bepalingen van dit artikel kunnen slechts worden ingeroepen op voorwaarde dat dit is gerechtvaardigd door het belang van de achterstallige betalingen in de loop van de beschouwde periode.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 34, 004; Inwerkingtreding : 30-06-2017>
(5)<KB 2024-08-12/15, art. 7, 008; Inwerkingtreding : 01-01-2025>
Korting wegens minderwaarde
```

### procurement-execution-rules-2013 p-bd3d42a460dc31f3e777eff1 (context by lk-854df95f-61da-4218-9f13-0d588d100e15)

```text
Art. 71.[2 Onverminderd de artikelen 37 tot 38/19, wanneer de vastgestelde afwijkingen]2 van niet-essentiële voorwaarden van de opdracht miniem zijn en geen grote hinder kunnen veroorzaken bij het gebruik, bij de verwerking of ten aanzien van de levensduur, kan de [1 aanbesteder]1 de prestaties aanvaarden onder beding van korting wegens minderwaarde.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 35, 004; Inwerkingtreding : 30-06-2017>
Compensatie
```

### procurement-execution-rules-2013 p-95335473cd621c8005d0bcc0 (cited by lk-854df95f-61da-4218-9f13-0d588d100e15, lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414)

```text
Art. 69. Paragraaf 1 van dit artikel neemt de inhoud over van artikel 15, § 4, eerste lid, van de Algemene aannemingsvoorwaarden, dat de bepalingen bevat betreffende de te betalen verwijlintresten wanneer de vastgestelde betalingstermijnen worden overschreden. De opdrachtnemer heeft recht op deze verwijlintresten zonder ingebrekestelling. Bijgevolg dient de aanbestedende overheid die te berekenen en ze hem automatisch te storten. Er weze opgemerkt dat de huidige bepaling van artikel 15, § 4, van de Algemene aannemingsvoorwaarden die erin voorziet dat de intrest alleen verschuldigd is indien hij ten minste vijf euro bedraagt per betaling, is geschrapt voor de opdrachten die zullen worden gesloten vanaf 16 maart 2013. De aan die vrijstelling ten gronde liggende bepaling van artikel 6, derde lid, c), van Richtlijn 2000/35/EG is immers niet overgenomen in de nieuwe Richtlijn 2011/7/EU.
Verder moet eraan worden herinnerd dat de einddatum van de vertragingstermijn die in aanmerking wordt genomen voor de berekening van de intrest, overeenstemt met de dag waarop de verschuldigde bedragen werkelijk op de rekening, waarop de betaling moet gebeuren, worden gestort.
De woorden " per maand of per gedeelte van een maand vertraging " zijn geschrapt gezien de verwarring die ze al eens veroorzaken bij sommige aanbestedende overheden die soms denken dat het om een maandelijkse intrestvoet gaat. Het gaat nochtans wel degelijk om een jaarlijkse rentevoet die periodiek wordt aangepast en van toepassing is op de periode waarvoor een betalingsachterstand wordt vastgesteld.
Rekening houdend met Richtlijn 2011/7/EU wordt de vermeerdering van de intrestvoet verhoogd van zeven naar acht procent.
De inhoud van het tweede lid van artikel 15, § 4, van de Algemene aannemingsvoorwaarden is evenwel niet overgenomen. Volgens deze bepaling is het in bepaalde omstandigheden immers mogelijk om het vermeerderingspercentage, waarvan sprake in het eerste lid, te verminderen. Deze mogelijkheid, die vermeld is in de vorige Richtlijn 2000/35/EG, wordt niet vermeld in Richtlijn 2011/7/EU.
Paragraaf 2 is een nieuwe bepaling die gebaseerd is op artikel 6 van Richtlijn 2011/7/EU. Deze voorziet in een forfaitaire vergoeding van veertig euro voor de eigen invorderingskosten wanneer de intresten voor achterstallige betalingen opeisbaar zijn. Naast dat bedrag kan de opdrachtnemer, volgens deze bepaling, aanspraak maken op een redelijke schadeloosstelling voor alle andere invorderingskosten die ontstaan zijn door de betalingsachterstand. Daartoe kunnen onder meer de kosten worden gerekend die worden gemaakt voor het inschakelen van een advocaat of een incassobureau.
De tekst van de richtlijn citeert in dat verband de gemaakte kosten voor het inschakelen van een advocaat of incassobureau. In geval van betwisting komt het aan de rechter toe om de redelijke schadeloosstelling te bepalen.
Onderbreking of vertraging van de uitvoering door de opdrachtnemer
```

### procurement-execution-rules-2013 p-b4a56620e5787abf7e347ac5 (cited by lk-854df95f-61da-4218-9f13-0d588d100e15, lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414)

```text
Art. 70. Dit artikel neemt de inhoud over van artikel 15, § 6, van de Algemene aannemingsvoorwaarden. Het bepaalt dat wanneer de betaling niet verricht is binnen dertig dagen na het verstrijken van de betalingstermijn en dit door de schuld van de aanbestedende overheid, de opdrachtnemer het uitvoeringstempo kan vertragen of de uitvoering kan onderbreken, na zijn beslissing te hebben gemeld overeenkomstig de in het derde lid vermelde voorwaarden.
Deze beslissing moet evenwel gerechtvaardigd zijn op grond van de omvang van de achterstallige betalingen.
In dat geval heeft de opdrachtnemer recht op een termijnverlenging en eventueel een schadevergoeding, volgens de voorwaarden van het tweede lid.
Korting wegens minderwaarde
```

### procurement-execution-rules-2013 p-7fc615792ba14bb551faa544 (context by lk-854df95f-61da-4218-9f13-0d588d100e15)

```text
Art. 71. Dit artikel neemt de inhoud over van artikel 20, § 9, van de Algemene aannemingsvoorwaarden, betreffende de mogelijkheid voor de aanbestedende overheid om prestaties te aanvaarden die minieme afwijkingen vertonen ten opzichte van de niet-essentiële voorwaarden van de opdracht, tegen korting wegens minderwaarde.
Compensatie
```

### procurement-execution-rules-2013 p-ff7b03ef762392d0bfadf8bd (context by lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 86. § 1. De vertragingsboetes worden berekend op grond van de formule :
R = 0,45 x ((M x n2) / N2)
waarin :
R = het bedrag van de toe te passen boete;
M = het oorspronkelijke opdrachtbedrag;
N = het aantal werkdagen vastgesteld voor de uitvoering bij de aanvang van de opdracht;
n = het aantal dagen vertraging.
Indien de factor M evenwel niet meer bedraagt dan vijfenzeventig duizend euro terwijl N niet groter is dan honderd en vijftig dagen, wordt de noemer N2 door 150 x N vervangen.
§ 2. Indien de uitvoeringstermijn een gunningscriterium van de opdracht vormt, wordt de berekeningswijze van de vertragingsboetes vastgesteld in de opdrachtdocumenten. Zo niet is de formule van paragraaf 1 van toepassing.
§ 3. Wanneer de uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt het getal N in de formule conventioneel verkregen door het aantal dagen van de uitvoeringstermijn te vermenigvuldigen met 0,7. In het verkregen product wordt naar beneden afgerond.
§ 4. Wanneer de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn N en een eigen bedrag M, wordt voor de toepassing van de boeten elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
§ 5. Indien de opdracht niet uit delen of fasen in de zin van paragraaf 4 bestaat, doch de opdrachtdocumenten gedeeltelijke uitvoeringstermijnen bepalen zonder dat deze daarom ook bindend zijn, moeten deze termijnen als louter indicatief worden beschouwd voor de uitvoering van de opdracht en wordt voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in die documenten daartoe voorziene boetes of indien geen dergelijke bepaling voorkomt, door boetes die volgens de in de paragrafen 1 en 2 bedoelde formule zijn berekend en waarin de factoren M en N op de gehele opdracht betrekking hebben. De hoogste boete voor elke gedeeltelijke uitvoeringstermijn van P werkdagen bedraagt evenwel :
(M / 20) x (P / N)
Indien een gedeeltelijke uitvoeringstermijn niet in werkdagen is uitgedrukt, wordt paragraaf 3 toegepast.
§ 6. Het totaalbedrag van de vertragingsboetes dat op een opdracht wordt toegepast, mag niet hoger zijn dan vijf procent van het bedrag M, zoals bepaald in paragraaf 1. Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, kunnen de opdrachtdocumenten het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn.
De boetes waarvan het totaal geen vijfenzeventig euro per opdracht bereikt, worden niet aangerekend.
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-bf355b96ce2626d94c21c835 (cited by lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 87.§ 1. Wanneer wordt vastgesteld dat de aannemer in gebreke is gebleven vóór het aanvangsbevel van de werken is afgeleverd, staat het uitblijven van dit bevel de toepassing van ambtshalve maatregelen niet in de weg.
Ingeval de werken reeds aangevat zijn, legt de in gebreke gebleven aannemer zijn werken stil vanaf de dag die hem wordt aangeduid. Alle werken die daarna wordt uitgevoerd, blijven kosteloos verworven door de aanbestedende overheid.
Nadat de aannemer hiervoor wordt opgeroepen, wordt de staat van de werken, het materieel en de materialen die op de bouwplaats zijn aangevoerd, opgemaakt.
De [2 aanbesteder]2 kan overgaan tot elke bouw of sloping of tot het nemen van elke andere maatregel die zij voor het behoud en de goede uitvoering van de werken nodig acht.
Behalve bij verbreking van de opdracht, is de [2 aanbesteder]2 gerechtigd, tegen vergoeding, van het materieel en de materialen van de aannemer waarvan zij hem de lijst bezorgt, gebruik te maken om de opdracht voort te zetten of te doen voortzetten.
De aannemer is verplicht binnen de kortst mogelijke tijd zijn materieel en materialen welke de [2 aanbesteder]2 niet wenst te behouden, van de bouwplaats te verwijderen.
De aannemer mag de voor zijn rekening verrichte werken volgen, evenwel zonder de uitvoering van de bevelen van de [2 aanbesteder]2 te hinderen.
De berichten betreffende de plaats en datum voor de oplevering van het voor zijn rekening uitgevoerde bouwwerk, worden aan de in gebreke gebleven aannemer betekend, hetzij bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. Ingeval de maatregelen bedoeld in artikel 47, § 2, eerste lid, 2° en 3°, worden toegepast, worden de vertragingsboetes voor hun maximum bedrag opgelegd, overeenkomstig artikel 86, § 6.
Buiten het bedrag van de straffen, de boetes wegens laattijdige uitvoering en de slopingskosten, vallen de extra kosten ingevolge de nieuwe wijze van uitvoering ten laste van de in gebreke gebleven aannemer.
De voornoemde extra kosten maken het positief verschil uit tussen, enerzijds, het bedrag van de van ambtswege uitgevoerde werken desgevallend verhoogd met de belasting op de toegevoegde waarde en, anderzijds, het bedrag desgevallend verhoogd met de belasting op de toegevoegde waarde dat door de in gebreke gebleven aannemer voor die werken zou zijn aangerekend. Indien dat verschil negatief uitvalt, blijft het verworven door de [2 aanbesteder]2.
Komen niet in aanmerking voor de berekening van de extra kosten voor de werken voor rekening van de in gebreke gebleven aannemer :
1° binnen de perken van artikel 80, § 1, de werken in meer of in min die van ambtswege door de [2 aanbesteder]2 werden bevolen na kennisgeving van de beslissing tot het nemen van maatregelen van ambtswege;
2° [4 de prijsherzieningen bedoeld in artikel 38/7, § 1;]4
3° de nieuwe eenheidsprijzen overeengekomen met de aannemer belast met de uitvoering van de opdracht voor rekening, bij toepassing van artikel 80, § 2, en 81.
Vallen eveneens voor rekening van de in gebreke gebleven aannemer, de kosten van het voor rekening aangaan van de nieuwe opdracht of opdrachten. Ongeacht de voor de opdracht of opdrachten gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht of opdrachten aangerekend, zonder vijftien duizend euro te overschrijden.
§ 3. Wanneer de aannemer gedurende de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 1, niet nakomt, kan de [2 aanbesteder]2, na ingebrekestelling bij proces-verbaal overeenkomstig artikel 44, § 2, de herstellings- en verbouwingswerken voor rekening van de in gebreke gestelde aannemer uitvoeren of doen uitvoeren.
Hetzelfde geldt wanneer de aannemer bij het verstrijken van de waarborgtermijn zijn verplichtingen overeenkomstig artikel 84, § 2, niet nakomt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-8d82c9f6a3a69ce72bbd158e (cited by lk-89283e42-d65c-4d71-9a43-efee66967e49, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 41, 004; Inwerkingtreding : 30-06-2017>
Inhoudingen voor niet betaalde lonen, sociale lasten en belastingen die zijn verschuldigd
```

### procurement-execution-rules-2013 p-af86fce8790174f8a89b647a (context by lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63)

```text
Art. 75.§ 1. Onverminderd de bepalingen van artikel 83 met betrekking tot het dagboek van de werken, oefent de [2 aanbesteder]2 de controle uit op de werken met name door het afleveren van dienstbevelen of het opstellen van processen-verbaal. De dienstbevelen, de processen-verbaal en alle andere akten of documenten betreffende de opdracht worden aan de aannemer betekend, hetzij bij een [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, hetzij via een schriftelijk stuk waarvan de aannemer de ontvangst bevestigt.
§ 2. De aannemer neemt persoonlijk de leiding van en het toezicht op de werken op zich of wijst hiervoor een gemachtigde aan.
De draagwijdte van het mandaat van de gemachtigde wordt schriftelijk door de aannemer aan de [2 aanbesteder]2 medegedeeld, die hiervoor een ontvangstbewijs aflevert.
De [2 aanbesteder]2 is gerechtigd te allen tijde de gemachtigde te doen vervangen.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Uitvoeringstermijnen
```

### procurement-execution-rules-2013 p-9656dc660c20914187b804f8 (cited by lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63)

```text
Art. 76.§ 1. De uitvoeringstermijn kan betrekking hebben op de volledige opdracht. De opdracht kan ook uit verschillende delen of fasen bestaan, ieder met een eigen uitvoeringstermijn en een eigen bedrag. Indien de opdracht niet uit delen of fasen bestaat kunnen de opdrachtdocumenten bovendien gedeeltelijke uitvoeringstermijnen bepalen die al dan niet bindend zijn.
§ 2. De [2 aanbesteder]2 bepaalt de aanvangsdatum van de werken. Behalve voor de opdrachten die gedurende de winterperiode worden gegund en waarvan de uitvoering tot het gunstige seizoen moet worden uitgesteld, moet de aanvangsdatum van de werken gelegen zijn :
1° voor gewone werken waarvan de aannemingssom overeenstemt met of lager ligt dan klasse 5 van de reglementering houdende regeling van de erkenning van aannemers van werken : tussen de vijftiende en zestigste dag volgend op de dag van de sluiting van de opdracht;
2° voor de werken waarvan de aannemingssom overeenstemt met of hoger ligt dan klasse 6 van dezelfde reglementering : tussen de dertigste en de vijfenzeventigste dag volgend op de dag van de sluiting van de opdracht;
3° voor de werken waarvan de aannemingsom overeenstemt met of lager ligt dan klasse 5 van dezelfde reglementering doch waarvoor bijzondere technieken of materialen moeten worden aangewend, zijn de modaliteiten van 2° van toepassing. De opdrachtdocumenten vermelden of dat geval op de opdracht toepasselijk is.
Er moeten minstens vijftien dagen verlopen tussen de verzending van de brief waarin de aanvang van de werken wordt vastgesteld en de hiervoor bepaalde datum. Deze bepaling geldt echter niet :
1° in geval van dringendheid;
2°[4 behoudens andersluidende bepaling in de opdrachtdocumenten, voor elke andere dan de eerste fase of het eerste deel van eenzelfde opdracht;]4
3° voor de opdrachten die volgen op een eerste opdracht, gesloten met dezelfde aannemer op basis van een raamovereenkomst.
De aannemer is verplicht de werken aan te vangen op de dag die hem werd medegedeeld en deze regelmatig voort te zetten zodat zij volledig binnen de contractueel bedongen uitvoeringstermijn zullen voltooid zijn.
§ 3. De aannemer heeft het recht de verbreking van de opdracht te eisen wanneer de [2 aanbesteder]2 de aanvangsdatum van de werken niet heeft vastgesteld na het verstrijken van de honderdtwintigste of honderdvijftigste dag na het sluiten van de opdracht, naargelang de bovengenoemde respectieve termijnen van zestig of vijfenzeventig dagen op de opdracht van toepassing zijn. De aannemer kan de verbreking van de opdracht bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aanvragen binnen een termijn van maximum dertig dagen na de betekening van het bevel om de werken aan te vatten.
§ 4. Wanneer de uitvoeringstermijn in werkdagen is bepaald, worden als zodanig niet beschouwd :
1° de zaterdagen behalve deze waarop de aannemer heeft of had moeten werken omwille van de verdeling van de arbeidsduur op de bouwplaats;
2° de zondagen en wettelijke feestdagen;
3° de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald bij koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst;
4° de dagen waarop, zoals aanvaard door de [2 aanbesteder]2, het werken wegens ongunstige weersomstandigheden of de gevolgen ervan gedurende ten minste vier uren onmogelijk was of zou zijn geweest.
Indien de uitvoeringstermijn van de opdracht evenwel om economische redenen niet in werkdagen is uitgedrukt maar in dagen, weken, maanden of jaren, of van de ene datum tot de andere of tegen een bepaalde einddatum, worden alle dagen zonder onderscheid in deze termijn gerekend. Zo de oorspronkelijke uitvoeringstermijn in dit geval de tachtig dagen niet overschrijdt, is de verplichte vakantieperiode verondersteld niet in deze uitvoeringstermijn te zijn begrepen, voor zover deze vakantieperiode tijdens de uitvoeringstermijn plaatsvindt.
§ 5. Indien de aannemer buiten de bij wet gestelde perken moet werken, laat hij de [2 aanbesteder]2 over de werkelijkheid van deze toestand oordelen en vraagt hij daarvoor bij de bevoegde overheden de nodige toelatingen aan.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
```

### procurement-execution-rules-2013 p-1b2002b20fb1dea971c759f1 (cited by lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a, lk-8e2be9e6-acae-4893-87cd-4f79d39fdb63)

```text
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 37, 004; Inwerkingtreding : 30-06-2017>
Ter beschikking stellen van gronden en lokalen
```

### procurement-execution-rules-2013 p-f9ccf6a71aa8d888c875406b (context by lk-8cf15c0e-cc39-45ed-8184-4b0e5e51d67a)

```text
Art. 77.Het terrein dat door de werken of het bouwwerk wordt ingenomen, wordt door de [1 aanbesteder]1 gratis ter beschikking gesteld van de aannemer. Buiten dat terrein zorgt de aannemer er zelf voor dat hij de beschikking krijgt over de gronden, die hij voor de uitvoering van de opdracht nodig acht. Wil de [1 aanbesteder]1 de aannemer deze gronden geheel of ten dele verschaffen, dan wordt dit aangeduid in de opdrachtdocumenten.
Wanneer lokalen ter beschikking van de aannemer gesteld worden voor om het even welk gebruik, moet hij die lokalen in goede staat houden zolang hij ze in gebruik heeft, en moet hij ze desgevraagd op het einde van de opdracht in hun oorspronkelijke staat herstellen.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Voorwaarden betreffende het personeel
```

### procurement-execution-rules-2013 p-65abd6557213ee974f545c60 (context by lk-99445b26-ba82-4e45-94d7-6363a9aea5db)

```text
Art. 89.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Vondsten tijdens de werken
```

### procurement-execution-rules-2013 p-f6087ee65650b177bea414b4 (cited by lk-99445b26-ba82-4e45-94d7-6363a9aea5db, lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 90.Iedere vondst van enig belang tijdens het graaf- of slopingswerk wordt onverwijld ter kennis gebracht van de [1 aanbesteder]1.
In afwachting van een beslissing van de [1 aanbesteder]1 en zonder afbreuk te doen aan zijn recht op schadevergoeding, onderbreekt de aannemer de uitvoering van de werken in de onmiddellijke omgeving van de vondst en verbiedt elke toegang.
De kunstvoorwerpen, de oudheidkundige-, natuurhistorische-, numismatieke voorwerpen of andere die een wetenschappelijke waarde hebben evenals de zeldzame en kostbare voorwerpen die bij het graaf- of het slopingswerk worden gevonden, worden, in afwachting van het bepalen van de eigendomsrechten op grond van de toepasselijke wetgeving, ter beschikking van de leidend ambtenaar of van haar gemachtigde gehouden, behoudens andersluidende bepaling in de opdrachtdocumenten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Opleveringen en waarborg
```

### procurement-execution-rules-2013 p-375cfcf4f68cfc1c25876d90 (context by lk-9b9906f4-c3cf-48c2-a8c7-95dcd6c6e414)

```text
Art. 68. Dit artikel stemt overeen met artikel 15, § 3, van de Algemene aannemingsvoorwaarden, mits twee preciseringen.
In de eerste plaats wordt verduidelijkt, wat momenteel impliciet vermeld is, dat de betalingstermijn geschorst wordt in geval van verzet tegen de betaling of van bewarend derdenbeslag ten laste van de opdrachtnemer. Volgens een tweede precisering eindigt de schorsing op de dag dat de aanbestedende overheid verwittigd wordt dat het beletsel tegen de betaling is opgeheven.
Intrest voor laattijdige betaling en vergoeding voor invorderingskosten
```

### procurement-execution-rules-2013 p-545e12fb15b9e17ee372b01b (context by lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736)

```text
Art. 38/19. [1 De aanbesteder die een wijziging doorvoert zoals bepaald in de artikelen 38/1 en 38/2 aan een opdracht waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor Europese bekendmaking, maakt hiervan een aankondiging bekend in het Publicatieblad van de Europese Unie en in het Bulletin der Aanbestedingen, dat de inlichtingen bevat opgenomen in bijlage 2. De aanbesteder maakt hierbij gebruik van de elektronische standaardformulieren opgemaakt en ter beschikking gesteld door de federale overheidsdienst Beleid en Ondersteuning op basis van de uitvoeringsverordening van de Europese Commissie in verband met de vaststelling van standaardformulieren voor de bekendmaking van aankondigingen op het gebied van overheidsopdrachten.
In afwijking van het eerste lid moeten de in het eerste lid bedoelde wijzigingen voor de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid, niet bekendgemaakt worden in het Publicatieblad van de Europese Unie.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 21, 004; Inwerkingtreding : 30-06-2017>
Afdeling 6. - Controle en toezicht op de opdracht
Draagwijdte van de controle en het toezicht
```

### procurement-execution-rules-2013 p-1c0c21fba332112d6ec2898a (cited by lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736)

```text
Art. 39.De [1 aanbesteder]1 kan met alle geëigende middelen overal toezicht laten houden of controle laten uitvoeren op de voorbereiding of de uitvoering van de prestaties.
De opdrachtnemer is verplicht alle noodzakelijke inlichtingen en faciliteiten aan de gemachtigden van de [1 aanbesteder]1 te verstrekken voor het vervullen van hun taak.
De opdrachtnemer kan zich op het door de [1 aanbesteder]1 uitgevoerde toezicht of controle niet beroepen om van zijn aansprakelijkheid te worden ontheven wanneer de prestaties uit hoofde van één of ander gebrek naderhand zouden worden geweigerd.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Controle van de hoeveelheden
```

### procurement-execution-rules-2013 p-225c89d741b8e0b6d291bb9c (context by lk-9df8ff70-6145-40b2-8ba4-2fdc331e3736)

```text
Art. 40.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Soorten keuringen
```

### procurement-execution-rules-2013 p-c47c54acaac189ebdb465ee6 (context by lk-a2b90934-7f67-4fc1-af51-888404f3636d)

```text
Art. 32.Behoudens andersluidende bepaling in de opdrachtdocumenten, indien de opdracht één of meer verlengingen omvat [1 als bedoeld in artikel 57, tweede lid, van de wet]1 of in artikel 33, § 2, van de wet defensie en veiligheid, al naargelang, wordt de borgtocht die voor de oorspronkelijke opdracht werd gesteld, van rechtswege overgedragen op de verlengde opdracht.
Het bedrag ervan kan eventueel worden aangepast overeenkomstig artikel 28.
----------
(1)<KB 2018-04-15/01, art. 10, 005; Inwerkingtreding : 28-04-2018>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-15d3b25029a75c6db3342d78 (cited by lk-a2b90934-7f67-4fc1-af51-888404f3636d)

```text
Art. 33.[2 Indien de aanbesteder de voorlopige en/of definitieve oplevering aanvaardt, wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend.]2
In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas, aan de openbare instelling die een gelijkaardige functie vervult, aan de kredietinstelling of aan de verzekeringsonderneming, al naargelang. Na deze termijn heeft de opdrachtnemer recht op de betaling :
1° hetzij van een intrest, die in geval van storting in speciën of publieke fondsen, overeenkomstig artikel 69, § 1, wordt berekend op de neergelegde bedragen, eventueel verminderd met de gestorte intrest door de Deposito- en Consignatiekas of door een openbare instelling die een gelijkaardige functie vervult. De aanvraag tot teruggave van de borgtocht geldt in dat geval als schuldvordering voor de betaling van deze intrest;
2° hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>
```

### procurement-execution-rules-2013 p-b6d2ee892029821a5abe586c (context by lk-a2b90934-7f67-4fc1-af51-888404f3636d, lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 33/1. [1 In het afzonderlijk elektronisch formulier dat daartoe opgemaakt wordt door de Federale Overheidsdienst Beleid en Ondersteuning, vullen aanbesteders de velden betreffende de borgtocht in. Dit formulier moet ingevuld worden naar aanleiding van de in de artikelen 62, eerste lid, en 143, § 1, eerste lid, van de wet bedoelde aankondiging van gegunde opdracht, dan wel naar aanleiding van de in de artikelen 62, tweede lid, en 143, § 1, tweede lid, van de wet bedoelde vereenvoudigde aankondiging van gegunde opdracht.
De aanbesteders geven in het elektronisch formulier aan of een borgtocht vereist is en vermelden het bedrag hiervan.]1
----------
(1)<Ingevoegd bij KB 2023-09-04/06, art. 3, 006; Inwerkingtreding : 01-11-2023>
Afdeling 4. - Opdrachtdocumenten
Conforme uitvoering
```

### procurement-execution-rules-2013 p-2aeb1a2342c857e66d1a1ae1 (context by lk-a2b90934-7f67-4fc1-af51-888404f3636d)

```text
Art. 94.De prijs van de werken die tijdens een aan de aannemer te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8840)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de aannemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-5e6464ec498059f16dc1e739 (context by lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 83.§ 1. Een dagboek van de werken, opgemaakt in de door de [2 aanbesteder]2 aanvaarde vorm en door de aannemer geleverd, wordt op elke bouwplaats door de [2 aanbesteder]2 en uitsluitend door haar bijgehouden. Zij tekent er dagelijks onder meer de onderstaande inlichtingen in op :
1° de aanduiding van de weersomstandigheden, de werkonderbrekingen wegens ongunstige weersomstandigheden, de werkuren, het aantal en de hoedanigheid van de op de bouwplaats tewerkgestelde arbeiders, de aangevoerde materialen, het gebruikte materieel, het materieel buiten dienst, de ter plaatse gedane proeven, de verstuurde monsters, de onvoorziene omstandigheden, alsmede de louter toevallige en minder belangrijke bevelen aan de aannemer;
2° de gedetailleerde notities van alle op de bouwplaats controleerbare elementen, die nuttig zijn voor het berekenen van de aan de aannemer te verrichten betalingen, zoals uitgevoerde werken, uitgevoerde hoeveelheden, aangevoerde producten die in rekening mogen worden gebracht. Deze gedetailleerde notities maken integraal deel uit van het dagboek van de werken, maar kunnen in voorkomend geval in bijlagen van het dagboek worden opgetekend;
3° in voorkomend geval, de gegevens en opmerkingen die overeenstemmen met de inhoud van het coördinatiedagboek als bedoeld in de regelgeving betreffende de tijdelijke of mobiele bouwplaatsen.
§ 2. Onverminderd de eventuele verplichtingen inzake het bijhouden van het coördinatiedagboek, staat het de [2 aanbesteder]2 vrij geen dagboek van de werken of een gedeelte ervan bij te houden. In dat geval vermeldt zij dat in de opdrachtdocumenten.
Evenwel dienen de gedetailleerde notities steeds te worden bijgehouden ingeval van opdrachten tegen andere dan globale prijzen.
§ 3. De inlichtingen vermeld in het dagboek van de werken en in de gedetailleerde notities zijn afkomstig van de [2 aanbesteder]2, de aannemer en, in voorkomend geval, van de coördinator inzake veiligheid en gezondheid. Op verzoek van de aanbestedende overheid verstrekt de aannemer alle nuttige inlichtingen voor het regelmatig bijhouden van het dagboek van de werken.
De vermeldingen in het dagboek van de werken en in de gedetailleerde notities worden ondertekend door de [2 aanbesteder]2 en medeondertekend door de aannemer of zijn vertegenwoordiger, alsook, in voorkomend geval, door de coördinator inzake veiligheid en gezondheid.
§ 4. Indien hierover onenigheid is, maakt de aannemer bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, verzonden binnen de vijftien dagen na de betwiste vermelding of gedetailleerde notities, zijn opmerkingen aan de [2 aanbesteder]2 bekend. Hij formuleert zijn opmerkingen op duidelijke en omstandige wijze.
Indien hij zijn opmerkingen niet mededeelt op de wijze en binnen de termijn zoals hierboven beschreven, wordt de aannemer geacht akkoord te gaan met de vermeldingen in het dagboek van de werken en in de gedetailleerde notities.
Wanneer deze opmerkingen niet als gegrond worden beschouwd, wordt de aannemer hierover per [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 ingelicht.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de aannemer
```

### procurement-execution-rules-2013 p-53eb6b234052217936e49e2a (cited by lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 84. § 1. De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken.
Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden.
Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt.
§ 2. Vanaf de voorlopige oplevering en onverminderd de bepalingen van paragraaf 1 betreffende zijn verplichtingen gedurende de waarborgtermijn, is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek.
Middelen van optreden
Vermoeden van bedrog of slecht werk
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-133932760616fa7b1e1c925c (context by lk-ae5d6ae9-43b0-4b4f-a21e-00f7bdd2a69a)

```text
Art. 88.Wanneer lonen of sociale zekerheidsbijdragen, evenals de bijhorende belastingen, verschuldigd voor het personeel dat op de bouwplaats is of was tewerkgesteld en door een dienstcontract aan die aannemer of aan één van zijn onderaannemers is of was verbonden, of nog, aan de aannemer of aan één van zijn onderaannemers ter beschikking werd gesteld, niet zijn betaald, dan houdt de [1 aanbesteder]1 ambtshalve het brutobedrag van de achterstallige lonen en bijdragen in op de aan de aannemer verschuldigde bedragen.
De [1 aanbesteder]1 betaalt die achterstallige lonen en maakt de sociale zekerheidsbijdragen alsmede de afhoudingen betreffende de inkomstenbelasting op die achterstallige lonen rechtstreeks over aan de rechthebbenden.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Incidenten bij de uitvoering
```

### procurement-execution-rules-2013 p-d1c98377efcde7b8b373d0af (cited by lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 34.De werken, leveringen en diensten dienen in alle opzichten overeen te stemmen met de opdrachtdocumenten. Zelfs bij ontstentenis van technische specificaties in de opdrachtdocumenten, voldoen ze op alle punten aan de regels van de kunst.
[1 ...]1
[1 ...]1
----------
(1)<KB 2014-02-07/10, art. 69, 002; Inwerkingtreding : 03-03-2014>
Plannen, documenten en voorwerpen opgemaakt door de aanbestedende overheid
```

### procurement-execution-rules-2013 p-6882f87e78dc4abd2e38dfdd (context by lk-b3c087d4-8e04-46e0-9c06-d2f27c7a06ee)

```text
Art. 35.§ 1. [1 Indien hij dit vraagt, ontvangt de opdrachtnemer kosteloos en zo mogelijk op elektronische wijze een volledig stel kopijen van de plannen die als basis voor de gunning van de opdracht hebben gediend. De aanbesteder is verantwoordelijk voor de overeenstemming van de kopijen met de oorspronkelijke plannen.
Wanneer gebruik wordt gemaakt van de onderhandelingsprocedure zonder voorafgaande bekendmaking of de onderhandelingsprocedure zonder voorafgaande oproep tot mededinging, verkrijgt de opdrachtnemer op zijn vraag kosteloos en zo mogelijk op elektronische wijze een kopij van de opdrachtdocumenten.]1
De opdrachtdocumenten vermelden welke andere documenten en voorwerpen ter beschikking van de opdrachtnemer kunnen worden gesteld om zijn werk te vergemakkelijken. Ze bevatten ook de voorwaarden en voorschriften voor de beschikbaarstelling en, in voorkomend geval, voor de terugbezorging van deze documenten en voorwerpen.
De bovenstaande bepalingen zijn eveneens van toepassing wanneer materieel ter beschikking van de opdrachtnemer wordt gesteld.
§ 2. [1 De opdrachtnemer bewaart alle docu men ten en informatie-uitwisseling met betrek king tot de gunning en de uit voe ring van de opdracht en houdt die ter beschikking van de aanbesteder tot de definitieve oplevering.]1
----------
(1)<KB 2017-06-22/01, art. 19, 004; Inwerkingtreding : 30-06-2017>
Detail- en werktekeningen opgemaakt door de opdrachtnemer
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-10b543eb2f4ecf0c07a452cf (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de niet-residentiële gebouweenheid een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-a91b17d295c00e22315f4461 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
De personeelsleden van het VEKA worden aangesteld om de nodige controles met betrekking tot de openbaredienstverplichtingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, uit te voeren, alsook om de overtredingen van de bepalingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, op te sporen. Zij kunnen zich daarbij laten bijstaan door organisaties en personen die zij daartoe hebben aangewezen op grond van hun deskundigheid.
Het VEKA kan op elk moment bij de elektriciteitsdistributienetbeheerder of bij de beheerder van het plaatselijk vervoernet van elektriciteit alle inlichtingen en gegevens, inclusief individuele premiedossiers, opvragen die nodig zijn voor de uitvoering van de controle. De elektriciteitsdistributienetbeheerders bezorgen het VEKA op eenvoudig verzoek alle gevraagde informatie.
Met een schriftelijke en voorafgaande toestemming van de bewoner van een woning, wooneenheid of woongebouw of, in voorkomend geval, van de gebruiker van een ander gebouw dan een woning, wooneenheid of woongebouw kunnen de personeelsleden van het VEKA ter plaatse nagaan of aan de voorwaarden tot het verkrijgen van een premie, kortingbon of energiescan is voldaan.
Personeelsleden van het VEKA kunnen andere hen ter beschikking staande officiële documenten en gegevensbronnen, zoals de energieprestatiedatabank en de energieprestatiecertificaten zelf, consulteren om na te gaan of vermeldingen in premie-aanvraagdossiers correct zijn.
Als het VEKA vaststelt dat voor een elektriciteitsdistributienetbeheerder de op grond van artikel 6.4.1/12 uitgekeerde bedragen hoger zijn dan hetgeen nodig is ter dekking van de kosten voor de uitvoering van die openbaredienstverplichtingen, dan worden de eventueel onterecht uitgekeerde vergoedingen teruggevorderd.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in deze afdeling, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU verenigbaar is en houdt die gegevens ter beschikking van de Europese Commissie.
```

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2009 p-151898f73f0baf29dd0fcc02 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
78° leverancier : elke natuurlijke persoon of rechtspersoon die aan afnemers elektriciteit of aardgas verkoopt behoudens indien de verkoop plaatsvindt via een directe lijn, een directe leiding of privédistributienet;
78°/1 leveringscontract met een vaste looptijd en een vaste prijs: een contract voor de levering van elektriciteit of aardgas tussen een leverancier en een afnemer dat garandeert dat de contractuele voorwaarden, inclusief de prijs, voor de duur van het contract ongewijzigd blijven, maar dat voor een vaste prijs een piek- en dalprijsvariatie kan bevatten, en waarbij veranderingen in de uiteindelijke factuur uitsluitend het gevolg kunnen zijn van elementen die niet door de leveranciers worden bepaald, zoals belastingen, heffingen en openbaredienstverplichtingen;
79° lokale adviescommissie : commissie als vermeld in artikel 7 van het decreet van 20 december 1996 tot regeling van het recht op minimumlevering van elektriciteit, gas en water;
79° /0 lokale congestie: een situatie waarin een element van het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het koppelpunt met het plaatselijk vervoernet van elektriciteit of het transmissienet niet alle fysieke stromen kan opvangen zonder de operationele veiligheid in gevaar te brengen;
79° /1 lopende projecten : projecten met startdatum tot en met de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
80° m3(n) : de hoeveelheid gas die, bij een temperatuur van nul graden Celsius en onder absolute druk van 1,01325 bar, een volume van één kubieke meter inneemt;
80° /1 marktdeelnemer: een natuurlijke persoon of rechtspersoon die elektriciteit aankoopt, verkoopt of produceert, flexibiliteits- of aggregatiediensten verleent of energieopslagdiensten exploiteert, met inbegrip van het plaatsen van handelsorders op een of meer elektriciteitsmarkten of op de markt voor lokale congestie, inclusief op balanceringsmarkten;
81° marktpartij : producent, aardgasinvoerder, distributienetbeheerder, beheerder van het plaatselijk vervoernet van elektriciteit, transmissienetbeheerder, de beheerder van het vervoernet, werkmaatschappij, aanbieder van energiediensten, leverancier, tussenpersoon, intermediair bij de aankoop van energie, energiegemeenschap van burgers, hernieuwbare-energiegemeenschap, bevrachter, dienstverleners van flexibiliteit, aanvrager van flexibiliteit, aggregatoren of evenwichtsverantwoordelijke;
82° marktintroductieproject : project voor het installeren en monitoren van het gebruik van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën die nog niet ruim verspreid zijn in het Vlaamse Gewest, door een particulier, een niet-commerciële instelling, een publiekrechtelijke persoon of een onderneming, die niet de ontwikkelaar, fabrikant of distributeur ervan is;
82° /1 meetgegevens: gegevens die verkregen worden door of gebaseerd zijn op een telling of meting door middel van een meetinrichting;
83° melding : de verplichte melding van de handelingen aan het college van burgemeester en schepenen, vermeld in artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
84° met een onderneming geassocieerde ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders, waarin de onderneming een deelneming bezit en waarin ze een invloed van betekenis uitoefent op de oriëntatie van het beleid; behoudens tegenbewijs wordt een invloed van betekenis vermoed als de stemrechten die aan deze deelneming verbonden zijn één vijfde of meer vertegenwoordigen van het totaal aantal stemrechten van de aandeel-houders of vennoten van deze ondernemingen;
85° met een onderneming verbonden ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders :
a) waarover de onderneming een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, uitoefent;
b) die een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, over de onderneming uitoefenen;
c) waarmee de onderneming een consortium, vermeld in het Wetboek van vennootschappen, vormt;
d) die, bij weten van haar bestuursorgaan, onder de controle staan van de ondernemingen, vermeld in a), b) en c) ;
86° middelgrote onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
```

### flemish-energy-decree-2009 p-33f5f7bab4c49d41e140256f (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
a) minder dan 250 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 50 miljoen euro of een jaarlijks balanstotaal van maximaal 43 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
86° /1 middenspanning: een nominaal spanningsniveau van meer dan 1000 volt en lager dan 30 kilovolt;
87° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
88°...
89° net : distributienet, plaatselijk vervoernet van elektriciteit, transmissienet, met inbegrip van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, vervoersnet, gesloten distributienet of privédistributienet;
90° netbeheerder : een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit;
91° neteigenaar : eigenaar van een net;
91°/1 netgebruiker : een natuurlijke persoon of rechtspersoon die elektriciteit of aardgas injecteert op of afneemt van een distributienet;
91° /2 netto-afname: de afname op een toegangspunt verminderd met de injectie van een productie-installatie aangesloten op hetzelfde toegangspunt;
92° niet-commerciële instellingen : scholen, universiteiten, verzorgingsinstellingen en andere gemeenschapsdiensten, verenigingen van mede-eigenaars, kerkfabrieken, verenigingen zonder winstoogmerk en feitelijke verenigingen die een filantropisch, wetenschappelijk, technisch of pedagogisch doel nastreven op het gebied van energie, milieubescherming of bestrijding van sociale uitsluiting;
92°/0 niet-energetisch verbruik: het gebruik van een brandstof als grondstof in een industrieel proces of als smeermiddel, vet, bitumen of oplosmiddel, maar niet voor het produceren van energie als primair doel;
92° /1 niet-frequentiegerelateerde ondersteunende dienst: een dienst die wordt gebruikt door een transmissie- of distributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit voor spanningsregeling in stationaire toestand, snelle blindstroominjecties, inertie voor plaatselijke netstabiliteit, kortsluitstroom of inzetbaarheid in eilandbedrijf;
92° /1/0 niet-gereserveerde technische flexibiliteit: onmiddellijke, als alle commerciële middelen, tenzij de aankoop ervan economisch niet efficiënt is, zijn uitgeput, flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder onvoorziene uitzonderlijke netuitbatingsomstandigheden, al dan niet met een gereguleerde compensatie als vermeld in artikel 4.1.17/5, § 2, eerste lid;
92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:
a) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
b) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
c) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
d) industriële gebouwen;
```

### flemish-energy-decree-2009 p-f172cd927ed50343734f4904 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
e) werkplaatsen;
f) ...;
g) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;
h) elektriciteitscabines;
92° /1/1 nieuwe groenestroominstallatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk elektriciteit uit hernieuwbare energiebronnen opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een groenestroominstallatie;
92° /1/2 nieuwe productie-installatie: een nieuwe groenestroominstallatie of een nieuwe warmte-krachtinstallatie;
92° /2 nieuwe projecten : projecten met startdatum na de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
92° /2/1 nieuwe warmtekracht-installatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk in één proces thermische warmte en elektrische of mechanische energie opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een warmtekracht-installatie;
92° /3 noodgroep: generatoren die uitsluitend tot bedoeling hebben om kritische belasting te voeden bij netuitval, en die verder enkel netgekoppeld worden om te testen of om een aanzienlijk of systematisch onevenwicht in de Belgische regelzone op te vangen zoals onder de tertiaire reserve omschreven in het koninklijk besluit van 19 december 2002 houdende een technisch reglement voor het beheer van het transmissienet van elektriciteit en de toegang ertoe;
92°/3/1 noodkoopwoning: een woning die uitsluitend door één of meer noodkopers en hun inwonende gezinsleden, die met de noodkopers een gemeenschappelijke huishouding voeren, als hoofdverblijfplaats gebruikt wordt zoals blijkt uit de inschrijvingen in het bevolkingsregister en die gekenmerkt wordt door structurele problemen op het vlak van veiligheid, gezondheid en/of kwaliteit en waaraan belang- rijke werkzaamheden moeten worden uitgevoerd:
a) die gericht zijn op een verbetering van de energieprestaties, gecombineerd met structurele en bouwfysische ingrepen en die tot doel hebben om het goed te laten beantwoorden aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021; en
b) waarvan de financiering middels een marktconforme lening aanleiding zou geven tot afbetalingsproblemen voor de eigenaar(s)-bewoner(s), zoals blijkt uit een solvabiliteitsonderzoek door het openbaar centrum voor maatschappelijk welzijn;
92°/3/2 noodkoper: de natuurlijke persoon die aan de volgende twee voorwaarden voldoet:
a) de noodkoper is:
1) hetzij alleen of samen met andere noodkopers voor de geheelheid volle eigenaar van een noodkoopwoning;
2) hetzij voor 100 procent de vruchtgebruiker van de noodkoopwoning en minstens ook gedeeltelijk de naakte eigenaar van die noodkoopwoning;
b) de noodkoper gebruikt de noodkoopwoning als hoofdverblijfplaats zoals blijkt uit de inschrijvingen in het bevolkingsregister;
92°/3/3 noodleverancier: een marktpartij die wordt aangewezen om de elektriciteitslevering of aardgaslevering aan afnemers over te nemen van een leverancier die diens activiteiten heeft gestaakt;
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-0488577c61ea1a0f542c1836 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
56° /0 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
56° /1/0 gebouwenpas: het instrument, vermeld in artikel 2, 1°, van het decreet van 30 november 2018 betreffende de gebouwenpas;
56° /1/0/1 gemeenteweg: een openbare weg, vermeld in artikel 2, 6°, van het decreet van 3 mei 2019 houdende de gemeentewegen;
56°/1/1 geothermische energie : energie die in de vorm van warmte onder het vaste aardoppervlak is opgeslagen;
56° /1/2 gereserveerde technische flexibiliteit: de flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden, met een gereguleerde compensatie, vermeld in artikel 4.1.17/5, § 1, eerste lid;
56/1° gemeenschappelijk deel : elke eenheid van aangrenzende lokalen die door meerdere EPB-eenheden samen gebruikt wordt en die behoort tot het beschermd volume van het gebouw;
56°/2 gesloten distributienet : een net dat gebruikt wordt voor de distributie van elektriciteit of aardgas binnen een geografisch afgebakende industriële of commerciële locatie of een geografisch afgebakende locatie met gedeelde diensten, dat, behoudens incidenteel, geen huishoudelijke afnemers van elektriciteit of aardgas voorziet, en dat aan een van de volgende vereisten voldoet :
a) om specifieke technische eisen of veiligheidseisen voorziet het in een geïntegreerde exploitatie of een geïntegreerd productieproces van de verschillende gebruikers van het net;
b) het distribueert primair elektriciteit of aardgas aan de eigenaar of beheerder van het net, of de ondernemingen die daarmee verbonden of geassocieerd zijn.
56° /3 gezondheidsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
57° gestrande kosten : de kosten die ondernemingen moeten dragen ten gevolge van verplichtingen die ze in het verleden zijn aangegaan, maar die ze niet langer kunnen nakomen door de liberalisering van de betrokken sector;
58° groene stroom : elektriciteit die geproduceerd is uit een hernieuwbare energiebron;
59° groene warmte : warmte die geproduceerd is uit een hernieuwbare energiebron;
60° groenestroomcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid elektriciteit heeft opgewekt uit hernieuwbare energiebronnen;
61° groenewarmtecertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode 1 000 kWh warmte heeft opgewekt uit hernieuwbare energiebronnen;
62° grote onderneming : onderneming die niet ressorteert onder de categorie kleine of middelgrote onderneming;
63° haalbaarheidsstudie : studie die de economische, sociale of juridische haalbaarheid van een concreet project onderzoekt;
```

### flemish-energy-decree-2009 p-07e151715ad38b7d0955e0bc (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
64° heffingsjaar : het kalenderjaar waarvoor de heffing, vermeld in titel XIV, is verschuldigd;
65° hernieuwbare energiebronnen: hernieuwbare niet-fossiele energiebronnen, namelijk wind, zon, waaronder thermische zonne-energie en fotovoltaïsche energie, geothermie, de omgeving, de getijden, de golfslagen en andere energie uit de oceanen, waterkracht, biomassa, stortgas, gas van rioolzuiveringsinstallaties en biogas;
65° /1 hernieuwbare-energiegemeenschap: een rechtspersoon die voldoet aan de vereisten, vermeld in artikel 4.8.2;
66° hernieuwbare energietechnologieën : technologieën die gebruikmaken van hernieuwbare energiebronnen;
66° /0 hoofdmeter: analoge meter, elektronische meter of digitale meter die energiestromen minstens meet en weergeeft en als eerste meter op een toegangspunt is aangesloten;
66° /1 hoogspanning: een nominaal spanningsniveau van 30 kilovolt of hoger;
67° huishoudelijke afnemer : elke natuurlijke persoon aangesloten op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1 000 volt of minder, die elektriciteit of aardgas afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit respectievelijk aardgas op het afnamepunt in kwestie werd gesloten door een onderneming, als vermeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
67° /1 huishoudelijke afnemer van thermische energie: elke natuurlijke persoon die thermische energie afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
67° /2 huishoudelijke netgebruiker : een huishoudelijke afnemer of een natuurlijke persoon die aangesloten is op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1000 volt of minder, die elektriciteit opwekt, biogas produceert of aardgas wint om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
68° hulpkrediet : een krediet dat ter beschikking wordt gesteld van een huishoudelijke afnemer, zodra het op de budgetmeter voor elektriciteit of op de budgetmeter voor aardgas opgeladen bedrag opgebruikt is;
68°/1 hydrothermische energie : energie die in de vorm van warmte in het oppervlaktewater is opgeslagen;
68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
68° /2 ingrijpende wijziging: wijziging van een warmte-krachtinstallatie, waarvan de motor ouder is dan tien jaar en/of waarvan de turbine ouder is dan vijftien jaar, en waarbij minstens de motor of de turbine vervangen wordt door een nog niet gebruikte motor of turbine. Indien een warmte-krachtinstallatie uit meerdere motoren of turbines bestaat, dan moeten alle motoren en turbines ouder zijn dan respectievelijk tien of vijftien jaar en moeten alle motoren en turbines vervangen worden door een nog niet gebruikte motor of turbine;
69° injecteren : het inbrengen van elektriciteit of aardgas in een distributienet of het plaatselijk vervoernet van elektriciteit, vanuit een net of door een producent;
69° /1 injecteren van thermische energie: het inbrengen van thermische energie in een warmte- of koudenet vanuit een warmte- of koudenet of door een producent van thermische energie;
70° injectiepunt : punt waar elektriciteit of aardgas in het net wordt geïnjecteerd;
70° /1 injectiepunt van thermische energie: punt waar thermische energie in een warmte- of koudenet wordt geïnjecteerd;
70°/1/1 inspectieprotocol: het document dat de Vlaamse Regering bepaalt en dat de werkwijze vastlegt voor de opmaak van het energieprestatie-certificaat waarin minstens bepaald wordt hoe de inspectie ter plaatse wordt uitgevoerd, alsook hoe de energiedeskundige de gegevens op een uniforme manier verzamelt, meet en omzet bij het gebruik van de certificatiesoftware;
70° /2 intermediair bij de aankoop van energie: elke natuurlijke persoon of rechtspersoon, anders dan een leverancier, die rechtstreeks of onrechtstreeks betrokken is bij het analyseren van contracten, bij het uitvoeren van prijsvergelijkingen waarbij al dan niet van contract kan worden veranderd, bij het samenbrengen van leveranciers en eindafnemers, bij het organiseren van groepsaankopen, bij het toewijzen van energieleveringen aan leveranciers en/of bij het sluiten van energiecontracten voor eindafnemers;
71° internationale luchtvaartbunkers : de hoeveelheid energie die geleverd wordt aan vliegtuigen die op buitenlandse luchthavens vliegen;
```

### flemish-energy-decree-2009 p-8170d0b1b52659f492f9a480 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
72° internationale scheepvaartbunkers : de hoeveelheid energie die geleverd wordt aan schepen die op buitenlandse havens varen;
72/1° K-peilvolume : elke eenheid van aaneengesloten lokalen die in hetzelfde gebouw gelegen zijn, die het voorwerp zijn van werken van dezelfde aard en die moeten voldoen aan dezelfde K-peileis;
73° ...;
74° karakteristiek jaarlijks primair energieverbruik : het conventioneel bepaalde jaarlijkse energieverbruik van een gebouw, uitgedrukt in primaire energie-equivalenten;
74° /0 ketellichaam: het geheel van onderdelen van een stookolieketel die niet instaan voor de verbranding van de brandstof maar wel voor de overdracht van de verbrandingswarmte naar water;
74° /1 klantengroep: iedere groep van distributienetgebruikers die elektriciteit, aardgas of biogas injecteren en/of afnemen van het distributienet en die zich kenmerkt door het type netwerk waarop de netgebruiker is aangesloten, het type aansluiting waarover die netgebruiker beschikt, de automatische compensatie van afgenomen en geïnjecteerde elektriciteit, het jaarverbruik, het type meetinstallatie, het toegangsvermogen, het piekvermogen of door het feit of die netgebruiker al dan niet elektriciteit of biogas injecteert op het netwerk waarop die netgebruiker is aangesloten, door het feit of die netgebruiker aan energiedelen of de verkoop van energie binnen een appartementsgebouw of multifunctioneel gebouw als vermeld in artikel 7.2.1, §1, tweede lid, 1°, en 7.2.3, §2, eerste lid, doet, of door het feit of die netgebruiker een beschermde afnemer is, met dien verstande dat één netgebruiker volgens zijn toegangspunten tot verschillende klantengroepen kan behoren;
75° kleine onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
a) minder dan 50 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 10 miljoen euro of een jaarlijks balanstotaal van maximaal 10 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
75°/1 kolencentrale : elektriciteitsproductie-eenheid waar producten met de GN-codes 2701, 2702, 2703 of 2704, zoals bedoeld in de EG-verordening nr. 2031/2001 van de Europese Commissie van 6 augustus 2001 tot wijziging van bijlage I van EEG-Verordening nr. 2658/87 van de Raad met betrekking tot de tarief- en statistieknomenclatuur en het gemeenschappelijke douanetarief, als brandstof worden of werden gebruikt;
75/2° kostenoptimaal niveau: het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, waarbij:
a) de laagste kosten worden bepaald aan de hand van de energiegerelateerde investeringskosten, de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de betrokken gebouwencategorie, inkomsten van geproduceerde energie), waar van toepassing en verwijderingskosten, waar van toepassing;
b) de resterende geraamde economische levensduur van een gebouw, waarbij de energieprestatie-eisen voor het gebouw in zijn geheel worden vastgesteld, hetzij op de geraamde economische levensduur van een onderdeel van een gebouw, waarbij de energieprestatie-eisen voor afzonderlijke onderdelen van gebouwen worden vastgesteld;
en dat binnen het scala van prestatieniveaus ligt waar de berekende kosten-batenanalyse over de geraamde economische levensduur positief is;
75° /3 kredietgever: de natuurlijke persoon of rechtspersoon, vermeld in artikel I.9, 34°, van het Wetboek van Economisch Recht;
76° kwalitatieve warmte-krachtinstallatie: warmte-krachtinstallatie waarvan het productieproces voldoet aan de kwaliteitsvoorwaarden die opgelegd zijn overeenkomstig artikel 7.1.2, § 4;
77° kwalitatieve warmte-krachtkoppeling: warmte-krachtkoppeling die voldoet aan de kwaliteitsvereisten, opgelegd overeenkomstig artikel 7.1.2, § 4;
77° /1 laagspanning: een nominaal spanningsniveau van 1000 volt of lager;
77°/2 leersteuncentrum: een centrum als vermeld in artikel 5, 10°, van het decreet van 5 mei 2023 over leersteun;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat
[... 2980 characters after]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-ca9e93dbb0185c209259ccfd (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. Het energieprestatiecertificaat niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type D en bevat minstens de volgende gegevens :
1° de datum van opmaak van het energieprestatiecertificaat niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van het kengetal niet-residentieel met vermelding van referentiewaarden;
5° de unieke code;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-f002a876d900b5412126e615 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-3c636bd69313a48fb0b287d8 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 3. De energiedeskundige type D maakt het energieprestatiecertificaat niet-residentiële gebouwen op met de certificatiesoftware niet-residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen.
Om de nodige gegevens te verzamelen per type niet-residentieel gebouw en om die gegevens in te voeren in de certificatiesoftware niet-residentieel, volgt de energiedeskundige type D het inspectieprotocol niet-residentieel.
Als de berekening aantoont dat de gebouweenheid niet zal voldoen aan de eerstvolgende labeleis, vermeld in de artikelen 9.2.6/3 en 9.2.7/3 geeft de energiedeskundige aan de aanvrager van het energieprestatiecertificaat advies over hoe de aanvrager kan voldoen aan die labeleis. De minister kan nadere regels bepalen over de wijze waarop het advies verstrekt kan worden.
De minister bepaalt voor welk type van niet-residentiële gebouwen de certificatiesoftware niet-residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type D in het kader van de opmaak het energieprestatiecertificaat niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat niet-residentiële gebouwen door de energiedeskundige type D enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld. De minister kan bepalen dat het projectdossier, zoals beschreven in het inspectieprotocol niet-residentieel, aan de aanvrager overhandigd wordt, en op welke wijze dat moet gebeuren.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen. Die berekeningsmethoden zijn gebaseerd op een berekend verbruik en op een gemeten energieverbruik.
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-529d425bbe28251596643a74 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
67° /1 naastgelegen parkeerterrein: een parkeerterrein bij een gebouw dat wordt gebruikt door de gebruikers van het gebouw en dat op de eigen site ligt;
68° nachtmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de stille uren, zoals vastgelegd door de netbeheerder;
68/1° Na-isoleren : het aanbrengen van isolatiemateriaal aan de buitenzijde van, de binnenzijde van of tussen de bestaande scheidingsconstructie die het beschermd volume omhult;
68/2° natuurlijk bos: bos dat van nature is ontstaan en zich langs natuurlijke weg heeft ontwikkeld;
69° nettoafname : de afgenomen brutohoeveelheid elektriciteit, verminderd met de geïnjecteerde hoeveelheid elektriciteit op hetzelfde aansluitingspunt;
70° netto-elektriciteitsproductie :
a) voor de toepassing van titel VI, de geproduceerde elektriciteit, verminderd met de gemeten elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen die horen bij de productie-installatie. Als die utiliteitsvoorzieningen andere energiebronnen dan elektriciteit, mechanische energie of thermische energie gebruiken, wordt de equivalente elektriciteitsafname berekend als de elektriciteit die in een referentie-installatie met dezelfde hoeveelheid energie kan worden opgewekt. Voorzieningen die nodig zijn om de brandstof voor de productie-installatie te produceren, uitgaande van dierlijke mest, afvalwater of organisch-biologische afvalstoffen, worden niet als utiliteitsvoorzieningen beschouwd op voorwaarde dat wordt aangetoond dat het energieverbruik van die voorzieningen ook noodzakelijk is als ze niet zouden worden aangewend voor energierecuperatie;
b) voor de toepassing van titel X, de brutogeproduceerde elektriciteit, verminderd met de elektriciteitsafname van de utiliteitsvoorzieningen die bij de productie-installatie horen;
70° /1 niet-energiezuinige woning of appartement: een woning of collectief woongebouw met een energielabel E of F dat in het Vlaamse Gewest ligt en een appartement met een energielabel E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019;
71° niet-huishoudelijke eindafnemer : elke eindafnemer die niet voldoet aan de definitie van huishoudelijke eindafnemer;
72° ...;
72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :
a) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
b) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;
c) werkplaatsen;
d) industriële gebouweenheden;
e) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;
f) elektriciteitscabines;
72° /1 ...;
72° /1/1 ...;
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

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

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-e487a1c26dd98bcd437093f4 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
Als de eigenaar over een energieprestatiecertificaat niet-residentiële gebouwen beschikt, conform artikel 9.2.6, paragraaf 2, tweede lid, gelden voor de gebouwen en gebouweenheden de verplichtingen als vermeld in artikel 9.2.6/3.
```

### flemish-energy-decree-2010 p-8cff50bdb412c4ab927f21eb (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden.
§ 1/1. Het energieprestatiecertificaat kleine niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type A en bevat minstens de volgende gegevens:
1° de datum van opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van een of meer kengetallen niet-residentieel met vermelding van referentiewaarden;
5° een of meer unieke codes;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor kleine niet-residentiële gebouwen. Die berekeningsmethoden kunnen gebaseerd zijn op een berekend verbruik of op een gemeten verbruik.
```

### flemish-energy-decree-2010 p-d5bc6ad3123fe3a756ad22d2 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft betrekking op één kleine niet-residentiële eenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke kleine niet-residentiële eenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-974cd1eed331f1ce55f05175 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-efafa341c8d85e5db9aa8242 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 5. Het energieprestatiecertificaat niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-984e6a627fe6078fd2c7cdb9 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 3. De energiedeskundige type A maakt het energieprestatiecertificaat kleine niet-residentiële gebouwen op met de certificatiesoftware residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen. Om de nodige gegevens te verzamelen per type klein niet- residentieel gebouw en per type kleine niet-residentiële eenheid en om die gegevens in te voeren in de certificatiesoftware residentieel, volgt de energiedeskundige type A het inspectieprotocol residentieel. Als voor een gebouw een geldig energieprestatiecertificaat gemeenschappelijke delen beschikbaar is, maakt de energiedeskundige type A verplicht gebruik van de gegevens uit dat certificaat voor de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister bepaalt voor welk type van kleine niet-residentiële gebouwen en type van kleine niet-residentiële eenheden de certificatiesoftware residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type A in het kader van de opmaak het energieprestatiecertificaat kleine niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat kleine niet-residentiële gebouwen door de energiedeskundige type A enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld.
```

### flemish-energy-decree-2010 p-6df54e1ef4e62e035f3994f9 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-3f13b4b8c5dfe2314ce6ddf2 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 5. Het energieprestatiecertificaat kleine niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

