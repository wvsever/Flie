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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 220400b8f71d5c35511112c2c36055dfb1392805"
 }
]
```

## lk-b875d582-ab30-4432-ada2-555f182407bb

- inputSha256: `6b6e3d23abce962f86342d746b42dfca8af9855895e36f945205279ed710c09f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c277a5d3b6437fbc31e032ca (context), flemish-vlarem-ii-1995/p-12b3b020f55841c39f8fa13a (cited), flemish-vlarem-ii-1995/p-8dbac0c75e6a275cde83c1a0 (context), flemish-vlarem-ii-1995/p-03e2766e4020066660b1e11c (context), flemish-vlarem-ii-1995/p-6183aba89794165e9f2b944f (cited), flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-c328e6a1f206d6273ca93e3a (context), flemish-vlarem-ii-1995/p-6d66d3ed0eafc753af596811 (cited), flemish-vlarem-ii-1995/p-6873e88d0acf7e100b44219f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41a70b3296d8fb6e2b23bdf1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c25caf7bfe7b7395a9bfc915 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6b3f926e49467226d347fc8b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-08d0d7f0c54ecee117909ec0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1da8f3d03d4f505abe87f9fe (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-059f7b500e39ebbe8b75690e (cited), flemish-vlarem-ii-1995/p-e692d7b3ebb1482c4ea3230c (context), flemish-vlarem-ii-1995/p-89a28b69067e92b0abf86c6e (cited), flemish-vlarem-ii-1995/p-0d74149bc3fdb74adbf770c1 (context), flemish-environment-technical-update-decree-2011-12-23/p-17379a1dab6476e9a47e0363 (context), flemish-environment-technical-update-decree-2011-12-23/p-27a562d92c64fb1165b10647 (cited), flemish-environment-technical-update-decree-2011-12-23/p-e4ab7058bc1d6f383ab016c1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2bbb05888b85146e6f952bdf (context), flemish-permit-government-decree-2015/p-1d030f0bdb1f84c8226e03ed (cited), flemish-permit-government-decree-2015/p-c2a39706665915ea739c1e15 (cited), flemish-permit-government-decree-2015/p-8d49a6b56b4e41fc380717cc (context), flemish-permit-government-decree-2015/p-d9933f97dbbf5f0d00700ff2 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-4d8c6938c76f44c3d78f211d (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-af3b91293ec78f4a4182c318 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-dbfc0c0b0e28284f7acf5122 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-81cc5f3d1e20b7d7de7df62d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b8f2df71d43bf93c6e15b271 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-ce3abe4cbe4253721597d865 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b875d582-ab30-4432-ada2-555f182407bb","kind":"obligation","title":"VLAREM II art. 5.16.8.2 § 7 (compressed natural gas or upgraded biogas refuelling installations of subrubrics 16.9.d and 16.9.e, and non-public natural-gas dispensing installations unless the permit says otherwise; version from 1 January 2025): the operator draws up a zoning plan, the electrical installation is built according to the AREI and the zoning plan, and the operator provides one or more switches in the non-hazardous area that cut the electrical installation in the explosion-hazard area in all poles and phases at once","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b3b020f55841c39f8fa13a","versionStart":"2025-01-01","quote":"ART. 5.16.8.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6183aba89794165e9f2b944f","versionStart":"2025-01-01","quote":"§ 7. De exploitant stelt een zoneringsplan op. De elektrische installatie wordt uitgevoerd volgens de bepalingen van het Algemeen Reglement op de Elektrische Installaties en het zoneringsplan."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6183aba89794165e9f2b944f","versionStart":"2025-01-01","quote":"De exploitant voorziet één of meer schakelaars in het niet-gevaarlijke gebied, die de elektrische installatie binnen het explosiegevaarlijke gebied in alle polen en fasen tegelijkertijd kan uitschakelen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubrieken 16.9.d en 16.9.e van de indelingslijst voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de aardgasafleverinstallaties die niet voor publiek toegankelijk zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b3b020f55841c39f8fa13a","versionStart":"2025-01-01","quote":"ART. 5.16.8.2. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"ART. 5.16.8.1. (vanaf 2017-02-23)"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-c25caf7bfe7b7395a9bfc915","quote":"In afdeling 5.16.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden het woord “station”, het woord “aardgastankstation”, de woorden “het aardgastankstation” en het woord “aardgastankstations” telkens vervangen door respectievelijk het woord “aardgasafleverinstallatie” , het woord “aardgasafleverinstallatie”, de woorden “de aardgasafleverinstallatie” en het woord “aardgasafleverinstallaties”."},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1da8f3d03d4f505abe87f9fe","quote":"Aan artikel 5.16.8.1, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “rubriek 16.9.d” vervangen door de woorden “rubrieken 16.9.d en 16.9.e” en wordt de zinsnede “voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas” toegevoegd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89a28b69067e92b0abf86c6e","versionStart":"2014-10-04","quote":"ART. 5.16.8.8. (vanaf 2014-10-04)"},{"id":"e11","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-27a562d92c64fb1165b10647","versionStart":"2012-03-31","quote":"§ 7. De exploitant stelt een zoneringsplan op. De elektrische installatie wordt uitgevoerd volgens de bepalingen van het AREI en het zoneringsplan."},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-059f7b500e39ebbe8b75690e","quote":"3° in paragraaf 7 wordt het woord “AREI” vervangen door de woorden “Algemeen Reglement op de Elektrische Installaties”."},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c2a39706665915ea739c1e15","versionId":"1284019","versionStart":"2017-02-23","quote":"In artikel 5.16.8.2, § 5, 6°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1d030f0bdb1f84c8226e03ed","versionId":"1284017","versionStart":"2017-02-23","quote":"In artikel 5.16.8.1, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e15","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-af3b91293ec78f4a4182c318","quote":"Art. 130. In artikel 5.16.8.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 27 november 2015, wordt een paragraaf 1/1 ingevoegd, die luidt als volgt:"},{"id":"e16","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b8f2df71d43bf93c6e15b271","versionStart":"2025-01-01","quote":"In artikel 5.16.8. van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, wordt paragraaf 1/1 opgeheven."}],"actor":{"text":"Operator of such a refuelling installation.","evidenceIds":["e2","e3"]},"action":{"text":"Draws up a zoning plan; has the electrical installation built according to the General Regulation on Electrical Installations (AREI) and the zoning plan; provides one or more switches in the non-hazardous area that can switch off the electrical installation in the explosion-hazard area in all poles and phases at once.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Scope (art. 5.16.8.1, version from 23 February 2017): section 5.16.8 applies to installations classified in subrubrics 16.9.d and 16.9.e for distributing compressed natural gas or compressed biogas upgraded to natural-gas quality and, unless the environmental permit says otherwise, also to natural-gas dispensing installations not open to the public.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995); art. 5.16.8.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 11 December 2026, and any later amendment, was not verified.","The AREI is not archived for this record; what it requires of the electrical installation is not claimed. The prohibitions within the zoned areas are stated in lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053. Art. 5.16.8.2 § 5 (closed compressor or storage room requirements) was read earlier and not turned into a proposition.","Negative scenario: an installation not within art. 5.16.8.1 (for example a liquid-fuel filling station) is not covered; a non-public natural-gas dispensing installation is covered unless its environmental permit says otherwise.","LR5 improvement 2026-12-11: split from lk-820cceae-2f48-4df0-bfb1-f9e0c72dcddb, where these operator duties were filed as conditions of the zone prohibitions.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-820cceae-2f48-4df0-bfb1-f9e0c72dcddb","evidenceIds":["e2","e3"],"note":"Operator-duty part of the compound record; e2 and e3 repeat the original's e2 and e6."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"],"note":"The Flemish decree of 16 May 2014 gave the section its present terms and scope (arts. 247 and 250). It sets no own date for these articles; the Codex Vlaanderen dates the version that the same decree made of art. 5.16.8.8 from 4 October 2014. The rule stood in § 7 since the section was added by the decree of 23 December 2011; art. 251 of the decree of 16 May 2014 only wrote out \"AREI\" in full. The later decrees changed only § 5, 6° (2017), added § 1/1 (2019) and repealed § 1/1 (2025). In art. 5.16.8.1 only the name of the permit changed in 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bd148a59-5caa-481e-80c1-1424462789f5

- inputSha256: `8b148587dc194f7466e113054497568bf6f4944bb7f9bc7e0be8ab749bdae0a3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-1995/p-8fe9356377841d6e67e8801d (context), flemish-vlarem-ii-1995/p-60ef837594079c0fe21bc77b (cited), flemish-vlarem-ii-1995/p-f9c10cae8657cc8bda992cb0 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1f4fb42ab9b95b5adc1cca90 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-b6d1b32cdd4622c989f1cc27 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-09c3dc856bac9807509a7102 (context), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (context), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (cited), flemish-vlarem-ii-1995/p-a0607c44cfb492fa8d2966c4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ed79383e643e0786525a6705 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6b76a5a2028bb28b3cbfcbab (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a59478ae5af85e992e4151c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd148a59-5caa-481e-80c1-1424462789f5","kind":"prohibition","title":"VLAREM II art. 5.17.3.2.3 § 5 (version from 1 June 2015), stores of dangerous gases in portable containers (rubric 17.1.2.1): no decanting operation may be carried out in the stores or in the zones bounded by the safety distances and screens of art. 5.17.3.2.4","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-60ef837594079c0fe21bc77b","versionStart":"2015-06-01","quote":"§5. In de opslagplaatsen en in de zones die begrensd zijn door de veiligheidsafstanden en de schermen, vermeld in artikel 5.17.3.2.4, is het verboden enige overtappingsoperatie uit te voeren."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-b6d1b32cdd4622c989f1cc27","quote":"§5. In de opslagplaatsen en in de zones die begrensd zijn door de veiligheidsafstanden en de schermen, vermeld in artikel 5.17.3.2.4, is het verboden enige overtappingsoperatie uit te voeren."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b5d8db85054efe8ad7c1ca11","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.3. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6b76a5a2028bb28b3cbfcbab","versionStart":"2026-11-03","quote":"85° in rubriek 17.1.2.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"The operator of a store classified under rubric 17.1.2.1; the ban is worded impersonally and so also concerns anyone decanting in the store or zone (reading).","evidenceIds":["e1","e3"]},"action":{"text":"Does not carry out any decanting operation in the store or in the zones bounded by the art. 5.17.3.2.4 safety distances and screens.","evidenceIds":["e3"]},"conditions":[{"text":"The store is classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48).","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.2.3 § 5 decanting ban. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.2.1 to 5.17.3.2.4 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01) and rubric 17.1.2.1 from the annex 1 part for rubrics 16 to 18 in its version from 3 November 2026.","Scope: subsection 5.17.3.2 applies to stores classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48), which starts at a combined water capacity of 300 l; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l (note to the rubric, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae quotes it). The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The archived table of contents of subsection 5.17.3.2 lists only arts. 5.17.3.2.1 to 5.17.3.2.11 and no transitional provision for existing stores; whether a transitional rule elsewhere in VLAREM II applies was not researched and is unknown. The environmental permit may set other or additional conditions.","The extent of the zone depends on the distances in lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae.","Relevance: a contractor's stock of propane, acetylene and oxygen cylinders at a depot can reach the 300 l threshold; whether a particular depot is classified is not concluded here. Flie must not decide that a store complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8dbdc1a0-bb51-4252-8787-9b54b655f040","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.3.2.3 § 5 (decanting ban)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2","e4","e5","e6","e7","e8"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 3 November 2026 is that of the classification list (annex 1, block \"Rubriek 16 tot 18.7\"), quoted for the scope; for rubric 17.1.2.1 the decree of 1 October 2026 only added code M2 to class 1. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0

- inputSha256: `4f7373a684c8b2fdeef92fb7fc8ae4f85b94c59f580a5f58d32ad09b04d302b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1c767f880e483183be49cc0f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e9ce584ab38ebd8b05c81a6c (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-6e2ce7b76bd8a461dacf1ea1 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-250105fbd372b82b61d3b7f1 (context), flemish-vlarem-ii-1995/p-c34eb1405cad15a0390e5756 (cited), flemish-vlarem-ii-1995/p-bdebf8379e081b0523f4f113 (cited), flemish-vlarem-ii-1995/p-555e9159b1312deca84ce858 (context), flemish-vlarem-ii-1995/p-777020df381d12ddd1a46b58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0","kind":"definition","title":"VLAREM II art. 1.1.2 (version from 12 December 2026), asbestos-control definitions for chapters 2.6, 4.7 and 6.4: 'use of asbestos' (gebruik van asbest) is treating more than 100 kg of raw asbestos a year to produce raw asbestos from asbestos-bearing rock or to manufacture and industrially finish products containing raw asbestos; 'work with asbestos-containing products' is any other activity through which asbestos can reach the environment","jurisdiction":"BE-VLG","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"ART. 1.1.2. (vanaf 2026-12-12)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"DEFINITIES ASBESTBEHEERSING"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"(Hoofdstukken 2.6, 4.7 en 6.4)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6e2ce7b76bd8a461dacf1ea1","versionStart":"2026-12-12","quote":"- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6e2ce7b76bd8a461dacf1ea1","versionStart":"2026-12-12","quote":"a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6e2ce7b76bd8a461dacf1ea1","versionStart":"2026-12-12","quote":"b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-6e2ce7b76bd8a461dacf1ea1","versionStart":"2026-12-12","quote":"- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e9ce584ab38ebd8b05c81a6c","versionStart":"2026-12-12","quote":"- \"ruw asbest\": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bdebf8379e081b0523f4f113","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"gebruik van asbest\": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:\na) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of\nb) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;\n- \"werken met asbesthoudende produkten\": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c34eb1405cad15a0390e5756","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"- \"ruw asbest\": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;"}],"actor":{"text":"Anyone applying the asbestos provisions of VLAREM II chapters 2.6, 4.7 and 6.4 (and, unless otherwise provided, other parts of VLAREM II using the same terms), including a contractor whose site work in the Flemish Region can release asbestos into the environment.","evidenceIds":["e3","e4","e2"]},"action":{"text":"Distinguishes 'use of asbestos' (activities treating more than 100 kg of raw asbestos a year that concern (a) producing raw asbestos from asbestos-bearing rock, except processes directly linked to extracting the rock, and/or (b) manufacturing and industrially finishing products containing raw asbestos) from 'work with asbestos-containing products' (any activity other than use of asbestos through which asbestos can reach the environment).","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"'Raw asbestos' is the product obtained by a first crushing of asbestos-bearing rock.","evidenceIds":["e9"]}],"exceptions":[{"text":"Processes directly linked to extracting asbestos-bearing rock are excluded from point (a) of 'use of asbestos'.","evidenceIds":["e6"]},{"text":"The definitions apply to the same terms in other parts of VLAREM II only 'behoudens afwijkende bepaling' (unless a provision says otherwise).","evidenceIds":["e2"]}],"timing":[{"text":"Wording of art. 1.1.2 in the version from 12 December 2026, open-ended in the archived snapshot of 13 December 2026; the wording of these definitions is the same in the earlier archived versions (see limitations).","evidenceIds":["e1"]}],"quantities":[{"text":"More than 100 kg of raw asbestos treated per year (strictly more than; exactly 100 kg is not 'use of asbestos').","evidenceIds":["e5"]}],"limitations":["Source: Codex Vlaanderen consolidation of VLAREM II saved on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which shows art. 1.1.2 'vanaf 2026-12-12'. The quotation of point b) stops before its list of examples (asbestos friction material, filters, textiles, paper and board, sealing and reinforcing material, floor coverings and fillers).","Earlier archived versions, same wording: art. 1.1.2 in the version from 3 November to 10 December 2026 (flemish-vlarem-ii-1995 passages p-48da6d7684e6d9148a1ac489, p-c34eb1405cad15a0390e5756 and p-bdebf8379e081b0523f4f113; flemish-vlarem-ii-1995-codex-2026-12-10 p-b38620e9dce1e61cc4ae5d1c) and in the version of 11 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 p-b25b750f93d3b13ca061d548, p-4a8467fd384dbef4bc4709ef, p-5e333cf4addb5e01b23559fe). The amendments that took effect on 11 and 12 December 2026 (Flemish government decrees of 1 October 2026 and 12 September 2025) changed other definitions of the article, not these. No transitional rule for these definitions was found in art. 1.1.2. Later amendments after the 13 December 2026 snapshot were not verified.","For a construction company: site demolition or removal that can release asbestos is 'work with asbestos-containing products', not 'use of asbestos', which concerns production and industrial manufacture. The duties that use these terms are in VLAREM II chapters 4.7 and 6.4 and are not stated here. The bonded/non-bonded definitions of the same heading are in lk-42a4c2fd-2f73-46b9-aad7-fff78fe3e107.","Research proposition, not validated; not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w15-7785-imp): successor created by splitting lk-18865864-784f-4fad-b28b-00cc1b85655b ('use of asbestos' and 'work with asbestos-containing products', with the 100 kg threshold), after the blind Opus initial review run-lr5-opus-w15-7785-a (SPLIT) and the GPT-6.2 final review chatgpt-p1020-20261214-2105. Rebound to the version from 12 December 2026; wording checked against all three archived versions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-18865864-784f-4fad-b28b-00cc1b85655b","evidenceIds":["e5","e8"],"note":"Atomic successor for the 'use of asbestos' / 'work with asbestos-containing products' definitions and the 100 kg threshold of the compound original, rebound to the version of art. 1.1.2 from 12 December 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11"],"note":"Start of the oldest archived version of Art. 1.1.2 with the quoted definitions. The archived versions of 11 and 12 December 2026 have the same wording. The definitions are probably older, but no archived text shows since when. An earlier version may have applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f

- inputSha256: `587bdc2b6f9e256b78c6f76e823b40805048dac5f30d3c9fc1c5003c7bc3781b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (cited), flemish-vlarem-ii-1995/p-c26f9bfb08b51290131f44b3 (context), flemish-vlarem-ii-1995/p-ea87a60c85f77c79822a97e0 (context), flemish-vlarem-ii-1995/p-9c68a88d9cea30c73006e2d3 (cited), flemish-vlarem-ii-1995/p-750236ff5f2b8dee08f70630 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-e34ce1662bf09766ec61790d (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-31cb4d5f5f217f8e2525bb70 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-f98fc18d290e8e8898173823 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f","kind":"obligation","title":"VLAREM II art. 5.17.4.1.5, § 4 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): products may not be stored outside the store intended for them, and empty contaminated portable containers that held dangerous products are stored at a clearly marked place reserved for them; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c68a88d9cea30c73006e2d3","versionStart":"2015-06-01","quote":"§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c68a88d9cea30c73006e2d3","versionStart":"2015-06-01","quote":"De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34afae6c34865232b4f3d09c","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.5. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-31cb4d5f5f217f8e2525bb70","quote":"§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen."},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-31cb4d5f5f217f8e2525bb70","quote":"De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4); the article is worded passively.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Stores the products only in the store intended for them and keeps empty contaminated portable containers that held dangerous products at a clearly marked place reserved for them.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa; passages: p-9c68a88d9cea30c73006e2d3 (§ 4), p-34afae6c34865232b4f3d09c (heading), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited version of art. 5.17.4.1.5 (from 1 June 2015) as current, with no later or future version; the Official Gazette amending decrees were not read.","Transitional rules: art. 5.17.4.1.5 has no transitional provision of its own in the archive. The existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 (distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point do not apply to existing tanks) concern tanks; whether they reach this article was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found bundled the separately amendable duties of art. 5.17.4.1.5, §§ 1 to 4 and omitted the scope and exclusions of arts. 5.17.4.1.1 and 5.17.4.1.2; this record states § 4 (storage only in the designated store; marked place for empty contaminated containers). Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: Flie can at most record the storage, the classification typed by the office and related documents and show this condition as advice; it must not decide that a storage complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cf8c6ccb-622e-4ea6-a1dd-349166794efa","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.5, § 4 (designated store, empty contaminated containers)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"],"note":"Art. 271 of the Flemish decree of 16 May 2014 replaced section 5.17.4 from 1 June 2015 and already contains the quoted wording of this rule. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc

- inputSha256: `bbd64828a969d93c4d5be97a007b8019b4e1ee8e7d94914dc2fc0eff591095e5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (context), flemish-vlarem-ii-1995/p-8a03fb132ad38e2ea968c673 (context), flemish-vlarem-ii-1995/p-8fe9356377841d6e67e8801d (cited), flemish-vlarem-ii-1995/p-60ef837594079c0fe21bc77b (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c54e96cf32491adcda029766 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1f4fb42ab9b95b5adc1cca90 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-b6d1b32cdd4622c989f1cc27 (context), flemish-vlarem-ii-1995/p-6e03e56d50c8a497c5ab9568 (context), flemish-vlarem-ii-1995/p-b5d8db85054efe8ad7c1ca11 (cited), flemish-vlarem-ii-1995/p-a0607c44cfb492fa8d2966c4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-ed79383e643e0786525a6705 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6b76a5a2028bb28b3cbfcbab (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-a59478ae5af85e992e4151c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc","kind":"obligation","title":"VLAREM II art. 5.17.3.2.3 § 4, first sentence (version from 1 June 2015), stores of dangerous gases in portable containers (rubric 17.1.2.1): the storage zones are marked by walls, safety screens, floor markings, chains or fixed barriers at a height of 1 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fe9356377841d6e67e8801d","versionStart":"2015-06-01","quote":"§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1f4fb42ab9b95b5adc1cca90","quote":"§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b5d8db85054efe8ad7c1ca11","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.3. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6b76a5a2028bb28b3cbfcbab","versionStart":"2026-11-03","quote":"85° in rubriek 17.1.2.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"The operator of a store of dangerous gases in portable containers classified under rubric 17.1.2.1 (the sentence is worded passively).","evidenceIds":["e1","e3"]},"action":{"text":"Marks the storage zones by walls, safety screens, floor markings, chains or fixed barriers at 1 m height.","evidenceIds":["e3"]},"conditions":[{"text":"The store is classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48).","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Fixed barriers at a height of 1 m; whether the 1 m height also qualifies chains is not clear from the wording.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-8dbdc1a0-bb51-4252-8787-9b54b655f040, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the art. 5.17.3.2.3 § 4, first sentence, duty to mark the storage zones. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.17.3.2.1 to 5.17.3.2.4 in their versions from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Annex 5.17.1 is cited from its own Codex article version (flemish-vlarem-ii-annex-5-17-1-2015-06-01) and rubric 17.1.2.1 from the annex 1 part for rubrics 16 to 18 in its version from 3 November 2026.","Scope: subsection 5.17.3.2 applies to stores classified under rubric 17.1.2.1 (dangerous gases in portable containers, excluding the stores of rubric 48), which starts at a combined water capacity of 300 l; used containers count, containers connected to mobile appliances do not, and containers connected to fixed appliances do not count where the container or cylinder bank holds less than 300 l (note to the rubric, lk-6caba8a8-2ada-4afc-b61c-f8724ccacaae quotes it). The general provisions of subsection 5.17.3.1 and the common provisions of section 5.17.1 also apply and are not stated here. The archived table of contents of subsection 5.17.3.2 lists only arts. 5.17.3.2.1 to 5.17.3.2.11 and no transitional provision for existing stores; whether a transitional rule elsewhere in VLAREM II applies was not researched and is unknown. The environmental permit may set other or additional conditions.","Relevance: a contractor's stock of propane, acetylene and oxygen cylinders at a depot can reach the 300 l threshold; whether a particular depot is classified is not concluded here. Flie must not decide that a store complies.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-8dbdc1a0-bb51-4252-8787-9b54b655f040","evidenceIds":["e3"],"note":"Atomic successor: art. 5.17.3.2.3 § 4, first sentence (marking of storage zones)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e2","e4","e5","e6","e7","e8"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 3 November 2026 is that of the classification list (annex 1, block \"Rubriek 16 tot 18.7\"), quoted for the scope; for rubric 17.1.2.1 the decree of 1 October 2026 only added code M2 to class 1. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053

- inputSha256: `647e31296fe4826e7af068e7752d5b4dee09ba8eab464127bc4a07c11215fee1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c277a5d3b6437fbc31e032ca (context), flemish-vlarem-ii-1995/p-12b3b020f55841c39f8fa13a (cited), flemish-vlarem-ii-1995/p-8dbac0c75e6a275cde83c1a0 (context), flemish-vlarem-ii-1995/p-03e2766e4020066660b1e11c (context), flemish-vlarem-ii-1995/p-6183aba89794165e9f2b944f (cited), flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-c328e6a1f206d6273ca93e3a (context), flemish-vlarem-ii-1995/p-6d66d3ed0eafc753af596811 (cited), flemish-vlarem-ii-1995/p-6873e88d0acf7e100b44219f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41a70b3296d8fb6e2b23bdf1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c25caf7bfe7b7395a9bfc915 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6b3f926e49467226d347fc8b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-08d0d7f0c54ecee117909ec0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1da8f3d03d4f505abe87f9fe (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-059f7b500e39ebbe8b75690e (context), flemish-vlarem-ii-1995/p-e692d7b3ebb1482c4ea3230c (context), flemish-vlarem-ii-1995/p-89a28b69067e92b0abf86c6e (cited), flemish-vlarem-ii-1995/p-0d74149bc3fdb74adbf770c1 (context), flemish-environment-technical-update-decree-2011-12-23/p-17379a1dab6476e9a47e0363 (context), flemish-environment-technical-update-decree-2011-12-23/p-27a562d92c64fb1165b10647 (cited), flemish-environment-technical-update-decree-2011-12-23/p-e4ab7058bc1d6f383ab016c1 (context), flemish-permit-government-decree-2015/p-1d030f0bdb1f84c8226e03ed (cited), flemish-permit-government-decree-2015/p-c2a39706665915ea739c1e15 (cited), flemish-permit-government-decree-2015/p-8d49a6b56b4e41fc380717cc (context), flemish-permit-government-decree-2015/p-d9933f97dbbf5f0d00700ff2 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-4d8c6938c76f44c3d78f211d (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-af3b91293ec78f4a4182c318 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-dbfc0c0b0e28284f7acf5122 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-81cc5f3d1e20b7d7de7df62d (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b8f2df71d43bf93c6e15b271 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-ce3abe4cbe4253721597d865 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053","kind":"prohibition","title":"VLAREM II art. 5.16.8.2 § 7 (compressed natural gas or upgraded biogas refuelling installations of subrubrics 16.9.d and 16.9.e, and non-public natural-gas dispensing installations unless the permit says otherwise; version from 1 January 2025): within a zoned area smoking, open fire, objects with a surface temperature above 300 °C (573 K) and combustion engines, machines and other devices not built under European law for the explosive zone concerned are prohibited, shown by standardised safety signs; temporary work with such devices is allowed if the user follows specific rules under ATEX 137","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b3b020f55841c39f8fa13a","versionStart":"2025-01-01","quote":"ART. 5.16.8.2. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6183aba89794165e9f2b944f","versionStart":"2025-01-01","quote":"Binnen een gezoneerd gebied is :\n1° het verboden te roken;\n2° de aanwezigheid van open vuur verboden;\n3° de aanwezigheid van voorwerpen met een oppervlaktetemperatuur van meer dan 300° C (573 K) verboden;\n4° de aanwezigheid van verbrandingsmotoren, machines en andere toestellen verboden, tenzij de uitvoering van deze apparaten voldoet aan de Europese wetgeving voor toepassing in explosieve gebieden en geschikt is voor de desbetreffende zone."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6183aba89794165e9f2b944f","versionStart":"2025-01-01","quote":"Tijdelijk werken met deze apparaten is toegestaan als de gebruiker specifieke regels volgt volgens ATEX 137."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6183aba89794165e9f2b944f","versionStart":"2025-01-01","quote":"De verboden worden door middel van genormeerde veiligheidssignalering aangegeven."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubrieken 16.9.d en 16.9.e van de indelingslijst voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de aardgasafleverinstallaties die niet voor publiek toegankelijk zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12b3b020f55841c39f8fa13a","versionStart":"2025-01-01","quote":"ART. 5.16.8.2. (vanaf 2025-01-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"ART. 5.16.8.1. (vanaf 2017-02-23)"},{"id":"e9","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-c25caf7bfe7b7395a9bfc915","quote":"In afdeling 5.16.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden het woord “station”, het woord “aardgastankstation”, de woorden “het aardgastankstation” en het woord “aardgastankstations” telkens vervangen door respectievelijk het woord “aardgasafleverinstallatie” , het woord “aardgasafleverinstallatie”, de woorden “de aardgasafleverinstallatie” en het woord “aardgasafleverinstallaties”."},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1da8f3d03d4f505abe87f9fe","quote":"Aan artikel 5.16.8.1, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “rubriek 16.9.d” vervangen door de woorden “rubrieken 16.9.d en 16.9.e” en wordt de zinsnede “voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas” toegevoegd."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89a28b69067e92b0abf86c6e","versionStart":"2014-10-04","quote":"ART. 5.16.8.8. (vanaf 2014-10-04)"},{"id":"e12","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-27a562d92c64fb1165b10647","versionStart":"2012-03-31","quote":"Binnen een gezoneerd gebied is :\n1° het verboden te roken;\n2° de aanwezigheid van open vuur verboden;\n3° de aanwezigheid van voorwerpen met een oppervlaktetemperatuur van meer dan 300° C (573 K) verboden;\n4° de aanwezigheid van verbrandingsmotoren, machines en andere toestellen verboden, tenzij de uitvoering van deze apparaten voldoet aan de Europese wetgeving voor toepassing in explosieve gebieden en geschikt is voor de desbetreffende zone."},{"id":"e13","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c2a39706665915ea739c1e15","versionId":"1284019","versionStart":"2017-02-23","quote":"In artikel 5.16.8.2, § 5, 6°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e14","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1d030f0bdb1f84c8226e03ed","versionId":"1284017","versionStart":"2017-02-23","quote":"In artikel 5.16.8.1, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."},{"id":"e15","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-af3b91293ec78f4a4182c318","quote":"Art. 130. In artikel 5.16.8.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 27 november 2015, wordt een paragraaf 1/1 ingevoegd, die luidt als volgt:"},{"id":"e16","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b8f2df71d43bf93c6e15b271","versionStart":"2025-01-01","quote":"In artikel 5.16.8. van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, wordt paragraaf 1/1 opgeheven."}],"actor":{"text":"Anyone present in a zoned area of such an installation, including a contractor's workers; the text states the prohibitions impersonally and names the user of the devices only for the temporary-work exception.","evidenceIds":["e2","e3"]},"action":{"text":"Within a zoned (explosion-hazard) area, smoking, open fire, objects with a surface temperature above 300 °C and combustion engines, machines and other devices whose construction does not meet European law for explosive areas and suit the zone concerned are prohibited; the prohibitions are shown by standardised safety signs (the text does not name who places them).","evidenceIds":["e2","e4"]},"conditions":[{"text":"Scope (art. 5.16.8.1, version from 23 February 2017): section 5.16.8 applies to installations classified in subrubrics 16.9.d and 16.9.e for distributing compressed natural gas or compressed biogas upgraded to natural-gas quality and, unless the environmental permit says otherwise, also to natural-gas dispensing installations not open to the public.","evidenceIds":["e5","e6"]},{"text":"The place lies within a zoned area of the installation.","evidenceIds":["e2"]}],"exceptions":[{"text":"Temporary work with such devices is allowed if the user follows specific rules under ATEX 137.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Surface temperature limit 300 °C (573 K).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995); art. 5.16.8.2 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 11 December 2026, and any later amendment, was not verified.","The zoned areas follow from the operator's zoning plan (same paragraph, stated in lk-b875d582-ab30-4432-ada2-555f182407bb). ATEX 137 refers to Directive 1999/92/EC, transposed in Belgian well-being-at-work law; its specific rules were not read, so what the temporary-work exception requires is unknown here.","Negative scenario: a device built under European law for explosive areas and suited to the zone is not prohibited; work outside the zoned areas is not covered by these prohibitions; a CNG station of a subrubric other than 16.9.d or 16.9.e is outside this section.","Relevant for a contractor doing temporary maintenance or construction work at a CNG station: the hot-work and equipment restrictions come from the operator's zoning, which the contractor should obtain before work.","LR5 improvement 2026-12-11: split from lk-820cceae-2f48-4df0-bfb1-f9e0c72dcddb (prohibitions only); the operator's zoning, electrical and switch duties are in lk-b875d582-ab30-4432-ada2-555f182407bb, and the scope of art. 5.16.8.1 replaces the earlier 'not verified' note.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-820cceae-2f48-4df0-bfb1-f9e0c72dcddb","evidenceIds":["e2","e3","e4"],"note":"Prohibition part of the compound record; e2 to e4 repeat the original's e3 to e5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"],"note":"The Flemish decree of 16 May 2014 gave the section its present terms and scope (arts. 247 and 250). It sets no own date for these articles; the Codex Vlaanderen dates the version that the same decree made of art. 5.16.8.8 from 4 October 2014. The bans stood word for word in § 7 since the section was added by the decree of 23 December 2011, then for rubric 16.9.d only. The later decrees changed only § 5, 6° (2017), added § 1/1 (2019) and repealed § 1/1 (2025). In art. 5.16.8.1 only the name of the permit changed in 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9771650-5028-4dd8-804a-0a331b88259b

- inputSha256: `88c921b05ac75f7eec82b3e61958451052ec1852eb2436a7e2a50724a4e90871`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c328e6a1f206d6273ca93e3a (context), flemish-vlarem-ii-1995/p-6d66d3ed0eafc753af596811 (cited), flemish-vlarem-ii-1995/p-6873e88d0acf7e100b44219f (context), flemish-vlarem-ii-1995/p-d9ca4d9dfdc7bdd575149e35 (context), flemish-vlarem-ii-1995/p-18c96ad3ed01c7a7c7d2d13e (cited), flemish-vlarem-ii-1995/p-5288fc32d6655ed378e24459 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-41a70b3296d8fb6e2b23bdf1 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-c25caf7bfe7b7395a9bfc915 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6b3f926e49467226d347fc8b (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-08d0d7f0c54ecee117909ec0 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-1da8f3d03d4f505abe87f9fe (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-059f7b500e39ebbe8b75690e (context), flemish-vlarem-ii-1995/p-e692d7b3ebb1482c4ea3230c (context), flemish-vlarem-ii-1995/p-89a28b69067e92b0abf86c6e (cited), flemish-vlarem-ii-1995/p-0d74149bc3fdb74adbf770c1 (context), flemish-environment-technical-update-decree-2011-12-23/p-ea00d10e1f6f7f95f96c6c64 (context), flemish-environment-technical-update-decree-2011-12-23/p-6261f2b6f584ed8ce5cd8e75 (cited), flemish-environment-technical-update-decree-2011-12-23/p-f65e82f0cc0e4c28dd9d3c44 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-dbfc0c0b0e28284f7acf5122 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-be86b96be5a736023d8948ce (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-67b3379cc3d50bfa225ba894 (context), flemish-permit-government-decree-2015/p-d9933f97dbbf5f0d00700ff2 (context), flemish-permit-government-decree-2015/p-1d030f0bdb1f84c8226e03ed (cited), flemish-permit-government-decree-2015/p-c2a39706665915ea739c1e15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9771650-5028-4dd8-804a-0a331b88259b","kind":"obligation","title":"VLAREM II art. 5.16.8.7, last two sentences (compressed natural gas and biomethane refuelling installations of subrubrics 16.9.d and 16.9.e): the operator provides an emergency plan coordinated with the municipal safety cell and clearly displays the plan's instructions for the user at the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubrieken 16.9.d en 16.9.e van de indelingslijst voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas.\nTenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de aardgasafleverinstallaties die niet voor publiek toegankelijk zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-18c96ad3ed01c7a7c7d2d13e","versionStart":"2019-10-01","quote":"De exploitant voorziet in een noodplan dat wordt afgestemd met de gemeentelijke veiligheidscel. Op de aardgasafleverinstallatie worden duidelijk de instructies van het noodplan voor de gebruiker opgehangen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-18c96ad3ed01c7a7c7d2d13e","versionStart":"2019-10-01","quote":"ART. 5.16.8.7. (vanaf 2019-10-01)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d66d3ed0eafc753af596811","versionStart":"2017-02-23","quote":"ART. 5.16.8.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-c25caf7bfe7b7395a9bfc915","quote":"In afdeling 5.16.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden het woord “station”, het woord “aardgastankstation”, de woorden “het aardgastankstation” en het woord “aardgastankstations” telkens vervangen door respectievelijk het woord “aardgasafleverinstallatie” , het woord “aardgasafleverinstallatie”, de woorden “de aardgasafleverinstallatie” en het woord “aardgasafleverinstallaties”."},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-1da8f3d03d4f505abe87f9fe","quote":"Aan artikel 5.16.8.1, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “rubriek 16.9.d” vervangen door de woorden “rubrieken 16.9.d en 16.9.e” en wordt de zinsnede “voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas” toegevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89a28b69067e92b0abf86c6e","versionStart":"2014-10-04","quote":"ART. 5.16.8.8. (vanaf 2014-10-04)"},{"id":"e8","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-6261f2b6f584ed8ce5cd8e75","versionStart":"2012-03-31","quote":"De exploitant voorziet in een noodplan dat wordt afgestemd met de gemeentelijke veiligheidscel. Op het aardgasstation worden duidelijk de instructies van het noodplan voor de gebruiker opgehangen."},{"id":"e9","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-be86b96be5a736023d8948ce","quote":"Art. 132. In artikel 5.16.8.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:\n1° in het tweede lid wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\";\n2° in het derde lid wordt het woord \"voertuig\" vervangen door het woord \"motorvoertuig\"."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1d030f0bdb1f84c8226e03ed","versionId":"1284017","versionStart":"2017-02-23","quote":"In artikel 5.16.8.1, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The operator (exploitant) of the installation.","evidenceIds":["e1","e2"]},"action":{"text":"Provide an emergency plan coordinated with the municipal safety cell and display its instructions for the user clearly at the installation.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of subrubrics 16.9.d and 16.9.e for the distribution of compressed natural gas or upgraded biogas; for installations not accessible to the public it applies unless the environmental permit states otherwise (that carve-out concerns only non-public installations).","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data, SHA-256 1acee144…) as plain text; art. 5.16.8.7 is shown '(vanaf 2019-10-01)' and unchanged in the 13 December 2026 copy; art. 5.16.8.1 (scope) '(vanaf 2017-02-23)'. Force on the date of use, later amendments and the authentic Belgian Official Gazette text were not verified. The content of subrubrics 16.9.d and 16.9.e (capacity thresholds) was not checked.","The content of the emergency plan and the form of coordination with the municipal safety cell are not set by this article.","LR5 improvement 2026-12-15: split from the compound record lk-07f39584-1aa3-4a6a-bc8c-d08fb0703fd5, which a blind Opus initial review (run-lr5-opus-w5-7e13-b, package lp-7e13db10fde87a2acec790ab) found bundled four independently amendable duties of art. 5.16.8.7; this record states the emergency-plan duty and the display of its user instructions. The permit carve-out of art. 5.16.8.1 is stated once, as a scope condition. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-07f39584-1aa3-4a6a-bc8c-d08fb0703fd5","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.8.7, last two sentences (emergency plan)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"],"note":"The Flemish decree of 16 May 2014 gave the section its present terms and scope (arts. 247 and 250). It sets no own date for these articles; the Codex Vlaanderen dates the version that the same decree made of art. 5.16.8.8 from 4 October 2014. The two quoted sentences stood in art. 5.16.8.7 since the section was added by the decree of 23 December 2011, then with the word \"aardgasstation\". The decree of 3 May 2019 changed only the second and third paragraphs. In art. 5.16.8.1 only the name of the permit changed in 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7

- inputSha256: `32d260edb76f29b6210833bd1bc90cb69357d2fbf11171de0a056d82349789b7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (cited), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (cited), flemish-vlarem-ii-1995/p-11da2751c659d1575dd4e89d (cited), flemish-vlarem-ii-1995/p-8687630e38d85738c443e568 (context), flemish-vlarem-ii-1995/p-4574510b363dd9071d29964f (context), flemish-vlarem-ii-1995/p-04422146e65b6097f298c58c (cited), flemish-vlarem-ii-1995/p-6dcc8da2eb557b61ef05032b (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-6e4c1f719cad6ac34098fec2 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-090402b9f017dd6a114719f9 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-bc6b5010c6c7ee9f0b1fbd9f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-65be8da58539d925c087afa5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2cd168a9ad67dfcab2a86e66 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-050a842087e43cbb06d6452f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-55384e9302af0fade33f4296 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-94685b02084e8f0c26e0d414 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9605224d7d94ec365bbf7bcb (context), flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-permit-government-decree-2015/p-a5848d25454a6dd101e7b01e (context), flemish-permit-government-decree-2015/p-e36e1bf75c307948286d4b35 (cited), flemish-permit-government-decree-2015/p-13ee831b7c3c1f7be6d6eae1 (cited), flemish-permit-government-decree-2015/p-d5e53c10bf925c93667cc61f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-2e584c8f6807a73fc5e47f1c (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-031d37c4d7eed075efe82da0 (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-b0062133dd32db440003ca3b (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-2b4b3c12820702c9add7a35b (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-49efa7a1972290509f95e658 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-563800b3cfc8e5b3ae735a3b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-15ac012f63c456d14e5b6fa9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7","kind":"obligation","title":"VLAREM II art. 5.6.1.2.4 § 5, second subparagraph, and art. 5.6.1.2.5 § 7 (versions from 1 January 2025), stores of flammable liquids classified under rubric 6.4: measures are taken to prevent vehicles from passing over, and loads from being stored above, directly buried underground tanks or the pit holding underground tanks, unless they are protected by a non-combustible floor of sufficient strength","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f8e12cc0872ee0ce846c621","versionStart":"2025-01-01","quote":"Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-11da2751c659d1575dd4e89d","versionStart":"2025-01-01","quote":"§1. Houders die in een groeve worden geplaatst"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-04422146e65b6097f298c58c","versionStart":"2025-01-01","quote":"§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-090402b9f017dd6a114719f9","quote":"In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2cd168a9ad67dfcab2a86e66","quote":"Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut."},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-94685b02084e8f0c26e0d414","quote":"§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db3c3675f6f960b55a3167a5","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.5. (vanaf 2025-01-01)"},{"id":"e17","sourceId":"flemish-permit-government-decree-2015","passageId":"p-e36e1bf75c307948286d4b35","versionId":"1283958","versionStart":"2017-02-23","quote":"In artikel 5.6.1.2.4, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede \"afdeling, bevoegd voor milieuvergunningen\" vervangen door de zinsnede \"afdeling Milieu, bevoegd voor de omgevingsvergunning\"."},{"id":"e18","sourceId":"flemish-permit-government-decree-2015","passageId":"p-13ee831b7c3c1f7be6d6eae1","versionId":"1283959","versionStart":"2017-02-23","quote":"In artikel 5.6.1.2.5, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede \"afdeling, bevoegd voor milieuvergunningen\" vervangen door de zinsnede \"afdeling Milieu, bevoegd voor de omgevingsvergunning\"."},{"id":"e19","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-031d37c4d7eed075efe82da0","versionStart":"2025-01-01","quote":"In artikel 5.6.1.2.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:\n“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.\nOp elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;\n2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;\n3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven."},{"id":"e20","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-b0062133dd32db440003ca3b","versionStart":"2025-01-01","quote":"In artikel 5.6.1.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:\n1° paragraaf 1 wordt vervangen door wat volgt:\n“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.\nOp elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;\n2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;\n3° in paragraaf 2 wordt het tweede lid opgeheven."},{"id":"e21","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e22","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-563800b3cfc8e5b3ae735a3b","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de afstandsregels."}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 with underground tanks (the paragraphs are worded passively).","evidenceIds":["e2","e4","e5"]},"action":{"text":"Takes measures to prevent vehicles from passing over, and loads from being stored above, the directly buried tanks or the pit.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The store is classified under rubric 6.4 (section 5.6.1 scope).","evidenceIds":["e5"]},{"text":"The tanks are buried directly in the ground (art. 5.6.1.2.4) or placed in a pit (art. 5.6.1.2.5); the text says 'voertuigen', any vehicle.","evidenceIds":["e1","e2","e3","e4"]},{"text":"A tank replacing an existing tank meets all requirements of the decree except the separation distances.","evidenceIds":["e9"]}],"exceptions":[{"text":"The measures are not required where the tanks or the pit are protected by a non-combustible floor of sufficient strength.","evidenceIds":["e2","e4"]},{"text":"Existing tanks (art. 5.6.1.2.11 § 1) are exempt from the distance and prohibition rules and from the section's rules on the construction and installation method of the tanks; whether the measures against traffic and loads are a construction or installation rule or a prohibition rule, and so whether the exemption reaches them, is not stated in the text and is left unknown.","evidenceIds":["e7"]},{"text":"Underground tanks first classified under rubric 6.4 from 1 June 2015 are likewise exempt from the distance and prohibition rules, separation distances and construction and installation rules; whether the measures against traffic and loads are a construction or installation rule or a prohibition rule, and so whether the exemption reaches them, is not stated in the text and is left unknown.","evidenceIds":["e8"]},{"text":"Short-term storage linked to transport, including loading and unloading and transfer between modes in ports, on quays or in rail yards, is not subject to the decree, unless the store is meant for regular short-term storage there.","evidenceIds":["e6"]},{"text":"Joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at the residential function of a building mainly used as a dwelling is not classified under rubric 6.4, 1°.","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-aec4f73e-f35d-4156-94b4-cc11f86743fa, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the rubric 6.4 measures against vehicles and loads over buried tanks or a tank pit. Quotations re-checked against the archived text. The original keeps its text and history.","Justified non-split: art. 5.6.1.2.4 § 5, second subparagraph (directly buried tanks) and art. 5.6.1.2.5 § 7 (tanks in a pit) are separate paragraphs with the same actor, the same wording ('voertuigen'), the same consequence and the same floor exception; only the placement differs and the conditions keep the two apart. The rubric 17 rule, which says 'motorvoertuigen', is in lk-9f4584f6-d7a7-471c-b0b3-cdfb697b5a93.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.6.1.2.4, 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12 in their versions from 1 January 2025 and art. 5.6.1.1.1 in its version from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Rubric 6.4 is cited from the annex 1 part for rubrics 4 to 7 in its version from 3 November 2026.","Relevant to groundworks and paving around a classified buried tank; the text does not say who designs the protective floor or what 'sufficient strength' means. Which regime applies to a given depot tank (rubric 6.4 or rubric 17) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified. The environmental permit may set other or additional conditions.","For private heating-fuel tanks outside classified installations, VLAREM II art. 6.5.3.1 § 3 (version from 1 January 2025) sets a separate rule: the top of the tank lies at least 0.50 m below ground level and loads above it are to be avoided or carried by a sufficiently strong cover; not stated here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aec4f73e-f35d-4156-94b4-cc11f86743fa","evidenceIds":["e2"],"note":"Atomic successor: arts. 5.6.1.2.4 § 5, second subparagraph, and 5.6.1.2.5 § 7 (no vehicles or loads over buried tanks or pit, rubric 6.4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22"],"note":"Art. 158 of the Flemish decree of 16 May 2014 inserted chapter 5.6 from 1 June 2015 and already contains the quoted wording of this rule. The decrees behind the later versions of arts. 5.6.1.2.4 and 5.6.1.2.5 changed only other paragraphs (§§ 1 and 2). The version of 3 November 2026 is that of the classification list (annex 1, block \"Rubriek 4 tot 7.14\"), where the decree of 1 October 2026 changed only 3° of rubric 6.4. The clause on replaced tanks (art. 5.6.1.2.11 § 6) said \"afstandsregels\" instead of \"scheidingsafstanden\" in the decree of 16 May 2014. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0

- inputSha256: `88a87e77d3f9474cb48b269e473af3c66ecc72cc7e7f84c680cde9b73388212e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-f917756f147a7a12c03d2d71 (context), flemish-vlarem-ii-1995/p-fee2f6996f72f27854259829 (cited), flemish-vlarem-ii-1995/p-f16ca438af7bda20adcfe51a (context), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (context), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (context), flemish-vlarem-ii-1995/p-c9a210e837452422877c7c3c (context), flemish-vlarem-ii-1995/p-7e83b987aeafc0ebd7c0dbaf (cited), flemish-vlarem-ii-1995/p-86f57fe74be19f2c7f4a4ee3 (context), flemish-vlarem-ii-1995/p-789c88ce279f20c1e9b263e9 (context), flemish-vlarem-ii-1995/p-dc4532a46ae34281904ad981 (cited), flemish-vlarem-ii-1995/p-baad0e64b29a1faf9b81c653 (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8fe0ab0c35b436d8d0196d59 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-ddfd5c27da9ff6e09091f934 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-6197df467fada905e7854012 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-cc8148d916971cfc60529811 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8d5d1061bdadd98e14f507e6 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-b7557745e2def74b9f41f2cf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-52813df46a95f22538307606 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-af163b94fc50ba387ec7901b (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-beec422cc8c8786bdc58e25e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0","kind":"obligation","title":"VLAREM II art. 5.17.4.1.20 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): without prejudice to the section, transport, placement and connection of tanks follow the applicable Belgian or European standards; not for short-term storage linked to transport, and the provisions on construction and installation of tanks do not apply to existing tanks as defined in arts. 5.17.4.2.11 and 5.17.4.3.19","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee2f6996f72f27854259829","versionStart":"2015-06-01","quote":"Met behoud van de toepassing van deze afdeling gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7e83b987aeafc0ebd7c0dbaf","versionStart":"2026-12-06","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dc4532a46ae34281904ad981","versionStart":"2026-12-06","quote":"ART. 5.17.4.3.19. (vanaf 2026-12-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fee2f6996f72f27854259829","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.20. (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-ddfd5c27da9ff6e09091f934","quote":"Met behoud van de toepassing van deze afdeling gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen."},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-8d5d1061bdadd98e14f507e6","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e16","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-af163b94fc50ba387ec7901b","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4). The article is worded passively and also concerns whoever transports, places or connects the tanks.","evidenceIds":["e1","e4"]},"action":{"text":"Has tanks transported, placed and connected under the applicable Belgian or European standards.","evidenceIds":["e4"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]},{"text":"Applies without prejudice to section 5.17.4.","evidenceIds":["e4"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]},{"text":"Transitional rule for existing tanks: the distance and prohibition rules and the provisions of section 5.17.4 on the construction and installation of tanks, their pipes and the filling point do not apply to existing underground tanks (art. 5.17.4.2.11, § 3) or existing above-ground tanks (art. 5.17.4.3.19, § 3) as defined in those articles.","evidenceIds":["e5","e6"]}],"limitations":["Split in LR5 from lk-deb5acad-1ee4-4256-906a-17370f0b9c32; passages: p-fee2f6996f72f27854259829 (art. 5.17.4.1.20), p-477abe92d5c5e8c01d510586 (art. 5.17.4.2.11, § 3), p-7e83b987aeafc0ebd7c0dbaf (art. 5.17.4.3.19, § 3), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.14, 5.17.4.1.19 and 5.17.4.1.20 (from 1 June 2015) and annex 5.17.2 (from 1 January 2025) as current, with no later or future version; the Official Gazette amending decrees were not read.","Which Belgian or European standards apply is not named in the article and is unknown here. Whether the existing-tank exclusion covers transport and connection as well as placement was not determined; the definitions of existing tanks in arts. 5.17.4.2.11, §§ 1-2 and 5.17.4.3.19, §§ 1-2 (permits or notifications before 1993, 1995 or 1999 depending on the liquid group) were read and are not restated.","LR5 improvement 2026-12-15: split from the compound record lk-deb5acad-1ee4-4256-906a-17370f0b9c32, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found combined art. 5.17.4.1.14, §§ 1 and 2, arts. 5.17.4.1.19 and 5.17.4.1.20 and annex 5.17.2, with prohibitions and annex rules filed as conditions; this record states art. 5.17.4.1.20 (transport, placement and connection) with the existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3, with the scope of art. 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2. Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: a contractor that cleans, repairs or places tanks for customers could keep the customer's approved procedure, certificates and the standard used on the work order as documents; Flie must not approve procedures or decide compliance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-deb5acad-1ee4-4256-906a-17370f0b9c32","evidenceIds":["e4"],"note":"Atomic successor: art. 5.17.4.1.20 (transport, placement and connection)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"],"note":"Art. 271 of the Flemish decree of 16 May 2014 replaced section 5.17.4 from 1 June 2015 and already contains the quoted wording of this rule. The later version starts, up to 6 December 2026, are those of arts. 5.17.4.2.11 and 5.17.4.3.19, cited only for the exemption of existing tanks; both exemptions already stood in the decree of 16 May 2014. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9

- inputSha256: `b6105eab82002ebd765b4c83a2fe0443d97055e245dd64dacb8e085b08272ca8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-655f9e4187b12cf00e90ed9d (context), flemish-vlarem-ii-1995/p-1bb327aec715441cf601a052 (cited), flemish-vlarem-ii-1995/p-a5a5b5dbfdcc3a8ba1672779 (cited), flemish-vlarem-ii-1995/p-8ef096daac5f15fe046efd78 (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (cited), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context), flemish-vlarem-ii-1995/p-70eaa2407e47feb032302ce0 (context), flemish-vlarem-ii-1995/p-182a5fd6c5e42c4f3084c097 (cited), flemish-vlarem-ii-1995/p-f52c88b09aee988bdd03b33b (context), flemish-vlarem-ii-1995/p-03cd36195be82a15be08adba (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-ad86f9cb26a10fc5f6448ba5 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-31e947578cefe629fa0c8178 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8b3b83f33bb7ade4862129ec (context), flemish-environment-amendment-decree-2016-03-18/p-7d553746502c03cc37c6dbd6 (context), flemish-environment-amendment-decree-2016-03-18/p-ab85645976d61ba00ccbab94 (cited), flemish-environment-amendment-decree-2016-03-18/p-50c00456b7ce13bc83586544 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-973689cfeafcb2b9549d8643 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-6ab201b869a94bc86f6164a2 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-8ab2cee64c2afb004619eaf6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9","kind":"prohibition","title":"VLAREM II art. 5.16.1.2 § 3, 5°-6° and § 4: in a rubric 16 installation, combustible substances may not be stored within 5 m of where GHS02 flammable gases are produced, stored or handled; sewer pits or sewer connections there are prohibited unless fitted with a working air trap (not required for compressed GHS02 gases lighter than air); GHS02 gases may not be stored anywhere in the installation where the temperature can exceed 40 °C from technological heat; the presence of flammable substances and the smoking and fire bans are signed with the pictograms of the royal decree of 17 June 1997","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bb327aec715441cf601a052","versionStart":"2019-10-01","quote":"5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening;\n6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a5a5b5dbfdcc3a8ba1672779","versionStart":"2019-10-01","quote":"§ 4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bb327aec715441cf601a052","versionStart":"2019-10-01","quote":"De aanwezigheid van ontvlambare stoffen, het verbod tot roken en het verbod vuur te maken dienen aangegeven via duidelijk zichtbare, door de bij koninklijk besluit van 17 juni 1997 vastgestelde pictogrammen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-182a5fd6c5e42c4f3084c097","versionStart":"2019-10-01","quote":"ART. 5.16.1.2. (vanaf 2019-10-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9ff6bea8141a2cec9e1897e","versionStart":"2015-06-01","quote":"ART. 5.16.1.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-31e947578cefe629fa0c8178","quote":"In artikel 5.16.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:"},{"id":"e8","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-31e947578cefe629fa0c8178","quote":"3° in paragraaf 3, 5°, wordt het woord “ontvlambare” opgeheven en worden de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” toegevoegd;\n4° in paragraaf 3, 6°, wordt het woord “ontvlambare” opgeheven en worden tussen het woord “gassen” en het woord “licht” de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” ingevoegd;\n5° in paragraaf 4 worden de woorden “ontvlambare stoffen” vervangen door de woorden “gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening”."},{"id":"e9","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-ab85645976d61ba00ccbab94","versionStart":"2016-09-05","quote":"In artikel 5.16.1.2, § 3, 1°, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008, worden de zinnen"},{"id":"e10","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-6ab201b869a94bc86f6164a2","quote":"Art. 113. In artikel 5.16.1.2, § 3, eerste lid, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van19 september 2008, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."}],"actor":{"text":"Operator of an installation for gases classified under rubric 16.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Keep combustible substances at least 5 m away from GHS02 gases, avoid unprotected sewer openings, store GHS02 gases only where technological heat cannot raise the temperature above 40 °C, and sign the hazards and bans.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Sewer pits or connections are allowed when fitted with a working air trap, and the sewer ban does not apply to compressed GHS02 gases lighter than air.","evidenceIds":["e1"]}],"quantities":[{"text":"Separation of 5 m; temperature limit 40 °C.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (Flemish government decree of 1 June 1995), article version marked '(vanaf 2019-10-01)' with an open end in the archive's table of contents; whether this wording is still in force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","Read by the reviewer in the archived classification list (annex 1 of VLAREM II, version of 3 November 2026, source flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03): rubric 16 is the treatment of gases (production, separation, physical treatment such as compressors and cooling installations from 5 kW, non-household filling of mobile containers and refuelling, natural gas). Storage of dangerous gases in mobile containers is rubric 17.1.2.1 (from 300 litres of water capacity), with its own conditions in section 5.17.3, which were not read. A contractor's depot with propane or acetylene cylinders is therefore not a rubric 16 installation because of that storage alone; air compressors used temporarily at road, construction and demolition works are not classified under rubric 16.3.","The royal decree of 17 June 1997 on safety signs was not read.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e6","e7","e8","e9","e10"],"note":"Art. 199 of the Flemish decree of 16 May 2014 gave § 3, 5° and 6°, and § 4 their reference to pictogram GHS02 from 1 June 2015. The later archived decrees changed only § 3, 1° (18 March 2016) and § 3, 4° (3 May 2019), which this record does not state. The rest of the wording comes from an older decree that is not archived, so an earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e56f2fad-5320-4d93-9779-50c6525224d1

- inputSha256: `b0251e5a37ac68e0658f866227af258bea8af0ba546c380d3dc1d7d8a1ad2d00`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7bcf00857e9a1063bbcad063 (context), flemish-vlarem-ii-1995/p-072c896c429f8d036a3ac8fb (cited), flemish-vlarem-ii-1995/p-498a0d45f8cdc2a79495e7a4 (context), flemish-vlarem-ii-1995/p-7c8a1330510a2c9e0910027b (cited), flemish-vlarem-ii-1995/p-3ba247681fefea1e3131dfc6 (context), flemish-vlarem-ii-1995/p-0431ce45c05a7db852e35005 (context), flemish-vlarem-ii-1995/p-43d3c03c2e9667feaa40563a (cited), flemish-vlarem-ii-1995/p-f5dddf9c7177d7947f7f4e93 (context), flemish-vlarem-ii-1995/p-45e2fe72ece4511d2dad4896 (cited), flemish-vlarem-ii-1995/p-b460ef8515fb95841eac9c23 (cited), flemish-vlarem-ii-1995/p-24498dd82d79576fcd226467 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-vlarem-ii-1995/p-9c53f5c95fcfaf584dbafa82 (context), flemish-vlarem-ii-1995/p-f306875d92221782b826f12f (cited), flemish-vlarem-ii-1995/p-161658459248d49218d28d1e (context), flemish-vlarem-ii-1995/p-ff407198d1e846efc2de940c (context), flemish-vlarem-ii-1995/p-be47f80269f773bfc4a1e855 (cited), flemish-vlarem-ii-1995/p-de5480707bfc272bbee08610 (context), flemish-vlarem-ii-1995/p-0ecb781c19230a199877200b (context), flemish-vlarem-ii-1995/p-a9a175ff1f42b562d0801121 (cited), flemish-vlarem-ii-1995/p-54ab530d62c66670cbc78c31 (context), flemish-vlarem-ii-1995/p-7c3bfd28b6e85501752bd4d3 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a70bf7bb295783b070beed5c (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-0430c42e25bbbc970674961f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-d9dbc9608740057477985f80 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-451108f9d815184b196ddd2c (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-19cbd197da6c0bf9f6e54565 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-623f6f25ccaa102a3c81c374 (context), flemish-environment-amendment-decree-2016-03-18/p-1b810d86f53e69ecf72c6e68 (context), flemish-environment-amendment-decree-2016-03-18/p-e8b10f70df0296d769602bb3 (cited), flemish-environment-amendment-decree-2016-03-18/p-f4d872eaa6d532a0dfec9302 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e56f2fad-5320-4d93-9779-50c6525224d1","kind":"prohibition","title":"VLAREM II art. 5.17.3.2.9 § 2 (stores of dangerous gases in portable containers, rubric 17.1.2.1; version from 1 June 2015): in open and closed stores and in the zones bounded by the separation distances or screens of art. 5.17.3.2.4 it is prohibited, as long as containers are in the store, to smoke, make fire, use appliances with unprotected fire or flame, or stack other flammable solids of hazard category 1 or 2, flammable liquids of hazard category 1, 2 or 3 or combustible substances; the article itself names no exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-632154b9-1590-46b5-90ea-d48b126b1246","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7c8a1330510a2c9e0910027b","versionStart":"2015-06-01","quote":"§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b460ef8515fb95841eac9c23","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be47f80269f773bfc4a1e855","versionStart":"2019-10-01","quote":"1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a9a175ff1f42b562d0801121","versionStart":"2019-10-01","quote":"ART. 5.17.3.1.2. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-072c896c429f8d036a3ac8fb","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.9. (vanaf 2015-06-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-43d3c03c2e9667feaa40563a","versionStart":"2015-06-01","quote":"ART. 5.17.3.2.1 (vanaf 2015-06-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45e2fe72ece4511d2dad4896","versionStart":"2015-06-01","quote":"ART. 5.17.3.1.1 (vanaf 2015-06-01)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f306875d92221782b826f12f","versionStart":"2014-10-04","quote":"ART. 3.2.3.2. (vanaf 2014-10-04)"},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e15","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-0430c42e25bbbc970674961f","quote":"§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden."},{"id":"e16","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-19cbd197da6c0bf9f6e54565","quote":"Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"voertuigen\" vervangen door het woord \"motorvoertuigen\"."},{"id":"e17","sourceId":"flemish-environment-amendment-decree-2016-03-18","passageId":"p-e8b10f70df0296d769602bb3","versionStart":"2016-09-05","quote":"In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer \"5.6.2.3.6\" vervangen door het artikelnummer \"5.6.1.3.6\", de zinsnede \"5.7.1.4, § 2\" vervangen door de zinsnede \"5.7.1.4, § 1\" en wordt de zinsnede \"5.17.4.1.16, §§ §§ 3, 4, 5, 6\" vervangen door de zinsnede \"5.17.4.1.16\"."}],"actor":{"text":"Anyone in the store or its separation zones; the operator of the rubric 17.1.2.1 installation is responsible for the installation's conditions.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Does not smoke, make fire, use appliances with unprotected fire or flame, or stack other flammable solids (category 1 or 2), flammable liquids (category 1, 2 or 3) or combustible substances in the stores and their separation or screen zones.","evidenceIds":["e2"]},"conditions":[{"text":"Applies in open and closed stores and in the zones bounded by the separation distances or screens of art. 5.17.3.2.4, for as long as containers are present in the store.","evidenceIds":["e2"]},{"text":"For rooms or places where group 1 (GHS02) gases are stored, art. 5.17.3.1.2 § 3, 1° (version from 1 October 2019) separately prohibits making fire and using appliances with open fire or that can produce sparks, unless for maintenance and construction purposes with the precautions set by the operator or its appointee.","evidenceIds":["e7"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Existing storage: where running permit conditions are less strict than the provisions relating to the CLP adaptation, existing storage of dangerous products meets the stricter provisions from 1 June 2016 (art. 3.2.3.3); stricter running conditions stay in force for their duration (art. 3.2.3.2). Whether this applies to a given store was not established.","evidenceIds":["e5","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), art. 5.17.3.2.9 § 2 in its version from 1 June 2015; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same version with no later or future version. The amending decrees in the Belgian Official Gazette were not read.","Scope: subsection 5.17.3.2 applies to the installations of rubric 17.1.2.1 (art. 5.17.3.2.1) within section 5.17.3, which applies to rubric 17.1.2 (art. 5.17.3.1.1 § 1). Rubric 17.1.2.1 and its class thresholds in VLAREM I were not read; whether a given cylinder store is classified is not established here.","Existing stores: no transitional provision for gas-cylinder stores existing before 1 June 2015 was found in sections 5.17.3.1 and 5.17.3.2; art. 3.2.3.3 and 3.2.3.2 (CLP adaptation of existing storage) are the only transitional rules identified, and whether they reach this article for a given store stays unknown.","Possible exception not settled: for rooms or places where group 1 gases are stored, art. 5.17.3.1.2 § 3, 1° (version from 1 October 2019, see conditions; record lk-229cb81a-a65f-4372-96df-fa4500d5d286) allows fire and spark-producing appliances for maintenance and construction purposes if the precautions set by the operator are taken. Art. 5.17.3.2.9 § 2 has no such exception, and whether the general-section exception relaxes this subsection's ban (for example for building work in a cylinder store) is not settled by the text and stays unknown.","The 'actor' is not named in the text (impersonal ban); stating 'anyone' is a reading.","For Flie: a depot's gas-cylinder store could carry a short office-configured safety note (no smoking, no open flame, staff only), off by default on worker screens; it is advice, not a rule, and Flie must not decide that a store complies or block a worker.","LR5 improvement 2026-12-15 (Opus, after blind initial reviews run-lr5-opus-w6-9248-a and -b): split from the compound record lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564, which joined arts. 5.17.3.2.9 to 5.17.3.2.11 with mixed actors and stated the zone 2 rule for all electrical appliances; this record states art. 5.17.3.2.9 § 2 only. The original keeps its text and history.","Research packages rq-ae972fa64189d2e143722ade5af75d27 and rq-945dde36ae829df9afa1fb0ad0b2cccd (flemish-vlarem-ii-1995), inherited from the original.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a9c98e1-3863-4c24-86a0-0739ef8e1564","evidenceIds":["e1","e2"],"note":"Successor of the compound original for one rule, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e8","e9","e10","e11","e12","e13","e5","e14","e15","e16","e17"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of 1 October 2019 is that of the related art. 5.17.3.1.2, where the decree of 3 May 2019 changed only one word in § 3, 4°. The version of 5 September 2016 is that of the transitional art. 3.2.3.3, where only article references were corrected. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3

- inputSha256: `b5105f58288966da6ac7746075b8efbcf0f33d759f112229b286086c898cc0da`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d0405dc37baf452d0f5039f (context), flemish-vlarem-ii-1995/p-bed215324516fc36b4f4ceb3 (cited), flemish-vlarem-ii-1995/p-aacda7fe0e35fb1c8d864038 (cited), flemish-vlarem-ii-1995/p-256c0827eccaf30608e03f3f (context), flemish-vlarem-ii-1995/p-87ff9921f54b4ffc71c6d2eb (cited), flemish-vlarem-ii-1995/p-34afae6c34865232b4f3d09c (context), flemish-vlarem-ii-1995/p-1c05e27222905a508a4cacee (context), flemish-vlarem-ii-1995/p-5ffa5b5d16b5b38545c5541f (cited), flemish-vlarem-ii-1995/p-377c0826076a7dc89276e34f (context), flemish-vlarem-ii-1995/p-ff2e23733695354c79573c96 (cited), flemish-vlarem-ii-1995/p-f917756f147a7a12c03d2d71 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-97db46be26c67626b31370ac (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-2a14804b3619a73ff3d62660 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-8790c31227e274e9fea28466 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-de370cb82c6832979c267d4a (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-8071488e22c8a9d68a4842eb (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-0190f4341200ccdd57e09300 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3","kind":"prohibition","title":"VLAREM II art. 5.17.4.1.14, § 2 (stores of dangerous solids and liquids, rubric 17, section 5.17.4): no group 1 dangerous liquids may be stored in the workshop for the repair of tanks for group 1 dangerous liquids; not for short-term storage linked to transport","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-87ff9921f54b4ffc71c6d2eb","versionStart":"2015-06-01","quote":"Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ffa5b5d16b5b38545c5541f","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.14. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ff2e23733695354c79573c96","versionStart":"2015-06-01","quote":"§2. In de werkplaats voor herstelling van houders voor gevaarlijke vloeistoffen van groep 1 mogen geen gevaarlijke vloeistoffen van groep 1 opgeslagen worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bed215324516fc36b4f4ceb3","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.1. (vanaf 2015-06-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aacda7fe0e35fb1c8d864038","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.2. (vanaf 2015-06-01)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ffa5b5d16b5b38545c5541f","versionStart":"2015-06-01","quote":"ART. 5.17.4.1.14. (vanaf 2015-06-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-2a14804b3619a73ff3d62660","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-8071488e22c8a9d68a4842eb","quote":"§2. In de werkplaats voor herstelling van houders voor gevaarlijke vloeistoffen van groep 1 mogen geen gevaarlijke vloeistoffen van groep 1 opgeslagen worden."}],"actor":{"text":"The operator of a store of dangerous solids or liquids classified under rubric 17 (section 5.17.4). The prohibition is impersonal.","evidenceIds":["e1","e5"]},"action":{"text":"Does not store group 1 dangerous liquids in the workshop where tanks for group 1 dangerous liquids are repaired.","evidenceIds":["e5"]},"conditions":[{"text":"Section 5.17.4 applies to installations of rubric 17 of the classification list in so far as they concern dangerous solids or liquids.","evidenceIds":["e1"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the regulation; stores in ports, along quays or in railway yards intended for regular short-term storage of such products are subject to it.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Article version recorded as in force from 1 June 2015.","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-deb5acad-1ee4-4256-906a-17370f0b9c32; passages: p-ff2e23733695354c79573c96 (§ 2), p-5ffa5b5d16b5b38545c5541f (heading), p-bed215324516fc36b4f4ceb3 (art. 5.17.4.1.1), p-87ff9921f54b4ffc71c6d2eb (art. 5.17.4.1.2, § 2).","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. Force (phase-2 follow-up of 2026-12-09): the Codex Vlaanderen consolidation on 9 December 2026 shows the cited versions of art. 5.17.4.1.14, 5.17.4.1.19 and 5.17.4.1.20 (from 1 June 2015) and annex 5.17.2 (from 1 January 2025) as current, with no later or future version; the Official Gazette amending decrees were not read.","Group 1 liquids are flammable liquids with a flash point below 55 °C (art. 1.1.2, not quoted here); for diesel (group 2) the rule does not apply on its wording.","Transitional rules: the existing-tank rules of arts. 5.17.4.2.11, § 3 and 5.17.4.3.19, § 3 exclude only the distance and prohibition rules and the provisions on construction and installation of tanks, pipes and filling point; whether they reach this duty was not determined and stays unknown.","LR5 improvement 2026-12-15: split from the compound record lk-deb5acad-1ee4-4256-906a-17370f0b9c32, which two blind Opus initial reviews (run-lr5-opus-w6-35ef-a and -b, package lp-35ef9e1cae05297609850fcc) found combined art. 5.17.4.1.14, §§ 1 and 2, arts. 5.17.4.1.19 and 5.17.4.1.20 and annex 5.17.2, with prohibitions and annex rules filed as conditions; this record states § 2 as a prohibition (it was filed as a condition in the original), with the scope of art. 5.17.4.1.1 and the transport exclusion of art. 5.17.4.1.2, § 2. Quotations re-checked against the archived text. The original keeps its text and history.","For Flie: a contractor that cleans, repairs or places tanks for customers could keep the customer's approved procedure, certificates and the standard used on the work order as documents; Flie must not approve procedures or decide compliance.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-deb5acad-1ee4-4256-906a-17370f0b9c32","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.4.1.14, § 2 (no group 1 liquids in the repair workshop)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e6","e7","e8","e9","e10","e11"],"note":"Art. 271 of the Flemish decree of 16 May 2014 replaced section 5.17.4 from 1 June 2015 and already contains the quoted wording of this rule. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3). Whether this rule was stricter than the earlier conditions of a given store was not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa

- inputSha256: `92ee8bb50f1accb3138d8e2a19176146d69f5038f2a071e937798a270acf21b3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1ba9f9e5ad6c1e3d257ebee9 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (cited), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (cited), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (cited), flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-cba20cf5cf78c6199a40f950 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cadb7acb5f5a4f97f3e6ad4 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9d68b68cc44c9fbc8b5a936e (context), flemish-permit-government-decree-2015/p-614841ccf2147ee7a5e6c208 (context), flemish-permit-government-decree-2015/p-507b1da4e4fc1d9e5c39fd1f (cited), flemish-permit-government-decree-2015/p-0dcc826691a7cf1bbfb13c9e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa","kind":"obligation","title":"VLAREM II art. 5.17.3.1.8 § 1, 4°, b) 1), 4) and 5) (version from 23 February 2017), periodic expert examinations of gas tanks other than LPG tanks: a vacuum-insulated tank needs an internal examination in addition to the external one unless the stored product's dew point is below -10 °C, its inner shell is stainless steel or aluminium, or an expert's risk analysis shows that no internal corrosion can occur; a compressed-air tank of more than 300 litres always needs an internal examination; any other gas storage tank needs an internal examination besides the external one unless an expert's risk analysis shows that no internal corrosion can occur; this applies to above-ground, underground and mounded tanks","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"b) Periodieke onderzoeken"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"1) Vacuümgeïsoleerde reservoirs\nAls aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"a. het dauwpunt van het opgeslagen product is lager dan -10 °C,\nb. de binnenmantel bestaat uit roestvrij staal of aluminium,"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):\nHet periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e11","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:"},{"id":"e12","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cadb7acb5f5a4f97f3e6ad4","quote":"1) Vacuümgeïsoleerde reservoirs\nAls aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:"},{"id":"e13","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cadb7acb5f5a4f97f3e6ad4","quote":"4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist."},{"id":"e14","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-7cadb7acb5f5a4f97f3e6ad4","quote":"5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):\nHet periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden."},{"id":"e15","sourceId":"flemish-permit-government-decree-2015","passageId":"p-507b1da4e4fc1d9e5c39fd1f","versionId":"1284029","versionStart":"2017-02-23","quote":"In artikel 5.17.3.1.8, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord \"milieuvergunning\" telkens vervangen door de woorden \"omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit\"."}],"actor":{"text":"The operator of a gas storage tank subject to periodic expert examination under section 5.17.3, and the environmental expert in the discipline of tanks for gases or dangerous substances who examines it.","evidenceIds":["e2","e3","e7"]},"action":{"text":"Include an internal examination in the periodic expert examination of the tank types listed, except where the stated condition for an external-only examination is met.","evidenceIds":["e3","e6","e7"]},"conditions":[{"text":"Vacuum-insulated tanks: external examination only if at least one of three alternative conditions is met (dew point of the stored product below -10 °C; inner shell of stainless steel or aluminium; an expert's risk analysis showing no internal corrosion can occur); otherwise always also internal.","evidenceIds":["e3","e4","e5"]},{"text":"Compressed-air tanks of more than 300 litres: internal examination always required.","evidenceIds":["e6"]},{"text":"Other gas storage tanks than those of points 1) to 4): internal examination besides the external one, unless an expert's risk analysis shows no internal corrosion can occur.","evidenceIds":["e7"]},{"text":"Applies to above-ground, underground and mounded storage tanks.","evidenceIds":["e8"]}],"exceptions":[{"text":"The risk-analysis route (vacuum-insulated condition c and point 5)) requires an analysis by an environmental expert in the discipline of tanks for gases or dangerous substances considering product, material, history of use, storage conditions and other relevant parameters.","evidenceIds":["e5","e7"]}],"timing":[{"text":"Article version recorded as in force from 23 February 2017.","evidenceIds":["e1"]}],"quantities":[{"text":"Compressed-air tanks: more than 300 litres content. Vacuum-insulated tanks: dew point lower than -10 °C.","evidenceIds":["e4","e6"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…). The Codex Vlaanderen consolidation on 9 December 2026 showed art. 5.17.3.1.8 (version from 23 February 2017) and art. 5.17.3.3.8 (version from 5 September 2016) as current; the Official Gazette amending decrees were not read.","Passages p-bb7d19af952fe53e9c986cc0 (heading b)) and p-b57d1eac1efe1065468121a3. LPG tanks (points 2) and 3): external only up to 13,000 litres; internal at least every twenty years above it) and the general five- or six-year term of § 2 are stated in lk-ddee66b7-4a51-492c-a506-62c2b523b05f and are not repeated here. The expert may change internal-examination intervals (lk-737da11e-2b31-4aaf-8f62-630cf0dd7cb7). The periodic internal examination may be replaced by an alternative method accepted by an expert, with a certificate the operator keeps for the supervisor (read, not claimed).","Negative scenario: a vacuum-insulated tank whose inner shell is stainless steel needs only an external periodic examination; a compressed-air tank of 300 litres or less is not covered by point 4) and, being a gas tank not listed in points 1) to 3), may fall under point 5) — whether point 5) covers it was not resolved. Which tanks of a construction company are subject to section 5.17.3 examinations depends on the classification and was not determined.","For Flie: a tank record could note the examination type the expert's certificate states; Flie must not decide whether an internal examination is required.","LR5 improvement 2026-12-11 (Opus, run-lr5-opus-w1-dfc7-imp): split from the compound record lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5, which two blind Opus initial reviews (run-lr5-opus-w1-dfc7-a and -b) found bundled independently amendable rules with different actors, triggers and intervals; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor of the compound original, from the same archived VLAREM II text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"],"note":"Art. 265 of the Flemish decree of 16 May 2014 replaced section 5.17.3 from 1 June 2015 and already contains the quoted wording of this rule. The version of art. 5.17.3.1.8 from 23 February 2017 only replaced the word \"milieuvergunning\" by the name of the new environmental permit, in sentences that this record does not state. For storage that already existed on 1 June 2015, stricter rules from the CLP adaptation applied only from 1 June 2016, unless the article itself says otherwise (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eebadd1d-c24b-4c03-ab25-849e8debb100

- inputSha256: `461a0a0b7a96b0a10686f1224e4f78f9f97d0c8f771eba593ea046be48a449b5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1ba9f9e5ad6c1e3d257ebee9 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (cited), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (context), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (context), flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (cited), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-57aff57559f73a3e2e3e0faf (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-bcd0a58f981c3076044fcd07 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-be6b66204a952020300ca1ab (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-7cadb7acb5f5a4f97f3e6ad4 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-9d68b68cc44c9fbc8b5a936e (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-20217c57889545f753ad4156 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eebadd1d-c24b-4c03-ab25-849e8debb100","kind":"deadline","title":"VLAREM II art. 5.17.3.1.8 § 1, 5° (version from 23 February 2017): in an examination the environmental expert in the discipline of tanks for gases or dangerous substances checks that the safety devices work properly; for checking the safety valves of vacuum-insulated gas storage tanks the maximum interval of six years is replaced by three years; the safety valves of other gas storage tanks are reset at least every ten years","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8993d9f3bf3c2c1964d12c1c","versionStart":"2017-02-23","quote":"ART. 5.17.3.1.8. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-bcd0a58f981c3076044fcd07","quote":"Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17"},{"id":"e6","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-9d68b68cc44c9fbc8b5a936e","quote":"de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld"}],"actor":{"text":"The environmental expert in the discipline of tanks for gases or dangerous substances who carries out an examination under section 5.17.3; for the ten-year reset the text is impersonal ('worden herafgesteld') and does not name who resets the valves.","evidenceIds":["e2","e4"]},"action":{"text":"Check that the safety devices work; check the safety valves of vacuum-insulated gas storage tanks at most every three years; have the safety valves of other gas storage tanks reset at least every ten years.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Vacuum-insulated gas storage tanks: safety valves checked at a maximum interval of three years instead of six.","evidenceIds":["e3"]},{"text":"Other gas storage tanks: safety valves reset at least every ten years.","evidenceIds":["e4"]}],"timing":[{"text":"Safety-valve check of vacuum-insulated tanks: at most every three years; reset of other tanks' safety valves: at least every ten years. Article version from 23 February 2017.","evidenceIds":["e1","e3","e4"]}],"quantities":[{"text":"Three years (vacuum-insulated); ten years (others).","evidenceIds":["e3","e4"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…). The Codex Vlaanderen consolidation on 9 December 2026 showed art. 5.17.3.1.8 (version from 23 February 2017) and art. 5.17.3.3.8 (version from 5 September 2016) as current; the Official Gazette amending decrees were not read.","Passage p-186a4a6b2618825fd93c0fc6. The 'maximum interval of six years' that point 5° replaces is read as the six-year term of § 2 for vacuum-insulated tanks (lk-ddee66b7-4a51-492c-a506-62c2b523b05f); the text does not say so expressly. Art. 5.17.3.3.8 § 3 separately requires safety valves of fixed tanks to be reset at least every ten years (in lk-0f489d98-8c4b-4cd3-8e7f-bbe4154df7eb); whether that sentence also reaches vacuum-insulated fixed tanks, whose valves 5° only requires to be checked every three years, was not resolved.","Negative scenario: a check of the safety devices outside an expert examination is not this rule. For Flie: a tank record could hold the last valve check and reset dates from the certificates; Flie must not compute due dates as law.","LR5 improvement 2026-12-11 (Opus, run-lr5-opus-w1-dfc7-imp): split from the compound record lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5, which two blind Opus initial reviews (run-lr5-opus-w1-dfc7-a and -b) found bundled independently amendable rules with different actors, triggers and intervals; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-280bba18-b92b-4c0b-9e6d-8645a427f9d5","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor of the compound original, from the same archived VLAREM II text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-06-01","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: art. 265 of the Flemish government decree of 16 May 2014 introduced it from 1 June 2015, word for word as quoted here. The later version of Art. 5.17.3.1.8 from 23 February 2017 did not change this wording. An earlier wording may have applied before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f0bab40c-1cd2-46bd-b96a-27de47702343

- inputSha256: `9c4282482a67ec239fe4e1fb6b0e17498d7a593060ced5c152163ba2fb6c52e3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-201430e6108c892b7088d560 (context), flemish-vlarem-ii-1995/p-d6eb4f121fc17f4de327100e (cited), flemish-vlarem-ii-1995/p-49485fc9ef475d381f7fc595 (cited), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (cited), flemish-vlarem-ii-1995/p-db3c3675f6f960b55a3167a5 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (context), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (context), flemish-vlarem-ii-1995/p-f8b411ef5992fafcf2d2afc2 (context), flemish-vlarem-ii-1995/p-f246dbecdaaa85efcb04bbb9 (cited), flemish-vlarem-ii-1995/p-f9634dd5049db60a734833dd (context), flemish-vlarem-ii-1995/p-21b3ce47e643b0f82c0add35 (context), flemish-vlarem-ii-1995/p-42198dc15b86f54f16453870 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-981413ab8d99dbfcf43acfdd (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-dfcae8c1ac2cec15bba1487f (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-9459217f05780092264fd9a3 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-f5edbf4cf09c958bc445c900 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-77f544353ce16e665b9a8413 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-808ae771f55caffc4c0af464 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0bab40c-1cd2-46bd-b96a-27de47702343","kind":"obligation","title":"VLAREM II art. 5.6.1.2.4 § 5, first subparagraph (version from 1 January 2025), stores of flammable liquids classified under rubric 6.4: underground tanks buried directly in the ground are covered with a layer of earth, sand or other suitable inert material at least 50 cm thick","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6eb4f121fc17f4de327100e","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.4. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-49485fc9ef475d381f7fc595","versionStart":"2025-01-01","quote":"§1. Houders die rechtstreeks in de grond worden ingegraven"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3f8e12cc0872ee0ce846c621","versionStart":"2025-01-01","quote":"§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f246dbecdaaa85efcb04bbb9","versionStart":"2025-01-01","quote":"§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-42198dc15b86f54f16453870","versionStart":"2025-01-01","quote":"§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e10","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-dfcae8c1ac2cec15bba1487f","quote":"200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"},{"id":"e11","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-77f544353ce16e665b9a8413","versionStart":"2026-11-03","quote":"53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;"}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 with tanks buried directly in the ground (the paragraph is worded passively).","evidenceIds":["e3","e4"]},"action":{"text":"Covers the directly buried tanks with a layer of earth, sand or other suitable inert material at least 50 cm thick.","evidenceIds":["e3"]},"conditions":[{"text":"The store is classified under rubric 6.4 (section 5.6.1 scope).","evidenceIds":["e4"]},{"text":"The tanks are buried directly in the ground (art. 5.6.1.2.4); tanks placed in a pit fall under art. 5.6.1.2.5, which has no such cover rule.","evidenceIds":["e1","e2","e3"]},{"text":"A tank replacing an existing tank meets all requirements of the decree except the separation distances.","evidenceIds":["e8"]}],"exceptions":[{"text":"Existing tanks (art. 5.6.1.2.11 § 1) are exempt from the distance and prohibition rules and from the section's rules on the construction and installation method of the tanks; reading: the 50 cm cover is a rule on the installation method, so the exemption reaches it (not stated in the text).","evidenceIds":["e6"]},{"text":"Underground tanks first classified under rubric 6.4 from 1 June 2015 are likewise exempt from the distance and prohibition rules, separation distances and construction and installation rules; reading: the 50 cm cover is a rule on the installation method, so the exemption reaches it (not stated in the text).","evidenceIds":["e7"]},{"text":"Short-term storage linked to transport, including loading and unloading and transfer between modes in ports, on quays or in rail yards, is not subject to the decree, unless the store is meant for regular short-term storage there.","evidenceIds":["e5"]},{"text":"Joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at the residential function of a building mainly used as a dwelling is not classified under rubric 6.4, 1°.","evidenceIds":["e9"]}],"quantities":[{"text":"Cover at least 50 cm thick.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-15: split from the compound record lk-aec4f73e-f35d-4156-94b4-cc11f86743fa, which two blind Opus initial reviews (run-lr5-opus-w6-4a7d-a and -b, package lp-4a7da34aa2de597f181fbe70) found to join separately amendable rules; this record states the rubric 6.4 cover duty for directly buried tanks. Quotations re-checked against the archived text. The original keeps its text and history.","Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), which shows arts. 5.6.1.2.4, 5.6.1.2.5, 5.6.1.2.11 and 5.6.1.2.12 in their versions from 1 January 2025 and art. 5.6.1.1.1 in its version from 1 June 2015 with no end date; the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows the same versions and no later one. Force rests on the Codex consolidation; the Official Gazette decrees behind these versions were not read for this record. Rubric 6.4 is cited from the annex 1 part for rubrics 4 to 7 in its version from 3 November 2026.","Relevant to groundworks and paving around a classified buried tank; the text does not say who designs the protective floor or what 'sufficient strength' means. Which regime applies to a given depot tank (rubric 6.4 or rubric 17) depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified. The environmental permit may set other or additional conditions.","For private heating-fuel tanks outside classified installations, VLAREM II art. 6.5.3.1 § 3 (version from 1 January 2025) sets a separate rule: the top of the tank lies at least 0.50 m below ground level and loads above it are to be avoided or carried by a sufficiently strong cover; not stated here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-aec4f73e-f35d-4156-94b4-cc11f86743fa","evidenceIds":["e3"],"note":"Atomic successor: art. 5.6.1.2.4 § 5, first subparagraph (50 cm cover, rubric 6.4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e10","e11"],"note":"Start of the archived version of Art. 5.6.1.2.4. The amendment from that date changed §§ 1 and 2; the quoted § 5 is older. The quoted wording of rubric 6.4, 1° was already in the Flemish government decree of 16 May 2014, and the change of rubric 6.4 on 3 November 2026 concerned only point 3°. An earlier version may have applied before 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd695579-0189-4666-8376-8c2a5619dc12

- inputSha256: `3fb1b5179da1fad4e10950d4717ca7457a2a04c4d06a3d351a0760583a8576c0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2299fb3f49a03d011abafa7 (context), flemish-vlarem-ii-1995/p-0757740560e4a7619726e12c (cited), flemish-vlarem-ii-1995/p-c80de41d10af3293dd2dcbae (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-f6349bf9bb4aa7fb25ab0519 (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c9055f4e3e0f69fb42ba29a5 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-1995/p-e76e9843b113dddfa4e23507 (context), flemish-vlarem-ii-1995/p-2a4c5550dfc1173989d4f4f4 (cited), flemish-vlarem-ii-1995/p-9d6ec49501613d70f7803e6a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd695579-0189-4666-8376-8c2a5619dc12","kind":"obligation","title":"Flemish VLAREM II art. 5.6.1.1.8 (storage of flammable liquids, rubric 6.4): persons employed in the installation know the nature and hazards of the stored flammable liquids and the measures to take in case of irregularities; the operator must be able to show that it gave the necessary, current instructions and evaluates them at least once a year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0757740560e4a7619726e12c","versionStart":"2015-06-01","quote":"De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0757740560e4a7619726e12c","versionStart":"2015-06-01","quote":"De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0757740560e4a7619726e12c","versionStart":"2015-06-01","quote":"Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0757740560e4a7619726e12c","versionStart":"2015-06-01","quote":"ART. 5.6.1.1.8. (vanaf 2015-06-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-c91c23bcbc4e1b8c95d727cb","versionId":"1553163","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:\n| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3\n| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-f6349bf9bb4aa7fb25ab0519","versionId":"1553163","versionStart":"2026-11-03","quote":"| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:\n17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a4c5550dfc1173989d4f4f4","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;"}],"actor":{"text":"The operator of a classified storage of flammable liquids, for the persons employed in the installation.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Gives the necessary and current instructions on the nature and hazards of the stored liquids and the measures in case of irregularities, can prove it, and evaluates the instructions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Rubric 6.4 covers stores of 'brandbare vloeistoffen': liquids not labelled with a CLP hazard pictogram, and liquid fuels not labelled with GHS02, with a flash point above 60 °C up to 250 °C. Liquid fuels labelled GHS02 are classified under rubric 17.3 instead (diesel, gas oil, light heating oil and similar liquids with a flash point of 55 °C or more under rubric 17.3.2.1.1).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"The instructions are evaluated at least once a year.","evidenceIds":["e3"]}],"quantities":[{"text":"Rubric 6.4 classes by total storage capacity: 200 l up to 50,000 l class 3 (except joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels serving a building used mainly as a dwelling); more than 50,000 l up to 5,000,000 l class 2; more than 5,000,000 l class 1. For comparison, rubric 17.3.2.1.1: 100 kg up to 20 tonnes class 3 (5 to 20 tonnes when serving a dwelling), more than 20 up to 500 tonnes class 2, more than 500 tonnes class 1.","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-3bbb36bcb5d1053d4266ad364c46e1cb (flemish-vlarem-ii-1995). Assigned passage p-0757740560e4a7619726e12c.","Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text; the passages carry no version ID. Force check (phase-2 follow-up of 9 December 2026): Codex Vlaanderen's consolidation of 9 December 2026 shows art. 5.6.1.1.8 (version from 1 June 2015) as the current version, with no later or announced future version. A consolidation is not the Official Gazette: the Gazette texts of the amending decrees were not read.","Afdeling 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, context passage p-3635f90ffdd36990cb507b64). Classification (phase-2 follow-up): annex 1 (classification list, version from 3 November 2026, Codex article versions 1553163 for rubrics 4-7.14 and 1553166 for rubrics 16-18.7, archived as readable per-rubric copies) is now quoted for rubrics 6.4 and 17.3.2.1.1; Codex shows no later or announced version of these parts on 9 December 2026. Which rubric a stored fuel falls under depends on its label (GHS02 or not) and flash point as stated on its label or safety data sheet, which Flie does not know; whether a particular depot, yard or site tank is classified, and in which class, is not concluded here. The definition of 'brandbare vloeistoffen' sits under an art. 1.1.2 heading that names chapters 4.1, 5.17 and 6.5 and sections 5.6.2 and 5.6.3 but not section 5.6.1; reading it as the definition used by rubric 6.4 and section 5.6.1 rests on the rubric 17 note that sends liquid fuels without GHS02 to rubric 6.4. The art. 1.1.2 versions of 11 and 12 December 2026 leave these definitions unchanged (compared word for word with the saved copies on 10 December 2026); the version from 12 December 2026 is quoted. A GHS02-labelled diesel, gas oil or heating oil stored in the same depot falls under rubric 17.3.2.1.1, for which chapter 5.17 has its own rules (for example lk-a8c8df04 on bund capacity).","The article does not say how the proof is given (signature, training record); no form is prescribed in the passage.","For Flie: a company with its own fuel store could record that a worker received the store instructions, with the date, and see when the yearly evaluation is due. This would be an office feature, off by default, and advice only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e11","e6","e10"],"note":"Start of the quoted versions of rubrics 6.4 and 17.3 of the classification list. The definition quoted from Art. 1.1.2 has the same wording in the version from 3 November 2026; the versions of 11 and 12 December 2026 did not change it. Art. 5.6.1.1.8 itself applies in this wording since 1 June 2015. An earlier version may have applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-c277a5d3b6437fbc31e032ca (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid om de houder te verwijderen, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd en gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig blijkt dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de minimaal vereiste inhoud nader vaststellen en de vorm van het attest bepalen.
```

### flemish-vlarem-ii-1995 p-12b3b020f55841c39f8fa13a (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
ART. 5.16.8.2. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-8dbac0c75e6a275cde83c1a0 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
§ 1. De aardgasafleverinstallatie wordt geconstrueerd overeenkomstig een code van goede praktijk, in overleg met een erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a), van het VLAREL. Voor de constructie van de aardgasafleverinstallatie mag alleen gebruikgemaakt worden van producten en onderdelen die voldoen aan de toepasselijke codes van goede praktijk.
§ 1/1. ...
```

### flemish-vlarem-ii-1995 p-03e2766e4020066660b1e11c (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
§ 6. De elektromagnetische afsluiters van de aardgasafleverinstallatie zijn zo uitgevoerd dat ze bij het wegvallen van de elektrische voeding automatisch de veilige positie innemen.
```

### flemish-vlarem-ii-1995 p-6183aba89794165e9f2b944f (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
§ 7. De exploitant stelt een zoneringsplan op. De elektrische installatie wordt uitgevoerd volgens de bepalingen van het Algemeen Reglement op de Elektrische Installaties en het zoneringsplan.
Binnen een gezoneerd gebied is :
1° het verboden te roken;
2° de aanwezigheid van open vuur verboden;
3° de aanwezigheid van voorwerpen met een oppervlaktetemperatuur van meer dan 300° C (573 K) verboden;
4° de aanwezigheid van verbrandingsmotoren, machines en andere toestellen verboden, tenzij de uitvoering van deze apparaten voldoet aan de Europese wetgeving voor toepassing in explosieve gebieden en geschikt is voor de desbetreffende zone.
Tijdelijk werken met deze apparaten is toegestaan als de gebruiker specifieke regels volgt volgens ATEX 137.
De verboden worden door middel van genormeerde veiligheidssignalering aangegeven.
De exploitant voorziet één of meer schakelaars in het niet-gevaarlijke gebied, die de elektrische installatie binnen het explosiegevaarlijke gebied in alle polen en fasen tegelijkertijd kan uitschakelen.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-c328e6a1f206d6273ca93e3a (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
§ 3. Controle en periodiek onderzoek
1° De in § 1 bedoelde sproeiinstallatie met haar toebehoren wordt tenminste om de maand op de goede werking getest door de exploitant of een door hem aangestelde deskundige. De testresultaten worden genoteerd in een notitieboek dat ter beschikking wordt gehouden van de toezichthouder alsmede van de erkende milieudeskundige belast met de in sub 2° vermelde controles.
2° De goede werking van de sproeiinstallatie met haar toebehoren wordt vóór de ingebruikname en vervolgens tenmin-ste jaarlijks gecontroleerd door een milieudeskundige in de discipline toestellen onder druk.
De erkende milieudeskundige stelt met betrekking tot elke uitgevoerde controle een verslag op waarin hij tenminste vermeldt:
a) de gedetailleerde opgave van de gedane nazichten, onderzoeken en beproevingen, welke hijzelf uitgevoerd heeft alsmede van de hierbij gedane vaststellingen;
b) het ondubbelzinnige besluit dat de sproei-installatie al of niet:
- voldoet aan onderhavige voorschriften alsmede aan alle andere eisen die de goede en veilige werking van de sproei-installatie moeten waarborgen;
- een conceptiefout of enig ander zichtbaar gebrek vertoont dat de goede werking van de sproei-installatie zou kunnen schaden.
3° Het vulcentrum mag slechts worden in gebruik genomen, respectievelijk verder worden geëxploiteerd, indien:
a) uit de sub 1° en sub 2° bedoelde onderzoeks- en controleresultaten blijkt dat de goede en veilige werking van de sproei-installatie is gewaarborgd;
b) de nodige maatregelen zijn getroffen om de vastgestelde tekorten binnen de in het controleverslag gestelde termijn te verhelpen en mits de nodige voorzorgsmaatregelen zijn getroffen om ondertussen dezelfde veiligheidseisen verder te waarborgen.
```

### flemish-vlarem-ii-1995 p-6d66d3ed0eafc753af596811 (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 5.16.8.1. (vanaf 2017-02-23)
Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubrieken 16.9.d en 16.9.e van de indelingslijst voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de aardgasafleverinstallaties die niet voor publiek toegankelijk zijn.
```

### flemish-vlarem-ii-1995 p-6873e88d0acf7e100b44219f (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 5.16.8.5. (vanaf 2017-02-23)
Afstandsregels
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-41a70b3296d8fb6e2b23bdf1 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 246. (vanaf )
Aan afdeling 5.16.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt een artikel 5.16.7.9 toegevoegd dat luidt als volgt:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“Art. 5.16.7.9. De aflevereenheid wordt alleen bevoorraad vanuit het openbaar aardgasleidingnet of een leidingnet voor tot aardgaskwaliteit opgewaardeerd biogas.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c25caf7bfe7b7395a9bfc915 (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 247. (vanaf )
In afdeling 5.16.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden het woord “station”, het woord “aardgastankstation”, de woorden “het aardgastankstation” en het woord “aardgastankstations” telkens vervangen door respectievelijk het woord “aardgasafleverinstallatie” , het woord “aardgasafleverinstallatie”, de woorden “de aardgasafleverinstallatie” en het woord “aardgasafleverinstallaties”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6b3f926e49467226d347fc8b (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 248. (vanaf )
In het opschrift van afdeling 5.16.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt tussen de woorden “motorvoertuigen met” en het woord “aardgas” het woord “samengeperst” ingevoegd en wordt tussen het woord “opgewaardeerd” en het woord “biogas” het woord “samengeperst” ingevoegd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-08d0d7f0c54ecee117909ec0 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 249. (vanaf )
Vanaf 1 juni 2015 wordt in afdeling 5.16.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, de woorden “vermeld in artikel 6, 1°, a) van het VLAREL” telkens opgeheven en worden de woorden “vermeld in artikel 6, 1°, e) van het VLAREL” opgeheven. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1da8f3d03d4f505abe87f9fe (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 250. (vanaf )
Aan artikel 5.16.8.1, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “rubriek 16.9.d” vervangen door de woorden “rubrieken 16.9.d en 16.9.e” en wordt de zinsnede “voor de verdeling van samengeperst aardgas of tot aardgaskwaliteit opgewaardeerd samengeperst biogas” toegevoegd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-059f7b500e39ebbe8b75690e (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 251. (vanaf )
In artikel 5.16.8.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 5 wordt de zin “Als de compressor of aardgasopslag geplaatst is in een gesloten lokaal, is:” vervangen door de zin “Als de compressor of aardgasopslag geplaatst is in een gesloten lokaal, is het lokaal:”;
2° in paragraaf 5 worden de woorden “het lokaal” telkens opgeheven;
3° in paragraaf 7 wordt het woord “AREI” vervangen door de woorden “Algemeen Reglement op de Elektrische Installaties”.
```

### flemish-vlarem-ii-1995 p-e692d7b3ebb1482c4ea3230c (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 5.16.7.9. (vanaf 2014-10-04)
De aflevereenheid wordt alleen bevoorraad vanuit het openbaar aardgasleidingnet of een leidingnet voor tot aardgaskwaliteit opgewaardeerd biogas.
```

### flemish-vlarem-ii-1995 p-89a28b69067e92b0abf86c6e (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 5.16.8.8. (vanaf 2014-10-04)
Controles
De aardgasafleverinstallatie mag niet in dienst genomen worden voor de exploitant in het bezit is van een attest dat afgeleverd is door een erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a), van het VLAREL, waaruit op ondubbelzinnige wijze blijkt dat de aardgasafleverinstallatie voldoet aan de voorschriften van dit hoofdstuk. De erkende milieudeskundige stelt het attest op aan de hand van onderzoeken die hij zelf uitvoert, of op basis van attesten die door andere erkende milieudeskundigen opgesteld zijn en die de exploitant kan voorleggen.
De aardgasafleverinstallatie wordt overeenkomstig artikel 5.16.1.8, § 2, periodiek onderzocht door een erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a), van het VLAREL.
In geval van een onbemande aardgasafleverinstallatie wordt minstens wekelijks een visuele inspectie uitgevoerd door de exploitant of zijn aangestelde.
Om de twaalf maanden worden de verdeelslangen onderworpen aan een druktest bij een druk van minimaal 375 bar door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen. De verdeelslangen worden daarvoor van de verdeelzuil verwijderd en mogen alleen opnieuw in dienst genomen worden als bij die beproeving geen gebreken optreden.
Onverminderd de overige bepalingen aangaande de periodieke onderzoeken opgenomen in hoofdstuk 5.16, wordt de aardgasafleverinstallatie onderworpen aan het keuringsschema zoals opgenomen in bijlage 5.16.7. De drooginstallaties worden jaarlijks aan een controle onderworpen door de exploitant of zijn aangestelde.
Van de controles en keuringen, vermeld in het eerste tot en met zesde lid, wordt door de vermelde uitvoerder van de keuring een attest opgesteld. De exploitant houdt die attesten ter beschikking van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-0d74149bc3fdb74adbf770c1 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 5.17.1.5. (vanaf 2015-06-01)
...
```

### flemish-environment-technical-update-decree-2011-12-23 p-17379a1dab6476e9a47e0363 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
§ 6. De elektromagnetische afsluiters van het aardgastankstation zijn zo uitgevoerd dat ze bij het wegvallen van de elektrische voeding automatisch de veilige positie innemen.
```

### flemish-environment-technical-update-decree-2011-12-23 p-27a562d92c64fb1165b10647 (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
§ 7. De exploitant stelt een zoneringsplan op. De elektrische installatie wordt uitgevoerd volgens de bepalingen van het AREI en het zoneringsplan.
Binnen een gezoneerd gebied is :
1° het verboden te roken;
2° de aanwezigheid van open vuur verboden;
3° de aanwezigheid van voorwerpen met een oppervlaktetemperatuur van meer dan 300° C (573 K) verboden;
4° de aanwezigheid van verbrandingsmotoren, machines en andere toestellen verboden, tenzij de uitvoering van deze apparaten voldoet aan de Europese wetgeving voor toepassing in explosieve gebieden en geschikt is voor de desbetreffende zone.
Tijdelijk werken met deze apparaten is toegestaan als de gebruiker specifieke regels volgt volgens ATEX 137.
De verboden worden door middel van genormeerde veiligheidssignalering aangegeven.
De exploitant voorziet één of meer schakelaars in het niet-gevaarlijke gebied, die de elektrische installatie binnen het explosiegevaarlijke gebied in alle polen en fasen tegelijkertijd kan uitschakelen.
```

### flemish-environment-technical-update-decree-2011-12-23 p-e4ab7058bc1d6f383ab016c1 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
Art. 5.16.8.3. De vulplaats
De vulplaats, dat is de plaats om het voertuig te stationeren tijdens de bevoorrading, bevindt zich volledig op het terrein van de inrichting.
De vulplaats bevindt zich in openlucht. De eventuele overkapping ervan is zo uitgevoerd dat ophoping van het afgeleverde gas niet mogelijk is.
De vulplaats is voldoende verlicht.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2bbb05888b85146e6f952bdf (context by lk-b875d582-ab30-4432-ada2-555f182407bb)

```text
ART. 252. (vanaf )
Vanaf 1 juni 2015 wordt in artikel 5.16.8.5, §4, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, het nummer “5.16.6.3” vervangen door het nummer “5.17.3.3.3”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-permit-government-decree-2015 p-1d030f0bdb1f84c8226e03ed (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
In artikel 5.16.8.1, tweede lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-c2a39706665915ea739c1e15 (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
In artikel 5.16.8.2, § 5, 6°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-8d49a6b56b4e41fc380717cc (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
In artikel 5.16.8.4, § 6, 5°, c), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-d9933f97dbbf5f0d00700ff2 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
In artikel 5.16.4.4.11, § 1, vierde lid, 2°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunningsaanvraag" vervangen door "aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-4d8c6938c76f44c3d78f211d (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
Art. 129. In artikel 5.16.7.6, § 1 en § 2, en artikel 5.16.7.7, § 3 en § 4, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt het woord "voertuig" telkens vervangen door het woord "motorvoertuig".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-af3b91293ec78f4a4182c318 (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
Art. 130. In artikel 5.16.8.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 27 november 2015, wordt een paragraaf 1/1 ingevoegd, die luidt als volgt:
" § 1/1. Deze paragraaf voorziet in de gedeeltelijke omzetting van de richtlijn 2014/94/EU van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de uitrol van infrastructuur voor alternatieve brandstoffen.
Connectoren en aansluitpunten van publiek toegankelijke inrichtingen voor de bevoorrading van motorvoertuigen met CNG die met ingang van 18 november 2017 in gebruik worden genomen of worden vernieuwd, voldoen aan de technische specificaties van de norm NBN EN ISO 14469:2017, delen I en II.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-dbfc0c0b0e28284f7acf5122 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053, lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
Art. 131. In artikel 5.16.8.3, eerste lid, en artikel 5.16.8.4, § 3, eerste lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt het woord "voertuig" vervangen door het woord "motorvoertuig".
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-81cc5f3d1e20b7d7de7df62d (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
ART 26. (vanaf 2025-01-01)
Aan artikel 5.6.1.3.19, §3, derde lid, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de volgende zin toegevoegd:
“De Vlaamse minister kan de minimaal vereiste inhoud nader vaststellen en de vorm van het attest bepalen.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-b8f2df71d43bf93c6e15b271 (cited by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
ART 27. (vanaf 2025-01-01)
In artikel 5.16.8. van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, wordt paragraaf 1/1 opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-ce3abe4cbe4253721597d865 (context by lk-b875d582-ab30-4432-ada2-555f182407bb, lk-d8e7d340-6fb6-4e00-93ac-abcdf9703053)

```text
ART 28. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-0431ce45c05a7db852e35005 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§5. Voor de vergunningsplichtige en meldingsplichtige installaties die op 1 januari 2009 vergund respectievelijk gemeld zijn waarvoor volgens de op 1 januari 2008 bestaande regeling in deze afdeling geen attest van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen vereist was, wordt het onderzoek, vermeld in deze afdeling, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een eerste maal uitgevoerd uiterlijk op 1 januari 2011.
Voor bovenvermelde installaties, die bovendien niet voldoen aan de in deze afdeling opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstesten de veiligheidsvoorzieningen van drukapparaten, worden deze voorschriften vervangen door volgende bepalingen: met het oog op het eerste onderzoek bezorgt de exploitant van de installatie aan de erkende milieudeskundige alle documenten die het mogelijk kunnen maken over de veiligheid van de installatie te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de installatie en tot elke andere controle die hij nodig acht.
De op 1 januari 2009 lopende attesten van een onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen die volgens de op 1 januari 2008 bestaande regeling in deze afdeling vereist waren, blijven geldig tot op de datum die in het attest is vermeld; is er in het attest geen datum vermeld dan blijft het attest van kracht volgens de op 1 januari 2008 bestaande regeling voor de geldigheidsduur van het attest.
```

### flemish-vlarem-ii-1995 p-43d3c03c2e9667feaa40563a (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.3.2.1 (vanaf 2015-06-01)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in rubriek 17.1.2.1 van de indelingslijst.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f5dddf9c7177d7947f7f4e93 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.3.2.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-1995 p-8fe9356377841d6e67e8801d (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte. Als de opslagplaats zich in een gebouw of op een plaats bevindt dat/die voor het publiek vrij toegankelijk is, wordt deze opslagplaats of de stockeringszones afgesloten met een hekwerk van onbrandbaar materiaal van ten minste twee meter hoogte, of worden de recipiënten opgeslagen in afsluitbare metalen kooien.
```

### flemish-vlarem-ii-1995 p-60ef837594079c0fe21bc77b (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§5. In de opslagplaatsen en in de zones die begrensd zijn door de veiligheidsafstanden en de schermen, vermeld in artikel 5.17.3.2.4, is het verboden enige overtappingsoperatie uit te voeren.
```

### flemish-vlarem-ii-1995 p-f9c10cae8657cc8bda992cb0 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5)

```text
ART. 5.17.3.2.4. (vanaf 2015-06-01)
Scheidingsafstanden voor open en gesloten opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-e56f2fad-5320-4d93-9779-50c6525224d1, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3, lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-e56f2fad-5320-4d93-9779-50c6525224d1, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3, lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-e56f2fad-5320-4d93-9779-50c6525224d1, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3, lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-57aff57559f73a3e2e3e0faf (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-e56f2fad-5320-4d93-9779-50c6525224d1, lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
ART. 264. (vanaf )
In artikel 5.17.2.12 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008, 17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° paragraaf 2 wordt vervangen door wat volgt:
“§2. Na een vakkundige herstelling mag de houder pas opnieuw in gebruik worden genomen als die een geslaagde dichtheidsbeproeving als vermeld in artikel 5.17.2.8, heeft ondergaan en er een attest werd afgeleverd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of een bevoegd deskundige, of, voor de opslag van P3- of P4-producten die bestemd zijn voor de verwarming van gebouwen door een erkend stookolietechnicus. Daaruit moet ondubbelzinnig blijken dat de houder en de installatie voldoen aan de voorschriften van dit besluit.”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen inzake explosiebeveiliging en voorkoming van grondwaterverontreiniging getroffen te worden.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bcd0a58f981c3076044fcd07 (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-e56f2fad-5320-4d93-9779-50c6525224d1, lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
ART. 265. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, afdeling 5.17.3, dat bestaat uit artikel 5.17.3.1 tot en met 5.17.3.20, vervangen door een afdeling dat bestaat uit artikel 5.17.3.1.1 tot en met 5.17.3.3.17:
“Afdeling 5.17.3. Opslagplaatsen voor gevaarlijke gassen
Subafdeling 5.17.3.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-be6b66204a952020300ca1ab (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc, lk-e56f2fad-5320-4d93-9779-50c6525224d1, lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
Art. 5.17.3.1.1. §1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-1f4fb42ab9b95b5adc1cca90 (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§4. De stockeringszones worden aangegeven door middel van wanden, veiligheidsschermen, markeringen op de grond, kettingen of vaste afbakeningen op 1 m hoogte. Als de opslagplaats zich in een gebouw of op een plaats bevindt dat/die voor het publiek vrij toegankelijk is, wordt deze opslagplaats of de stockeringszones afgesloten met een hekwerk van onbrandbaar materiaal van ten minste twee meter hoogte, of worden de recipiënten opgeslagen in afsluitbare metalen kooien.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b6d1b32cdd4622c989f1cc27 (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§5. In de opslagplaatsen en in de zones die begrensd zijn door de veiligheidsafstanden en de schermen, vermeld in artikel 5.17.3.2.4, is het verboden enige overtappingsoperatie uit te voeren.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-09c3dc856bac9807509a7102 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5)

```text
Art. 5.17.3.2.4. Scheidingsafstanden voor open en gesloten opslagplaatsen
```

### flemish-vlarem-ii-1995 p-6e03e56d50c8a497c5ab9568 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§2. Het scherm heeft een hoogte van minimaal 2 m en overschrijdt de maximale hoogte van de opgeslagen recipiënten met minimaal 0,5 m.
```

### flemish-vlarem-ii-1995 p-b5d8db85054efe8ad7c1ca11 (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
ART. 5.17.3.2.3. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-a0607c44cfb492fa8d2966c4 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§1. Als er in de inrichting gassen gerangschikt in verschillende groepen, vermeld in artikel 5.17.3.1.1, §4, worden opgeslagen, wordt de opslagplaats verdeeld in verschillende stockeringszones, waarbij in elke stockeringszone enkel gassen gerangschikt in eenzelfde groep mogen worden gestockeerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Tussen deze verschillende stockeringszones bestaan minimum de afstanden, vermeld in artikel 5.17.3.2.4.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-ed79383e643e0786525a6705 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
80° rubriek 16.9 wordt vervangen door wat volgt:
“
16.9. | aardgas:
| a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
| | 1° | tot en met 1000 m³ | 3
| | 2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
| | 3° | van meer dan 10.000 m³ | 1 | | A | M2
| b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
| c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
| d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
| e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
”;
81° in rubriek 16.10 wordt in kolom 6 de letter “E” vervangen door de code “M2”;
82° in rubriek 16.11 wordt aan kolom 6 de code “M1” toegevoegd;
83° rubriek 16.12 wordt vervangen door wat volgt:
“
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
| 1° | koolstofdioxidestromen afvangen | 1 | N | A | M2
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6b76a5a2028bb28b3cbfcbab (cited by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
| 2° | koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
| 3° | broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
”;
84° in rubriek 17.1.1, 3° wordt aan kolom 6 de code “M2” toegevoegd;
85° in rubriek 17.1.2.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
86° in rubriek 17.1.2.2, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
87° in rubriek 17.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
88° in rubriek 17.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
89° in rubriek 17.3.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
90° in rubriek 17.3.2.1.1, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
91° in rubriek 17.3.2.1.2, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
92° in rubriek 17.3.2.2, 3°, a) tot en met c), wordt aan kolom 6 de code “M2” toegevoegd;
93° in rubriek 17.3.2.3, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
94° in rubriek 17.3.3, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
95° in rubriek 17.3.4, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
96° in rubriek 17.3.5, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
97° in rubriek 17.3.6, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
98° in rubriek 17.3.7, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
99° in rubriek 17.3.8, 3°, wordt in kolom 6 de letter “E” vervangen door de code “M2”;
100° in rubriek 18.1, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-a59478ae5af85e992e4151c5 (context by lk-bd148a59-5caa-481e-80c1-1424462789f5, lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
101° in rubriek 18.2, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
102° in rubriek 18.4 wordt aan kolom 6 de code “M2” toegevoegd;
103° in rubriek 18.5 wordt aan kolom 6 de code “M1” toegevoegd;
104° in rubriek 18.6 wordt aan kolom 6 de code “M1” toegevoegd;
105° er wordt een rubriek 18.8 toegevoegd, die luidt als volgt:
“
18.8. | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
| 1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
| 2° overige ertsen | 1 | N | A | M2 | O
”;
106° in rubriek 19.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
107° in rubriek 19.2, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
108° rubriek 19.4, 3°, wordt opgeheven;
109° in rubriek 19.4, 4°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
110° in rubriek 19.5, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
111° rubriek 19.7 wordt opgeheven;
112° in rubriek 19.9 wordt aan kolom 4 de letter “E” toegevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
113° rubriek 20.1 wordt vervangen door wat volgt:
“
20.1. | energie-industrie (zie ook rubriek 6)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (context by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1c767f880e483183be49cc0f (context by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e9ce584ab38ebd8b05c81a6c (cited by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6e2ce7b76bd8a461dacf1ea1 (cited by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-250105fbd372b82b61d3b7f1 (context by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995 p-c34eb1405cad15a0390e5756 (cited by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
"dijkkruin": bovenste horizontale gedeelte van de dijk tussen binnen- en buitenbeloop;
- "exploitatiefase": periode gedurende de welke de stortplaats wordt uitgebaat met inbegrip van de definitieve afwerking van de stortplaats;
- "nazorgfase": periode volgend op de exploitatiefase.
DECONTAMINATIE VAN INFECTUEUS AFVAL(subafdeling 5.2.2.13)
1° "decontaminatie" : het proces waarbij de belading met micro-organismen op infectieuze afvalstoffen wordt teruggebracht tot een niveau waar de kans op besmetting voldoende klein wordt geacht. In het kader van decontaminatie van infectieuze afvalstoffen gaat het om de behandeling van dat afval met verzadigde vochtige hitte;
2° "vochtige hitte" : opwarming van afval met behulp van verzadigde stoom, een agens dat zijn warmte op een efficiëntere wijze afgeeft aan de afvalstoffen dan droge lucht;
3° "shredder" : toestel dat afvalstoffen verkleint tot ze een gewenste grootte hebben bereikt;
4° "verkleining" : proces waarbij afvalstoffen mechanisch worden verkleind;
5° "decontaminatieproces" : geheel van alle stappen die nodig zijn om afvalstoffen te decontamineren, vanaf de belading van het toestel tot en met de ontlading van het toestel, met inbegrip van de mechanische verkleining van de afvalstoffen;
6° "decontaminatiefase" : de fase van het decontaminatieproces waarin met behulp van verzadigde stoom de procestemperatuur minstens gelijk aan de doeltemperatuur wordt gehouden;
7° "decontaminatieprogramma" : set van procesparameters en vooropgestelde tijdsduur die de afvalstoffen moeten doorbrengen in de decontaminatiefase;
8° "decontaminatiecyclus" : één enkele uitvoering van het decontaminatieproces;
9° "decontaminatie-installatie" : het volledige toestel dat instaat voor het decontaminatieproces, inclusief toebehoren dat noodzakelijk is om risico's voor mens en milieu toe te beperken, zoals shredders, filters, en dergelijke;
10° "infectieus" : de stoffen en preparaten die levensvatbare micro-organismen of hun toxinen bevatten, waarvan bekend is of waarvan sterk wordt vermoed dat ze ziekten bij de mens of bij andere levende organismen veroorzaken.
DEFINITIES ASBESTBEHEERSING
(Hoofdstukken 2.6, 4.7 en 6.4)
- "asbest": de vezelachtige silicaten actinoliet, amosiet (bruin asbest), anthofylliet, chrysotiel (wit asbest), crocidoliet (blauw asbest) en tremoliet;
- "ruw asbest": het produkt verkregen bij een eerste verbrijzeling van asbesthoudend gesteente;
- « Hechtgebonden asbest » : asbestcement, asbesthoudende vloertegels en vloerbekledingen, asbesthoudende bitumen en roofingproducten en asbesthoudende pakkingen en dichtingen waarvan het bindmiddel bestaat uit cement, bitumen, kunststof of lijm;
- « Niet hechtgebonden asbest » : alle andere asbesthoudende materialen;
```

### flemish-vlarem-ii-1995 p-bdebf8379e081b0523f4f113 (cited by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- "gebruik van asbest": werkzaamheden waarbij per jaar een hoeveelheid van meer dan 100 kg ruwe asbest wordt behandeld en die betrekking hebben op:
a) de produktie van ruw asbest uit asbest-houdend gesteente met uitzondering van alle procédé's die rechtstreeks verbonden zijn met het winnen van het gesteente; en/of
b) de vervaardiging en industriële afwerking van produkten die ruwe asbest bevatten, zoals asbestfrictiemateriaal, asbestfilters, asbestweefsels, asbestpapier en -karton, koppelings-, dichtings-, verpakkings- en verstevigingsmateriaal van asbest, vloerbedekkingen van asbest en asbesthoudende vulmiddelen;
- "werken met asbesthoudende produkten": andere werkzaamheden dan gebruik van asbest, ten gevolge waarvan asbest in het milieu terecht kan komen.
DEFINITIES BEDEKKINGSMIDDELEN
(Hoofdstuk 5.4.)
- "verf of lak": bereidingen met inbegrip van alle componenten nodig voor het aanbrengen ervan, die in een continue laag op een voorwerp worden aangebracht om daaraan een decoratief, beschermend of ander functioneel effect te verlenen;
- "organische oplosmiddelen": iedere organische stof die bij een temperatuur van 293,15 °K een dampdruk heeft van 0,133 kPa of hoger, of die onder de specifieke gebruiksomstandigheden een overeenkomstige vluchtigheid heeft, en die:
- ofwel afzonderlijk of in combinatie met andere agentia gebruikt wordt om grondstoffen, produkten, of afvalstoffen op te lossen;
- ofwel als een reinigingsprodukt gebruikt wordt om verontreinigende stoffen op te lossen of als een oplossend pro-dukt of als een dispersiemedium of als een viscositeitsregelend produkt, of als een weekmaker of als een bewaarmiddel;
- "voorbehandeling": het verwijderen van vuil, olie en vet, hamerslag, gloei-, wals- of lashuid, roest of andere corrosie-produkten, oude laklagen, enz. van voorwerpen die moeten worden geverfd, gelakt of vernist;
- "mechanische voorbehandeling": voorbehandeling op mechanische wijze zoals bikken, borstelen, schuren en (pneumatisch, werp- of nat)stralen;
- "thermische voorbehandeling": voorbehandeling door het afbranden of het vlamstralen;
- "chemische voorbehandeling":
a) het chemisch reinigen met:
- een alkalisch ontvettingsmiddel in ontvettingsbaden, in sproeitunnels of met een stoomstraal;
- organische oplosmiddelen in dompelbakken, sproeitunnels, met de hand of in dampontvettingstoestellen;
- emulsies of met produkten die tijdens het reinigen emulsies vormen;
b) het beitsen om oxyden of een walshuid te verwijderen;
c) het aanbrengen van anorganische conversielagen gevormd door inwerking van chemische stoffen waarbij het metaal zelf aan de deklaag meewerkt;
```

### flemish-vlarem-ii-1995 p-555e9159b1312deca84ce858 (context by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- "pneumatisch spuiten": het verstuiven van verf door een snelle luchtstroom;
- "warm spuiten": het spuiten van verf waarvan de viscositeit van de verf is verlaagd door het verhogen van de tempera-tuur van de verf;
- "airless spuiten": het verstuiven van de verf zonder luchtstroom door deze onder zeer hoge druk van circa 4.000 tot circa 20.000 kPa door een nauwe hardmetalen sproeier te spuiten;
- "elektrostatisch spuiten": het verstuiven van verf door middel van een elektrische hoogspanning van circa 90 tot circa 175 kV;
- "elektroforetisch lakken": het aanbrengen van lak door middel van een dompeltank waarin zich de met water verdunbare lak bevindt en waarbij tussen het voorwerp en de wand van de tank een elektrische gelijkspanning wordt aangelegd.
- "emailleren": het op voorwerpen tot smelten brengen van een glasachtige massa die vervolgens in een emailleeroven op hoge temperatuur (circa 800 tot circa 900° C) wordt gebrand met email als resultaat;
- "moffelen": het versneld laten drogen en doorharden van laklagen op voorwerpen door toepassing van objecttempera-turen boven 100 °C.
DEFINITIES BODEM
1° bodem : de bovenste laag van de aardkorst die begrensd is door het vaste gesteente en het aardoppervlak. De bodem bestaat uit minerale deeltjes, organisch materiaal, water, lucht en levende organismen;
2° ondergrond : het gedeelte van de aardkorst dat onder de bodem ligt;
3° bodemmaterialen : de bodemmaterialen, vermeld in artikel 2, 33°, van het Bodemdecreet van 27 oktober 2006.
DEFINITIES PESTICIDEN (hoofdstuk 5.5.)
1° « pesticide » :
a) een gewasbeschermingsmiddel : een gewasbeschermingsmiddel als vermeld in artikel 2 van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
b) een biocide : een biocide als vermeld in artikel 1, § 1, 1°, van het koninklijk besluit van 22 mei 2003 betreffende het op de markt brengen en het gebruiken van biociden;
2° « restvloeistoffen » :
met gewasbeschermingsmiddelen gecontamineerde vloeistoffen, namelijk :
a) de sterk verdunde tankmengsels die overblijven, na doeltreffende reiniging op het veld, van de apparatuur, voor de toepassing van gewasbeschermingsmiddelen;
b) vloeistoffen van het morsen tijdens het vullen van de apparatuur voor de toepassing van gewasbeschermingsmiddelen;
c) vloeistoffen, afkomstig van een inrichting voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, horende bij een inrichting voor de opslag en het behandelen van restvloeistoffen;
```

### flemish-vlarem-ii-1995 p-777020df381d12ddd1a46b58 (context by lk-c79ad176-5fb5-4b21-9f51-a2a1b967d0f0)

```text
- interne afvalstortplaatsen (d.w.z. waar een afvalproduct zijn eigen afval op de plaats van de productie verwijdert, en
- een terrein dat permanent (d.w.z. meer dan een jaar lang) wordt gebruikt voor de tijdelijke opslag, maar met uitsluiting van:
- voorzieningen waar afvalstoffen worden uitgeladen ter voorbereiding van verder transport voor terugwinning, behandeling of verwijdering elders, en
- van opslag van afval voorafgaand aan terugwinning of behandeling voor een periode van in de regel minder dan drie jaar, of
- van opslag van afvalstoffen voorafgaand aan verwijdering, voor een periode van minder dan een jaar.
- "monostortplaats": elke stortplaats waar een bepaalde afvalstof die in grote hoeveelheden ontstaat afzonderlijk wordt gestort;
- "stortvak": genummerd onderdeel van het totale beschikbare stortvolume;
- "stortzone": zone van de stortplaats waar de stort- en verdichtingsactiviteiten geschieden en waar de afvalstoffen in de loop van de werkdag niet hoeven afgedekt te worden;
- "stortfront": breedte van de stortzone waar de aflaadactiviteiten van afvalstoffen geschieden;
- "afsluitlaag": laag op bodem en wanden van de stortplaats die het doorsijpelen van percolaat naar bodem en grondwater moet verhinderen;
- "afdichtlaag": laag aangebracht op een stortvak waar de stortactiviteiten definitief beëindigd zijn en die het binnen-dringen van water in de gestorte afvalstoffen moet beletten;
- "eindafdek": laag aangebracht op een stortvak boven op de afdichtlaag bij de definitieve beindiging van de stortactivi-teiten;
- "percolaat": iedere vloeistof die door de gestorte afvalstoffen sijpelt en afkomstig is uit de stortplaats of zich daarin bevindt;
- "steekvast" (inzake slibvormige afvalstoffen): voldoende ontwaterd zodat de betreedbaarheid en de stabiliteit van de stortplaats nooit in het gedrang komen;
- "solidificatie": fysico-chemische behandeling waarbij de in de afvalstof aanwezige gevaarlijke stoffen worden ge-mmobiliseerd via chemische of fysico-chemische omlegging;
- "openbare stortplaats": iedere stortplaats die krachtens het Afvalstoffenplan een openbare functie heeft;
- "stortdijken": dijken die de stortplaats begrenzen;
"dijkbelopen": schuine gedeelten (taluds) van de dijken;
binnenbeloop: talud aan de zijde waar gestort wordt;
buitenbeloop: talud aan de zijde van de omliggende percelen;
```

### flemish-vlarem-ii-1995 p-6d0405dc37baf452d0f5039f (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.3.3.15. (vanaf 2015-06-01)
Onderhoud
De houders worden in goede staat gehouden.
Elk gebrek dat de veiligheid van de buren of het personeel in gevaar kan brengen, wordt onmiddellijk verholpen.
De beschermingsbekleding op de bovengrondse buisleidingen en houders wordt in goede staat gehouden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bed215324516fc36b4f4ceb3 (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.4.1.1. (vanaf 2015-06-01)
Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-aacda7fe0e35fb1c8d864038 (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.4.1.2. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-256c0827eccaf30608e03f3f (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
§1. Voor de toepassing van deze afdeling moet rekening worden gehouden met alle gevarenpictogrammen waardoor een gevaarlijk product gekenmerkt wordt volgens de CLP-verordening. Voor de vloeibare brandstoffen dient enkel rekening gehouden met het gevarenpictogram GHS02.
```

### flemish-vlarem-ii-1995 p-87ff9921f54b4ffc71c6d2eb (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit reglement.
Als de gevaarlijke producten, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke gevaarlijke producten kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-34afae6c34865232b4f3d09c (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.4.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-c26f9bfb08b51290131f44b3 (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
§1. Met behoud van de toepassing van verdere bepalingen worden de nodige voorzorgsmaatregelen getroffen om te vermijden dat producten met elkaar in contact komen waarbij: <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° gevaarlijke chemische reacties kunnen plaatsvinden;
2° producten met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
3° producten samen ontploffingen of branden kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-ea87a60c85f77c79822a97e0 (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in bijlage 5.17.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-vlarem-ii-1995 p-9c68a88d9cea30c73006e2d3 (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-750236ff5f2b8dee08f70630 (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
ART. 5.17.4.1.7. (vanaf 2015-06-01)
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-97db46be26c67626b31370ac (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 270. (vanaf )
In artikel 5.17.3.20 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008,17 februari 2012 en 7 juni 2013, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt het woord “indien” vervangen door het woord “nadat”;
2° in paragraaf 3 wordt het eerste lid vervangen door wat volgt:
“Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt, binnen een termijn van 36 maanden, de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.”;
3° in paragraaf 3, tweede lid, worden de woorden “en gevuld met zand, schuim of een gelijkwaardig inert materiaal” opgeheven;
4° in paragraaf 3, tweede lid, wordt de zin “Hierbij dienen de nodige maatregelen getroffen te worden voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen.” vervangen door de zin “De nodige maatregelen worden getroffen voor explosiebeveiliging en de voorkoming van bodem- en grondwaterverontreiniging.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2a14804b3619a73ff3d62660 (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 271. (vanaf )
Vanaf 1 juni 2015 wordt in hoofdstuk 5.17 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 februari 2012, afdeling 5.17.4, dat bestaat uit artikel 5.17.4.1.1 tot en met 5.17.4.4.4, vervangen door een afdeling dat bestaat uit artikel 5.17.4.1.1.1 tot en met 5.17.4.4.3.4:
“Afdeling 5.17.4. Gevaarlijke vaste stoffen en vloeistoffen
Subafdeling 5.17.4.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8790c31227e274e9fea28466 (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f, lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
Art. 5.17.4.1.1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17 van de indelingslijst voor zover het gevaarlijke vaste stoffen of vloeistoffen betreffen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-e34ce1662bf09766ec61790d (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
§3. In de opslagplaatsen en in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in bijlage 5.17.1, is het verboden enige fabricatie- of andere behandelingsoperatie uit te voeren die geen betrekking heeft op de opslag en overslag van de producten.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-31cb4d5f5f217f8e2525bb70 (cited by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
§4. De producten mogen niet buiten de daartoe bestemde opslagruimte worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een hiervoor voorbehouden plaats die duidelijk is aangegeven.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-f98fc18d290e8e8898173823 (context by lk-d29a38a8-3a90-4388-8dd4-0ff0486e1d6f)

```text
Art. 5.17.4.1.6. §1. Ten opzichte van bovengrondse compartimenten voor producten gekenmerkt door een of meerdere gevarenpictogrammen worden minimale scheidingsafstanden gerespecteerd zoals vermeld in bijlage 5.17.1.
```

### flemish-vlarem-ii-1995 p-8a03fb132ad38e2ea968c673 (context by lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-c54e96cf32491adcda029766 (context by lk-d84c0e77-d96e-4995-ab89-2a0760cfcbbc)

```text
§3. De lege recipiënten worden binnen hun respectieve stockeringszones opgeslagen op een hiervoor voorbehouden plaats die als dusdanig duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-d9ca4d9dfdc7bdd575149e35 (context by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
§ 6. De tankzuil is uitgerust met een verdeelslang die :
1° een losbreekkoppeling heeft;
2° niet langer is dan 5 m en waarvan het buigzame deel bestaat uit één stuk;
3° een barstdruk heeft van minimaal 800 bar;
4° indien noodzakelijk voorzien is van een corrosiebestendige bewapening;
5° uitgerust is met een vulpistool dat :
a) pas na het aankoppelen aan de vulaansluiting van het motorvoertuig geopend kan worden;
b) bij het loskoppelen onmiddellijk en automatisch sluit;
c) alleen ontkoppeld kan worden als de overdruk in de koppeling volledig gereduceerd is. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het gas daarvoor automatisch afgelaten naar een aflaatreservoir om het bij een volgende tankbeurt te recupereren. Het aflaatreservoir wordt op onderdruk gebracht voor het tanken start. Als de elektrische voeding uitvalt, wordt het gas automatisch afgelaten naar het aflaatreservoir, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-18c96ad3ed01c7a7c7d2d13e (cited by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART. 5.16.8.7. (vanaf 2019-10-01)
Exploitatie van de aardgasafleverinstallatie
Uitsluitend recipiënten die conform de vigerende wetgeving dienstig zijn als brandstoftank voor de aandrijfmotor van motorvoertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, mogen worden gevuld in de aardgasafleverinstallatie.
In de aardgasafleverinstallatie worden duidelijke instructies met pictogrammen, inbegrepen de aanduiding dat de tankzuil alleen bestemd is voor de bevoorrading van geschikte motorvoertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, goed zichtbaar opgehangen voor de verbruiker.
Een motorvoertuig wordt pas bevoorraad als zijn motor stilgelegd is. De bepalingen van deze paragraaf worden duidelijk zichtbaar opgehangen.
De exploitant voorziet in een noodplan dat wordt afgestemd met de gemeentelijke veiligheidscel. Op de aardgasafleverinstallatie worden duidelijk de instructies van het noodplan voor de gebruiker opgehangen.
```

### flemish-vlarem-ii-1995 p-5288fc32d6655ed378e24459 (context by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
ART 5.16.9.1 (vanaf 2019-10-01)
Deze afdeling is van toepassing op inrichtingen, ingedeeld in rubriek 16.4, 1° van de indelingslijst voor de bevoorrading van motorvoertuigen met waterstof.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt deze afdeling ook voor de waterstofafleverinstallaties die niet voor publiek toegankelijk zijn.
```

### flemish-environment-technical-update-decree-2011-12-23 p-ea00d10e1f6f7f95f96c6c64 (context by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
§ 10. Met behoud van de toepassing van artikelen 4.1.3.2 en 5.16.1.2 wordt in overleg met de plaatselijke brandweer voorzien in brandblusmiddelen die aangepast zijn aan de lokale risico's.
```

### flemish-environment-technical-update-decree-2011-12-23 p-6261f2b6f584ed8ce5cd8e75 (cited by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
Art. 5.16.8.7. Exploitatie van het aardgastankstation
Uitsluitend recipiënten die conform de vigerende wetgeving dienstig zijn als brandstoftank voor de aandrijfmotor van motorvoertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, mogen worden gevuld in het aardgastankstation.
In het aardgastankstation worden duidelijke instructies met pictogrammen, inbegrepen de aanduiding dat de tankzuil alleen bestemd is voor de bevoorrading van geschikte voertuigen op aardgas of tot aardgaskwaliteit opgewaardeerd biogas, goed zichtbaar opgehangen voor de verbruiker.
Een voertuig wordt pas bevoorraad als zijn motor stilgelegd is. De bepalingen van deze paragraaf worden duidelijk zichtbaar opgehangen.
De exploitant voorziet in een noodplan dat wordt afgestemd met de gemeentelijke veiligheidscel. Op het aardgasstation worden duidelijk de instructies van het noodplan voor de gebruiker opgehangen.
```

### flemish-environment-technical-update-decree-2011-12-23 p-f65e82f0cc0e4c28dd9d3c44 (context by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
Art. 5.16.8.8. Controles
Het aardgastankstation mag niet in dienst genomen worden voor de exploitant in het bezit is van een attest dat afgeleverd is door een erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a), van het VLAREL, waaruit op ondubbelzinnige wijze blijkt dat het aardgastankstation voldoet aan de voorschriften van dit hoofdstuk. De erkende milieudeskundige stelt het attest op aan de hand van onderzoeken die hij zelf uitvoert, of op basis van attesten die door andere erkende milieudeskundigen opgesteld zijn en die de exploitant kan voorleggen.
Het aardgastankstation wordt overeenkomstig artikel 5.16.1.8, § 2, periodiek onderzocht door een erkende milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 6, 1°, a), van het VLAREL.
In geval van een onbemand station wordt minstens wekelijks een visuele inspectie uitgevoerd door de exploitant of zijn aangestelde.
Om de twaalf maanden worden de verdeelslangen onderworpen aan een druktest bij een druk van minimaal 375 bar door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen. De verdeelslangen worden daarvoor van de verdeelzuil verwijderd en mogen alleen opnieuw in dienst genomen worden als bij die beproeving geen gebreken optreden.
Onverminderd de overige bepalingen aangaande de periodieke onderzoeken opgenomen in hoofdstuk 5.16, wordt het aardgastankstation onderworpen aan het keuringsschema zoals opgenomen in bijlage 5.16.7. De drooginstallaties worden jaarlijks aan een controle onderworpen door de exploitant of zijn aangestelde.
Van de controles en keuringen, vermeld in het eerste tot en met zesde lid, wordt door de vermelde uitvoerder van de keuring een attest opgesteld. De exploitant houdt die attesten ter beschikking van de toezichthoudende overheid.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-be86b96be5a736023d8948ce (cited by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
Art. 132. In artikel 5.16.8.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen";
2° in het derde lid wordt het woord "voertuig" vervangen door het woord "motorvoertuig".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-67b3379cc3d50bfa225ba894 (context by lk-d9771650-5028-4dd8-804a-0a331b88259b)

```text
Art. 133. Aan hoofdstuk 5.16 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering 10 februari 2017, wordt een afdeling 5.16.9, die bestaat uit artikel 5.16.9.1 en artikel 5.16.9.2, toegevoegd, die luidt als volgt:
"Afdeling 5.16.9. Inrichtingen voor de bevoorrading van motorvoertuigen met waterstof
```

### flemish-vlarem-ii-1995 p-d6eb4f121fc17f4de327100e (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.2.4. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-49485fc9ef475d381f7fc595 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-db3c3675f6f960b55a3167a5 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.2.5. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-11da2751c659d1575dd4e89d (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8687630e38d85738c443e568 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§2. Alle houders worden uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individuele waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-4574510b363dd9071d29964f (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-vlarem-ii-1995 p-04422146e65b6097f298c58c (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-6dcc8da2eb557b61ef05032b (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f8b411ef5992fafcf2d2afc2 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
ART. 5.6.1.2.12. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f246dbecdaaa85efcb04bbb9 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f9634dd5049db60a734833dd (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. De houders, vermeld in paragraaf 1, zijn uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan de bepalingen, vermeld in bijlage 5.17.3;
3° de kathodische bescherming die voldoet aan subafdeling 5.6.1.2.
```

### flemish-vlarem-ii-1995 p-21b3ce47e643b0f82c0add35 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectiesysteem.
Het lekdetectiesysteem is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-vlarem-ii-1995 p-42198dc15b86f54f16453870 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343, lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343, lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-f6349bf9bb4aa7fb25ab0519 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343, lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
| 3° | | meer dan 5.000.000 l | | | | | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
6.5. | 1° | | inrichtingen met maximaal 2 verdeelslangen | | | | | 3
6.5. | 2° | | overige inrichtingen | | | | | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
7.1. | 1° | tot en met 1000 ton | | | | | | 3 | | | | B
7.1. | 2° | van meer dan 1000 ton tot en met 10.000 ton | | | | | | 2 | G | | | B
7.1. | 3° | van meer dan 10.000 ton | | | | | | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
7.11. | 1° | organisch-chemische producten, zoals:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6e4c1f719cad6ac34098fec2 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
ART. 157. (vanaf )
In artikel 5.5.1.7 van hetzelfde besluit worden vanaf 1 juni 2015 de woorden “ontvlambare stoffen of producten” vervangen door de woorden “producten gekenmerkt door het gevarenpictogram GHS02 volgens de CLP-verordening”. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-090402b9f017dd6a114719f9 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
ART. 158. (vanaf )
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 januari 2014, wordt een hoofdstuk 5.6, dat bestaat uit artikel 5.6.1.1.1 tot en met 5.6.2.3.8, ingevoegd, vanaf 1 juni 2015, dat luidt als volgt:
“Hoofdstuk 5.6. Brandstoffen en brandbare vloeistoffen
Afdeling 5.6.1. Brandbare vloeistoffen
Subafdeling 5.6.1.1. Algemene bepalingen
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-bc6b5010c6c7ee9f0b1fbd9f (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
Art. 5.6.1.1.1. §1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-65be8da58539d925c087afa5 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-2cd168a9ad67dfcab2a86e66 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-050a842087e43cbb06d6452f (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
Art. 5.6.1.2.5. §1. De opslag in houders geplaatst in een groeve is alleen toegelaten in:
1° enkel- of dubbelwandige metalen houders die vervaardigd zijn volgens de bepalingen, vermeld in bijlage 5.17.2;
2° houders uit gewapende thermohardende kunststoffen die vervaardigd zijn volgens de bepalingen, vermeld in bijlage 5.17.2;
3° houders uit roestvrij staal die vervaardigd zijn overeenkomstig een code van goede praktijk die aanvaard is door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige;
4° een opslagsysteem dat naar voorkoming van bodem- of grondwaterverontreiniging toe dezelfde waarborgen biedt als voormelde houders; dit opslagsysteem wordt aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder; een kopie van het attest wordt door de exploitant bezorgd aan de afdeling ,bevoegd voor milieuvergunningen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-55384e9302af0fade33f4296 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§6. Als de houder een inhoud heeft die groter is dan 2000 l is er rondom de houder een vrije ruimte van ten minste 50 cm breed om het onderzoek van de houder mogelijk te maken.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-94685b02084e8f0c26e0d414 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§7. Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de groeve te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9605224d7d94ec365bbf7bcb (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§8. Een prefabconstructie, bestaande uit een betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, is alleen toegelaten voor de opslag van brandbare vloeistoffen bestemd voor de verwarming van gebouwen met een waterinhoudsvermogen van maximaal 5300 l en mits de metalen houder en de prefab betonnen cilindrische houder worden gebouwd volgens een prototype, aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige.
```

### flemish-vlarem-ii-1995 p-201430e6108c892b7088d560 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
§2. Nabij de vulopening en nabij het mangat worden de volgende aanduidingen duidelijk en leesbaar aangebracht:
1° het nummer van de houder;
2° de naam of de codenummers of -letters van de opgeslagen brandbare vloeistof;
3° het waterinhoudsvermogen van de houder.
Deze paragraaf is niet van toepassing op opslagplaatsen voor brandbare vloeistoffen die uitsluitend bestemd zijn voor de verwarming van gebouwen.
```

### flemish-permit-government-decree-2015 p-a5848d25454a6dd101e7b01e (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
In artikel 5.6.1.1.4, § 5 en § 6, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-e36e1bf75c307948286d4b35 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
In artikel 5.6.1.2.4, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-13ee831b7c3c1f7be6d6eae1 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
In artikel 5.6.1.2.5, § 1, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning".
```

### flemish-permit-government-decree-2015 p-d5e53c10bf925c93667cc61f (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
In artikel 5.6.1.2.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht :
1° in paragraaf 2, 5°, wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning";
2° in paragraaf 3 wordt de zinsnede "afdeling, bevoegd voor milieuvergunningen" vervangen door de zinsnede "afdeling Milieu, bevoegd voor de omgevingsvergunning,".
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-2e584c8f6807a73fc5e47f1c (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
ART 7. (vanaf 2025-01-01)
In artikel 5.6.1.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt paragraaf 1 vervangen door wat volgt:
“§1. Op de vaste houder wordt naast het mangat of ter hoogte van de vulleiding een duidelijk zichtbare kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-031d37c4d7eed075efe82da0 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
ART 8. (vanaf 2025-01-01)
In artikel 5.6.1.2.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die rechtstreeks in de grond worden ingegraven, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2, tweede lid, wordt het woord “nieuwe” opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-b0062133dd32db440003ca3b (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
ART 9. (vanaf 2025-01-01)
In artikel 5.6.1.2.5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Houders die in een groeve worden geplaatst, worden vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Op elke houder wordt een kenplaat aangebracht conform bijlage 5.17.2, die bij dit besluit is gevoegd.”;
2° in paragraaf 2, eerste lid, wordt tussen de woorden “roestvrij staal” en de woorden “die gelegen zijn” de zinsnede “, die gebouwd zijn voor 1 januari 2025,” ingevoegd;
3° in paragraaf 2 wordt het tweede lid opgeheven.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-2b4b3c12820702c9add7a35b (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
ART 10. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-f5edbf4cf09c958bc445c900 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
| 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
| 2. | […]
| 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 bij dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent. Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
| | 1° | tot en met 5 m3/h:
| | a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| | b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
| | 2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
| | 3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
| 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
| | 1° | […]
| | 2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
| | 3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
| | 4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
| 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
| 6. 7. | […] een zelfstandige, geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer van de activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
”;
44° in rubriek 4.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
45° in rubriek 4.3, a), 3°, b), 3°, en c), 3°, wordt in kolom 6 de letter “P” opgeheven;
46° in rubriek 4.6, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M1”;
47° rubriek 5.1 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-77f544353ce16e665b9a8413 (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
“
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
”;
48° rubriek 5.4 wordt opgeheven;
49° in rubriek 5.5 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
50° in rubriek 6.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
51° in rubriek 6.2, 1°, b) en 2°, b), wordt aan kolom 6 de code “M2” toegevoegd;
52° rubriek 6.3 wordt opgeheven;
53° in rubriek 6.4, 3°, wordt aan kolom 6 de code “M2” toegevoegd;
54° in de titel van rubriek 7 wordt de zinsnede “en 20.4” opgeheven;
55° rubriek 7.1 wordt vervangen door wat volgt:
“
7.1. | inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van: distillatie extractie solvatie menging met een jaarcapaciteit:
| 1° | tot en met 1000 ton | 3 | | | | B
| 2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
| 3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
”;
56° rubriek 7.2 tot en met 7.10 worden opgeheven;
57° in rubriek 7.11 wordt in kolom 6 de letter “P” telkens vervangen door de code “M1”;
58° rubriek 7.12 wordt opgeheven;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-808ae771f55caffc4c0af464 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7, lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
59° in rubriek 7.13, 1° tot en met 4°, wordt aan kolom 6 de code “M1” toegevoegd;
60° in rubriek 7.14 wordt aan kolom 6 de code “M1” toegevoegd;
61° in rubriek 9.1, 1. wordt aan kolom 6 de code “M2” toegevoegd;
62° in rubriek 9.3, 1, d), wordt in kolom 5 de letter “N” opgeheven;
63° in rubriek 9.4, 1, d), 1° en 2°, wordt in kolom 5 de letter “N” opgeheven;
64° in rubriek 9.5, d) 1° tot en met 3°, wordt in kolom 5 de letter “N” opgeheven;
65° in rubriek 10.1, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
66° in rubriek 10.2, 3°, a) en b), wordt in kolom 6 de letter “E” opgeheven;
67° rubriek 10.3 wordt opgeheven;
68° in rubriek 11.1, 3°, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
69° in rubriek 12.1.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
70° in rubriek 12.1.2, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
71° in rubriek 12.4, 3°, a) en b), wordt in kolom 6 de letter “E” vervangen door de code “M2”;
72° er wordt een rubriek 12.6 toegevoegd, die luidt als volgt:
“
12.6. | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
| 1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
| 2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
| 3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
”;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-49efa7a1972290509f95e658 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§5. Voor bestaande houders voor opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 liter bedraagt, is het niet verplicht om de houder uit te rusten met een lekdetectie.
De lekdetectie is evenmin verplicht voor houders die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 liter bedraagt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-563800b3cfc8e5b3ae735a3b (cited by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
§6. Bij vervanging van houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit besluit, behalve voor wat betreft de afstandsregels.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-15ac012f63c456d14e5b6fa9 (context by lk-dcb5f8c8-1716-418f-b6a8-b853e2b5feb7)

```text
Art. 5.6.1.2.12. §1. Voor ondergrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, het vulpunt en de vulplaats niet van toepassing.
Het algemeen onderzoek als vermeld in artikel 5.6.1.2.8, §2 wordt een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.2.8. en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-f917756f147a7a12c03d2d71 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0, lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.4.1.19. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-fee2f6996f72f27854259829 (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
ART. 5.17.4.1.20. (vanaf 2015-06-01)
Met behoud van de toepassing van deze afdeling gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f16ca438af7bda20adcfe51a (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
ART. 5.17.4.2.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-c9a210e837452422877c7c3c (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7e83b987aeafc0ebd7c0dbaf (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-86f57fe74be19f2c7f4a4ee3 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-789c88ce279f20c1e9b263e9 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§ 6. De kwantitatieve toestand van een grondwaterlichaam wordt bepaald door de criteria, vermeld in artikel 4 van bijlage 2.4.1.
De Vlaamse minister bevoegd voor leefmilieu stelt nadere regels vast voor de beoordeling van die criteria, zodat bepaald kan worden wanneer een grondwaterlichaam zich in een goede kwantitatieve toestand bevindt.
```

### flemish-vlarem-ii-1995 p-dc4532a46ae34281904ad981 (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
ART. 5.17.4.3.19. (vanaf 2026-12-06)
```

### flemish-vlarem-ii-1995 p-baad0e64b29a1faf9b81c653 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Die houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8fe0ab0c35b436d8d0196d59 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
Art. 5.17.4.1.19. De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ddfd5c27da9ff6e09091f934 (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
Art. 5.17.4.1.20. Met behoud van de toepassing van deze afdeling gebeurt het transport, de plaatsing en de aansluiting van houders volgens de geldende Belgische of Europese normen.
Subafdeling 5.17.4.2. Opslag van gevaarlijke vloeistoffen in ondergrondse houders
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-6197df467fada905e7854012 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
Art. 5.17.4.2.1. §1. De vereiste maatregelen worden getroffen om de houders maximaal tegen mechanische beschadiging en corrosie te beschermen.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cc8148d916971cfc60529811 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8d5d1061bdadd98e14f507e6 (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-b7557745e2def74b9f41f2cf (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§2bis, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-52813df46a95f22538307606 (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op datum van inwerkingtreding van dit besluit of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid. Die houders blijven bestaande houders, ook bij hernieuwing van de milieuvergunning.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-af163b94fc50ba387ec7901b (cited by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt, gelden niet voor bestaande houders.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-beec422cc8c8786bdc58e25e (context by lk-dd4b3da4-a3ce-4b28-bb11-5de193c44ae0)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.3.16, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging, de aard, de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 en 2 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.3.16 en 5.17.4.3.17.
In afwijking van het eerste lid, wordt voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a), van de indelingslijst, het algemeen onderzoek een eerste maal uitgevoerd vóór 1 augustus 2003.
```

### flemish-vlarem-ii-1995 p-655f9e4187b12cf00e90ed9d (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
§ 2. De verwarming van de lokalen of van de plaatsen bedoeld in § 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-1bb327aec715441cf601a052 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
§ 3. In de lokalen of de op de plaatsen vermeld in § 1 :
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Als ontvlambare gassen volgens de CLP-verordening effectief aanwezig zijn, wordt het gehalte aan ontvlambaar gas in de werkzone onder de grens van een vijfde van de laagste ontvlambaarheidsgrens gehouden. Dat gehalte wordt tijdens de uitvoering van de werken voortdurend gecontroleerd;
2° is het verboden te roken; dit rookverbod dient op de buitenwand van de toegangsdeuren en binnen de lokalen aangegeven; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° dienen de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen te zijn;
4° is het verboden met motorvoertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud en/of constructie én op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening;
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van ontvlambare stoffen, het verbod tot roken en het verbod vuur te maken dienen aangegeven via duidelijk zichtbare, door de bij koninklijk besluit van 17 juni 1997 vastgestelde pictogrammen.
```

### flemish-vlarem-ii-1995 p-a5a5b5dbfdcc3a8ba1672779 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
§ 4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-8ef096daac5f15fe046efd78 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 5.16.4.3.5. (vanaf 2019-10-01)
Installaties
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-70eaa2407e47feb032302ce0 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 5.15.0.10. (vanaf 2019-10-01)
Afvalwater van inrichtingen, vermeld in rubriek 15.4 van de indelingslijst.
Alle verontreinigde afvalwaters worden, voor ze geloosd worden, verzameld en afgevoerd naar een bezink- en koolwaterstofverwijderingsinstallatie. Wanneer wordt geloosd in oppervlaktewater wordt deze bijkomend uitgerust met een coalescentiefilter. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
```

### flemish-vlarem-ii-1995 p-182a5fd6c5e42c4f3084c097 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 5.16.1.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-f52c88b09aee988bdd03b33b (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
§ 1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening geproduceerd, opgeslagen of behandeld worden, moeten de nodige maatregelen worden getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen
```

### flemish-vlarem-ii-1995 p-03cd36195be82a15be08adba (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 5.15.0.11. (vanaf 2014-10-04)
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in artikel 5.15.0.9 en 5.15.0.10, vanaf 1 januari 2017.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-ad86f9cb26a10fc5f6448ba5 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 198. (vanaf )
In artikel 5.16.1.1 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 24 april 2009 en 23 december 2011, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 2 wordt de inleidende zin vervangen door wat volgt:
“Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:”;
2° in paragraaf 3 wordt punt 2° vervangen door wat volgt:
“2° de nodige voorzorgsmaatregelen worden getroffen om te vermijden dat gassen met elkaar of met andere stoffen in contact komen waarbij ofwel:
a) gevaarlijke chemische reacties kunnen plaatsvinden;
b) gassen met elkaar kunnen reageren onder vorming van schadelijke of gevaarlijke gassen en dampen;
c) gassen samen ontploffingen of branden kunnen veroorzaken.”;
3° paragraaf 4 wordt vanaf 1 juni 2015 vervangen door wat volgt:
“§4. Voor de toepassing van dit hoofdstuk worden de gevaarlijke gassen in een van de volgende vier groepen gerangschikt waarbij gevarenpictogram GHS02 voorrang heeft op gevarenpictogram GHS06, gevarenpictogrammen GHS02 en GHS06 voorrang hebben op gevarenpictogram GHS03 en gevarenpictogrammen GHS02, GHS06 en GHS03 voorrang hebben op alle andere gevarenpictogrammen:
1° Groep 1: gassen gekenmerkt door gevarenpictogram GHS02;
2° Groep 2: gassen gekenmerkt door gevarenpictogram GHS06;
3° Groep 3: gassen gekenmerkt door gevarenpictogram GHS03;
4° Groep 4: de andere niet in groep 1 tot en met groep 3 bedoelde gassen.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-31e947578cefe629fa0c8178 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 199. (vanaf )
In artikel 5.16.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° in paragraaf 1 worden de woorden “ontvlambare gassen” vervangen door de woorden “gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” en wordt de bepaling “en/” opgeheven;
2° in paragraaf 3, 1°, wordt het woord “ontvlambare” opgeheven en worden tussen het woord “gassen” en het woord “geproduceerd” de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” ingevoegd en worden de woorden “dient” en “te blijven” respectievelijk vervangen door het woord “wordt” en het woord “gehouden”;
3° in paragraaf 3, 5°, wordt het woord “ontvlambare” opgeheven en worden de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” toegevoegd;
4° in paragraaf 3, 6°, wordt het woord “ontvlambare” opgeheven en worden tussen het woord “gassen” en het woord “licht” de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening” ingevoegd;
5° in paragraaf 4 worden de woorden “ontvlambare stoffen” vervangen door de woorden “gassen gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8b3b83f33bb7ade4862129ec (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART. 200. (vanaf )
In artikel 5.16.1.4, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de woorden “milieudeskundige erkend in de discipline « houders voor gassen of gevaarlijke stoffen »” worden vervangen door de woorden “milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen”;
2° vanaf 1 juni 2015 worden de woorden “van groep 1a), 1b) en/of 1c)” vervangen door de woorden “gekenmerkt door gevarenpictogram GHS02 volgens de CLP-verordening”.
```

### flemish-environment-amendment-decree-2016-03-18 p-7d553746502c03cc37c6dbd6 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
Artikel 5.15.0.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 september 2009, wordt vervangen door wat volgt :
"Art. 5.15.0.8. De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat hij de terugwinning uitvoert onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.".
```

### flemish-environment-amendment-decree-2016-03-18 p-ab85645976d61ba00ccbab94 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART 64. (vanaf 2016-09-05)
In artikel 5.16.1.2, § 3, 1°, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008, worden de zinnen "Wanneer gassen effectief aanwezig zijn, wordt het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens gehouden. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;;" vervangen door de zinnen "Als ontvlambare gassen volgens de CLP-verordening effectief aanwezig zijn, wordt het gehalte aan ontvlambaar gas in de werkzone onder de grens van een vijfde van de laagste ontvlambaarheidsgrens gehouden. Dat gehalte wordt tijdens de uitvoering van de werken voortdurend gecontroleerd;".
```

### flemish-environment-amendment-decree-2016-03-18 p-50c00456b7ce13bc83586544 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
ART 65. (vanaf 2016-09-05)
In artikel 5.16.1.8, § 1, 4°, b), van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt punt 4) vervangen door wat volgt :
"4) Voor houders met samengeperste lucht waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3000 bar.liter, als de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar, is altijd een inwendig onderzoek vereist.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-973689cfeafcb2b9549d8643 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
Art. 112. In artikel 5.15.0.10 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 december 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de zinnen "De koolwaterstofafscheiders worden zo dikwijls geledigd en gereinigd als nodig is om de goede werking ervan te waarborgen. De afvalstoffen die daarbij vrijkomen, worden opgehaald door een daartoe geregistreerde inzamelaar, afvalstoffenhandelaar of - makelaar. De exploitant inspecteert daarvoor om de drie maanden de afscheider en houdt van die inspecties een logboek bij." vervangen door de zin "De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-6ab201b869a94bc86f6164a2 (cited by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
Art. 113. In artikel 5.16.1.2, § 3, eerste lid, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van19 september 2008, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-8ab2cee64c2afb004619eaf6 (context by lk-e0c1cb6c-38c6-49f7-a7e4-17c634d7bfe9)

```text
Art. 114. In artikel 5.16.3.3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 14 maart 2003 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 wordt punt 3° vervangen door wat volgt:
"3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;";
2° in paragraaf 8, 2°, i), wordt het woord "certificaatnummer" telkens vervangen door het woord "erkenningsnummer".
```

### flemish-vlarem-ii-1995 p-7bcf00857e9a1063bbcad063 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§2. De verwarmingstoestellen zijn zodanig geplaatst dat zij de wand van de gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-072c896c429f8d036a3ac8fb (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.3.2.9. (vanaf 2015-06-01)
Elektriciteit - Rook- en vuurverbod<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-498a0d45f8cdc2a79495e7a4 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2.
```

### flemish-vlarem-ii-1995 p-7c8a1330510a2c9e0910027b (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden.
```

### flemish-vlarem-ii-1995 p-3ba247681fefea1e3131dfc6 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid.
```

### flemish-vlarem-ii-1995 p-45e2fe72ece4511d2dad4896 (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.3.1.1 (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-b460ef8515fb95841eac9c23 (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§1. Deze afdeling is van toepassing op de inrichtingen vermeld in rubriek 17.1.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-24498dd82d79576fcd226467 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen, gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3, vermeld in paragraaf 4:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de vaste reservoirs op de plaats, aangeduid in de melding of vergunningsaanvraag;
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-9c53f5c95fcfaf584dbafa82 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 3.2.3.1. (vanaf 2014-10-04)
Voor de toepassing van deze afdeling wordt onder bestaande opslag van gevaarlijke producten en brandbare vloeistoffen verstaan deze:
1° die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen was vergund, of waarvoor voor 1 juni 2015 een milieuvergunningsaanvraag of mededeling kleine verandering voor de betrokken gevaarlijke producten of brandbare vloeistoffen is ingediend; of
2° opslag die op 1 juni 2015 voor de betrokken gevaarlijke producten of brandbare vloeistoffen in bedrijf is gesteld en waarvoor de melding is gebeurd voor 1 juni 2015, wanneer het in de derde klasse ingedeelde inrichtingen voor de betrokken opslag gevaarlijke producten of brandbare vloeistoffen betreft; of
3° opslag van gevaarlijke producten of brandbare vloeistoffen die op 1 juni 2015 aanwezig was en die vergunnings- of meldingsplichtig wordt overeenkomstig rubriek 6.4 of rubriek 17 zoals van toepassing vanaf 1 juni 2015.
```

### flemish-vlarem-ii-1995 p-f306875d92221782b826f12f (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 3.2.3.2. (vanaf 2014-10-04)
De lopende voorwaarden met toepassing van hoofdstuk 3.3 opgelegd aan de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen die strenger zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, blijven onverminderd van kracht voor de duur waarvoor ze gelden.
```

### flemish-vlarem-ii-1995 p-161658459248d49218d28d1e (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 3.2.3.4. (vanaf 2014-10-04)
De afwijkingen die voor 1 juni 2015 zijn toegestaan en die betrekking hebben op de bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, blijven tot het einde van de vergunningstermijn van toepassing overeenkomstig de voorwaarden in de afwijkingsbesluiten.
Deze besluiten worden door de exploitant ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-ff407198d1e846efc2de940c (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§2. De verwarming van de lokalen of van de plaatsen, vermeld in paragraaf 1, mag enkel geschieden door middel van toestellen waarvan de plaatsing en de werking voldoende waarborgen bieden om brand- en ontploffingsgevaar te voorkomen. Verwarmingstoestellen zijn zo geplaatst dat zij de wand van opgeslagen gasrecipiënten niet overmatig kunnen opwarmen.
```

### flemish-vlarem-ii-1995 p-be47f80269f773bfc4a1e855 (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§3. In de lokalen of de op de plaatsen, vermeld in paragraaf 1:
1° is het verboden vuur te maken en gebruik te maken van een toestel met open vuur of dat vonken kan verwekken, tenzij voor onderhouds- en constructiedoeleinden op voorwaarde dat de door de exploitant of zijn aangestelde vastgestelde voorzorgsmaatregelen zijn genomen. Wanneer gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) effectief aanwezig zijn, dient het gehalte aan brandbaar gas in de werkzone onder de grens van één vijfde van de laagste ontvlambaarheidsgrens te blijven. Dit gehalte moet tijdens de uitvoering van de werken voortdurend gecontroleerd worden;
2° is het verboden te roken; dit rookverbod is aangegeven op de buitenwand van de toegangsdeuren en binnen de lokalen; dit rookverbod dient niet aangegeven als het lokaal of de plaats gelegen is binnen een grotere rookvrije zone; het rookverbod is dan aangegeven bij alle toegangen tot de rookvrije zone;
3° zijn de schoorstenen en lozingskanalen van de opgezogen dampen en uitwasemingen van niet-brandbare materialen;
4° is het verboden met motorvoertuigen binnen te rijden, tenzij noodzakelijk voorladen en lossen, onderhoud of constructie en op voorwaarde dat de voorzorgsmaatregelen, die zijn vastgesteld door de exploitant of zijn aangestelde, zijn genomen;
5° is de opslag van brandbare stoffen verboden binnen de 5 m van de productie/opslag/behandeling van de gassen gekenmerkt door gevarenpictogram GHS02 (groep 1);
6° zijn, behalve wanneer het gaat om samengeperste gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) lichter dan lucht, rioleringsputten of aansluitingen met de rioleringen verboden, tenzij ze uitgerust zijn met een luchtafsnijder waarvan de werking verzekerd is.
De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), het verbod tot roken en het verbod vuur te maken worden aangegeven via duidelijk zichtbare pictogrammen, die zijn vastgesteld bij het koninklijk besluit van 17 juni 1997.
```

### flemish-vlarem-ii-1995 p-de5480707bfc272bbee08610 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§4. Het is verboden gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) op te slaan op iedere plaats binnen de inrichting waar de temperatuur de 40 °C kan overschrijden ten gevolge van warmte van technologische oorsprong.
```

### flemish-vlarem-ii-1995 p-0ecb781c19230a199877200b (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.1.4. (vanaf 2019-10-01)
De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikelen die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.
```

### flemish-vlarem-ii-1995 p-a9a175ff1f42b562d0801121 (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.3.1.2. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-54ab530d62c66670cbc78c31 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§1. In de lokalen of op de plaatsen waar gassen gekenmerkt door gevarenpictogram GHS02 (groep 1) geproduceerd, opgeslagen of behandeld worden, worden de nodige maatregelen getroffen om de vorming van gevaarlijke elektrostatische ladingen te voorkomen.
```

### flemish-vlarem-ii-1995 p-7c3bfd28b6e85501752bd4d3 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART. 5.17.2.12. (vanaf 2015-06-01)
...
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a70bf7bb295783b070beed5c (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§1. In geval van stockering van gassen gerangschikt in groep 1, worden, met behoud van de toepassing van artikel 5.17.3.1.2, de elektrische apparaten, vermeld in paragraaf 1 en 2 van artikel 5.17.3.2.8, tot een minimum beperkt. Zij beantwoorden aan de voorschriften van het Algemeen Reglement op de Elektrische Installatie voor een zone 2.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0430c42e25bbbc970674961f (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§2. In open en gesloten opslagplaatsen alsmede in de zones die begrensd zijn door de scheidingsafstanden of de schermen, vermeld in artikel 5.17.3.2.4, is het verboden te roken, vuur te maken of gebruik te maken van toestellen met onbeschermd vuur of onbeschermde vlam, andere ontvlambare vaste stoffen van gevarencategorie 1 of 2, ontvlambare vloeistoffen van gevarencategorie 1, 2 of 3, of brandbare stoffen op te stapelen, voor zover er zich recipiënten in deze opslagplaats bevinden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-d9dbc9608740057477985f80 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
§3. De aanwezigheid van gassen gekenmerkt door gevarenpictogram GHS02 (groep 1), en het verbod tot roken en vuur te maken wordt door reglementaire pictogrammen aangeduid.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-451108f9d815184b196ddd2c (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
Art. 134. Artikel 5.17.1.4 van hetzelfde besluit, opgeheven door het besluit van de Vlaamse Regering van 16 mei 2014, wordt opnieuw opgenomen in de volgende lezing:
"Art. 5.17.1.4. De elektrische installaties, toestellen en verlichtingstoestellen beantwoorden aan de voorschriften van de Codex voor het Welzijn op het Werk en van het Algemeen Reglement op de Elektrische Installaties (AREI), in het bijzonder de artikel en die handelen over ruimten waarin een ontplofbare atmosfeer kan ontstaan.
Met behoud van de toepassing van de reglementaire bepalingen worden de elektrische installaties in zones waar gevaar voor brand en ontploffing door de toevallige aanwezigheid van een ontplofbaar mengsel bestaat, ontworpen en uitgevoerd volgens de vereisten van een zoneringsplan.
Voor installaties waarop het AREI nog niet van toepassing is, worden de zones ingedeeld overeenkomstig artikel 105 van het AREI.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-19cbd197da6c0bf9f6e54565 (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
Art. 135. In artikel 5.17.3.1.2, § 3, 4°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "voertuigen" vervangen door het woord "motorvoertuigen".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-623f6f25ccaa102a3c81c374 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
Art. 136. In artikel 5.17.4.1.3, § 1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt de zinsnede "gevaarlijke vloeistoffen van groep 3" vervangen door de zinsnede "andere dan gevaarlijke vloeistoffen van groep 1 en 2".
```

### flemish-environment-amendment-decree-2016-03-18 p-1b810d86f53e69ecf72c6e68 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
Art. 2.8.2.4. Na iedere Vlaamse BBT-studie evalueert de afdeling, bevoegd voor milieuvergunningen, in overleg met de betrokken adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie, de noodzaak om aan de Vlaamse minister een ontwerp van besluit van de Vlaamse Regering tot het bepalen van de algemene of sectorale milieuvoorwaarden te bezorgen. In voorkomend geval, legt de Vlaamse minister het ontwerp van besluit tot het bepalen van de algemene of sectorale milieuvoorwaarden voor aan de Vlaamse Regering.
Na iedere Vlaamse BBT-studie stelt de Vlaamse minister richtlijnen op voor de betrokken overheden voor de aanbevelingen die via bijzondere milieuvoorwaarden kunnen worden opgelegd.".
```

### flemish-environment-amendment-decree-2016-03-18 p-e8b10f70df0296d769602bb3 (cited by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART 8. (vanaf 2016-09-05)
In artikel 3.2.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het artikelnummer "5.6.2.3.6" vervangen door het artikelnummer "5.6.1.3.6", de zinsnede "5.7.1.4, § 2" vervangen door de zinsnede "5.7.1.4, § 1" en wordt de zinsnede "5.17.4.1.16, §§ §§ 3, 4, 5, 6" vervangen door de zinsnede "5.17.4.1.16".
```

### flemish-environment-amendment-decree-2016-03-18 p-f4d872eaa6d532a0dfec9302 (context by lk-e56f2fad-5320-4d93-9779-50c6525224d1)

```text
ART 9. (vanaf 2016-09-05)
In artikel 4.1.7.1 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de woorden "gevaarlijke stoffen" vervangen door de woorden "gevaarlijke producten".
```

### flemish-vlarem-ii-1995 p-1c05e27222905a508a4cacee (context by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.4.1.11. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen gevaarlijke producten en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste eenmaal per jaar worden deze instructies door de exploitant geëvalueerd.
```

### flemish-vlarem-ii-1995 p-5ffa5b5d16b5b38545c5541f (cited by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
ART. 5.17.4.1.14. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-377c0826076a7dc89276e34f (context by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
§1. Vooraleer aan een houder die gevaarlijke vloeistoffen van groep 1 heeft bevat herstellingen of inwendige onderzoeken uit te voeren, beschikt de inrichting over een procedure die door de exploitant of zijn aangestelde werd geviseerd om dergelijke werkzaamheden uit te voeren. De procedure houdt in dat de houder moet worden gereinigd volgens een reinigingsmethode die zowel op gebied van brand- en explosiebeveiliging, als op gebied van milieubescherming voldoende waarborgen biedt.
```

### flemish-vlarem-ii-1995 p-ff2e23733695354c79573c96 (cited by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
§2. In de werkplaats voor herstelling van houders voor gevaarlijke vloeistoffen van groep 1 mogen geen gevaarlijke vloeistoffen van groep 1 opgeslagen worden.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-de370cb82c6832979c267d4a (context by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
Art. 5.17.4.1.14. §1. Vooraleer aan een houder die gevaarlijke vloeistoffen van groep 1 heeft bevat herstellingen of inwendige onderzoeken uit te voeren, beschikt de inrichting over een procedure die door de exploitant of zijn aangestelde werd geviseerd om dergelijke werkzaamheden uit te voeren. De procedure houdt in dat de houder moet worden gereinigd volgens een reinigingsmethode die zowel op gebied van brand- en explosiebeveiliging, als op gebied van milieubescherming voldoende waarborgen biedt.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-8071488e22c8a9d68a4842eb (cited by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
§2. In de werkplaats voor herstelling van houders voor gevaarlijke vloeistoffen van groep 1 mogen geen gevaarlijke vloeistoffen van groep 1 opgeslagen worden.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-0190f4341200ccdd57e09300 (context by lk-ee5cb6f5-5550-4f6a-9290-bb89260eada3)

```text
Art. 5.17.4.1.15. §1. Het aftappen van gevaarlijke vloeistoffen van groep 1 in verplaatsbare recipiënten gebeurt hetzij in open lucht, hetzij in een goed geventileerd lokaal opgetrokken uit niet-brandbare materialen. De nodige maatregelen moeten worden getroffen om gevaarlijke elektrostatische ladingen bij het aftappen te voorkomen. Deze plaats of dit lokaal zijn voorzien van reglementaire pictogrammen die wijzen op het brandgevaar.
```

### flemish-vlarem-ii-1995 p-1ba9f9e5ad6c1e3d257ebee9 (context by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
§5. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden afgeweken van voormelde minimale scheidingsafstanden steunend op de resultaten van het veiligheidsrapport of op basis van een risicoanalyse opgesteld door een VR-deskundige.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-bb7d19af952fe53e9c986cc0 (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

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

### flemish-vlarem-ii-1995 p-b57d1eac1efe1065468121a3 (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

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

### flemish-vlarem-ii-1995 p-186a4a6b2618825fd93c0fc6 (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-cba20cf5cf78c6199a40f950 (context by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
Art. 5.17.3.1.8. §1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-7cadb7acb5f5a4f97f3e6ad4 (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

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
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de milieuvergunning kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de milieuvergunning is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9d68b68cc44c9fbc8b5a936e (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa, lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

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

### flemish-permit-government-decree-2015 p-614841ccf2147ee7a5e6c208 (context by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
In artikel 5.17.2.4, § 5, van hetzelfde besluit, vervangen bij besluit van de Vlaamse Regering van 19 januari 1999 en gewijzigd bij de besluiten van de Vlaamse Regering van 7 maart 2008 en 7 juni 2013, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-507b1da4e4fc1d9e5c39fd1f (cited by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
In artikel 5.17.3.1.8, § 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" telkens vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-permit-government-decree-2015 p-0dcc826691a7cf1bbfb13c9e (context by lk-ee5e6cfb-574f-491f-9c15-374a6a389aaa)

```text
In artikel 5.17.3.3.3, § 3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 mei 2014, wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit".
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (context by lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-20217c57889545f753ad4156 (context by lk-eebadd1d-c24b-4c03-ab25-849e8debb100)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-981413ab8d99dbfcf43acfdd (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
aa) in rubriek 2.3.4 wordt het tweede lid vervangen door wat volgt:
“Uitzondering:
De volgende activiteiten zijn niet ingedeeld:
1. het verbranden van de hierna vernoemde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen;
2. het maken van vuur in open lucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990;
3. het maken van vuur in open lucht in natuurgebieden, als beheermaatregel, wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel;
4. de verbranding in open lucht van plantaardige afvalstoffen afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is;
5. het verbranden van droog onbehandeld hout bij het maken van een open vuur;
6. het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7. het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten;
8. het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen.”;
bb) in rubriek 2.3.4.1, g), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
cc) in rubriek 2.3.4.1, i), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
4° in de rubrieken 3.4 en 3.6.3 wordt tussen het eerste lid en punt 1° telkens een lid ingevoegd, dat luidt als volgt:
“opmerking: indien het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, wordt voor deze parameter de rapportagegrens gehanteerd.”;
5° in rubriek 4.1.1 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
6° in rubriek 6 worden vanaf 1 juni 2015 de volgende wijzigingen aangebracht:
a) in de hoofding wordt het woord “Brandstoffen” vervangen door de woorden “Brandstoffen en brandbare vloeistoffen”;
b) in rubriek 6.2 wordt de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” vervangen door de zinnen “De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.”;
c) er worden een rubriek 6.4 en 6.5 toegevoegd, die luiden als volgt:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-dfcae8c1ac2cec15bba1487f (cited by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
“
6.4. | Opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
2° | Meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | | A*
3° | Meer dan 5.000.000 l | 1 | | B | | | B*
6.5. | Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1.1. of 6.4., met maximaal 1 verdeelslang | 3
2° | Inrichtingen voor de verdeling van vloeistoffen, vermeld in rubriek 17.3.2.1., 17.3.2.2. of 6.4., met maximaal 2 verdeelslangen waarmee uitsluitend eigen bedrijfsvoertuigen worden bevoorraad | 2
3° | Overige inrichtingen | 1 | | B | | | B
“;
7° in rubriek 9 worden de volgende wijzigingen aangebracht:
a) onder het opschrift “Dieren” worden de volgende zinnen toegevoegd:
“De gebieden, vermeld in deze rubriek, betreffen de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder “woongebied met landelijk karakter” de subcategorie van gebiedsaanduiding “gebied voor wonen en landbouw” verstaan.”;
b) de zinsnede “(gebieden bepaald volgens de begrippen van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen)” wordt telkens opgeheven;
c) in rubriek 9.4 worden de volgende wijzigingen aangebracht:
i) het opschrift wordt vervangen door wat volgt:
“Zoogdieren, andere dan vermeld onder de rubrieken 9.2.2°, a) en e), 9.6., 9.7., 9.8. en 9.9.”;
ii) in punt 3 wordt het woord “inheemse” telkens opgeheven en worden de woorden “paarden, koeien, runderen” vervangen door de woorden “paarden en runderachtigen”;
d) in rubriek 9.5 worden de volgende wijzigingen aangebracht:
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-9459217f05780092264fd9a3 (context by lk-f0bab40c-1cd2-46bd-b96a-27de47702343)

```text
i) het woord “inheemse” wordt opgeheven;
ii) aan rubriek 9.5 worden de volgende rijen toegevoegd:
“
| d) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel een intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee | 1 | X | N | | J,R
| e) een gemengde inrichting die reeds valt onder punt a), b), of c), met onder andere als onderdeel intensieve varkenshouderij met meer dan: 1° 2.000 plaatsen voor mestvarkens van meer dan 30 kg 2° 750 plaatsen voor zeugen | 1 | X | N | | J, R
”;
e) in rubriek 9.6 worden tussen het woord “rubrieken” en de bepaling “9.7” de woorden “9.2.2°, a) en e), en” ingevoegd;
f) in rubriek 9.7 wordt het woord “inheemse” opgeheven en worden tussen het woord “rubrieken” en de woorden “9.8 en 9.9” de woorden “9.2.2°, a), en e),” ingevoegd;
g) in rubriek 9.8 wordt het woord “Pelsdieren” vervangen door de woorden “Pelsdieren, andere dan deze vermeld onder rubrieken 9.2.2.2°, a) en e)”;
h) rubriek 9.10 wordt opgeheven;
8° in de rubriek 10.1.2°, a), 10.1.2°, b), 10.1.3°, a), 10.1.3°, b), 10.2.2°, a), 10.2.2°, b), 10.2.3°, a), 10.2.3°, b), 10.3.1° en 10.3.2°, wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
9° in de rubriek 11 worden de volgende wijzigingen aangebracht:
a) in de rubrieken 11.1.1°, a), 11.1.1°, b), en 11.2.1°, a), wordt in de kolom “Vlarebo” de letter “O” telkens opgeheven;
b) in de rubriek 11.2.1°, b), wordt in de kolom “Vlarebo” de letter “A” opgeheven;
10° in de rubriek 12.1 worden de volgende wijzigingen aangebracht:
a) in de eerste zin wordt de zinsnede “niet in rubrieken 20.1.5, 20.1.6 en 43.2” vervangen door de zinsnede “niet in rubrieken 20.1.5. en 20.1.6.”;
b) in de rubrieken 12.1.1°, a), en 12.1.1°, b), wordt in de kolom “Vlarebo” de letter “O” opgeheven;
11° in de rubrieken 13.2.2°, a), 13.2.2°, b), 13.2.3°, a), 13.2.3°, b), en 13.3 wordt in de kolom “Vlarebo” de letter “O” opgeheven;
12° in de rubriek 15.5 worden de volgende wijzigingen aangebracht:
a) tussen het opschrift “STANDAARDGARAGES EN CAROSSERIEBEDRIJVEN” en de woorden “Garages en/of carrosseriebedrijven die:” worden vanaf 1 juni 2015 de volgende zinnen ingevoegd:
```

### flemish-vlarem-ii-1995 p-c2299fb3f49a03d011abafa7 (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
§2. Het register of de alternatieve informatiedrager, vermeld in paragraaf 1, wordt ter plaatse ter beschikking gehouden van de toezichthouder en dit gedurende een periode van ten minste 1 maand.
```

### flemish-vlarem-ii-1995 p-0757740560e4a7619726e12c (cited by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
ART. 5.6.1.1.8. (vanaf 2015-06-01)
De personen tewerkgesteld in de inrichting zijn op de hoogte van de aard en de gevaaraspecten van de opgeslagen brandbare vloeistoffen en van de te nemen maatregelen bij onregelmatigheden.
De exploitant moet kunnen aantonen dat hij hiertoe de nodige en actuele instructies heeft verstrekt.
Ten minste éénmaal per jaar worden deze instructies door de exploitant geëvalueerd.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-c80de41d10af3293dd2dcbae (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
ART. 5.6.1.1.12. (vanaf 2015-06-01)
De exploitant beschikt aangaande de bouwbewijzen, keuringen en beproevingen die door deze afdeling zijn voorgeschreven, over attesten waarin de gebruikte codes van goede praktijk, de uitgevoerde controles en de relevante vaststellingen duidelijk vermeld zijn. Hij houdt de vermelde attesten steeds ter beschikking van de toezichthouder.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c9055f4e3e0f69fb42ba29a5 (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
7.11. | | a) | | | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | zwavelhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | fosforhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | f) | | | halogeenhoudende koolwaterstoffen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | g) | | | Organometaalverbindingen | | | 1 | G,M,X | A | M1 | B,S
7.11. | | h) | | | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | | | 1 | G,M,X | A | M1 | B,S
7.11. | | i) | | | synthetische rubber | | | 1 | G,M,X | A | M1 | B,S
7.11. | | j) | | | kleurstoffen en pigmenten | | | 1 | G,M,X | A | M1 | B,S
7.11. | | k) | | | tensioactieve stoffen en tensiden | | | 1 | G,M,X | A | M1 | B,S
7.11. | 2° | anorganisch-chemische producten, zoals:
7.11. | | a) | | | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | | | 1 | G,M,X | A | M1 | B,S
7.11. | | b) | | | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | | | 1 | G,M,X | A | M1 | B,S
7.11. | | c) | | | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | | d) | | | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | | | 1 | G,M,X | A | M1 | B,S
7.11. | | e) | | | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | | | 1 | G,M,X | A | M1 | B,S
7.11. | 3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 4° | farmaceutische producten met inbegrip van tussenproducten | | | | | | 1 | G,M,X | A | M1 | B,S
7.11. | 5° | explosieven | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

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

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-e76e9843b113dddfa4e23507 (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-1995 p-2a4c5550dfc1173989d4f4f4 (cited by lk-fd695579-0189-4666-8376-8c2a5619dc12)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-1995 p-9d6ec49501613d70f7803e6a (context by lk-fd695579-0189-4666-8376-8c2a5619dc12)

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

