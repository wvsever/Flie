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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-05e13421-2d95-43d6-b079-5b9c7dbbafec

- inputSha256: `a14502dae00222a1436addddc8cc99e6b3dd3b343d1268842a2739efc2d45304`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05e13421-2d95-43d6-b079-5b9c7dbbafec","kind":"obligation","title":"Historical rule (premium applications made from 1 July 2025 to 28 February 2026): ministerial decree of 26 June 2025 on energy premiums, art. 2, 4° (insulation on the inside of an outer wall): the file needs a declaration of supervision by an architect or of placement by a contractor whose manager or an employee holds a certificate of competence, and the technical rules on Rd, lambda, area, heated spaces and shared walls apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1,"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;\nb) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;"},{"id":"e14","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e15","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e16","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"§ 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer"}],"actor":{"text":"Premium applicant for insulation on the inside of an outer wall, together with the contractor who signs the certificate or the supervising architect.","evidenceIds":["e3"]},"action":{"text":"To qualify for the premium, the file must contain a declaration that an architect registered with the Order of Architects supervised and checked the works, with the architect's registration number, or a declaration that the insulation was placed by a contractor of which at least the manager or one employee held a certificate of competence (Energiebesluit, art. 8.5.1, § 1, 8°), with the certification number.","evidenceIds":["e3","e4","e16"]},"conditions":[{"text":"The Rd value of an existing insulation layer and of the finishing layer does not count towards the minimum. Lambda values follow NBN B 62-002 or an ETA, or stand on the CE marking with its declaration of performance. The premium area can never exceed the purchased insulation. Only spaces that are heated directly or indirectly after the works qualify.","evidenceIds":["e6","e1","e7"]},{"text":"The certificate must be held at the time the works are carried out.","evidenceIds":["e3"]},{"text":"Form, certificate, invoices and other proof together also state: date of the works, type, brand and model of the material, cost, area, thickness and Rd value, plus declarations that existing layers were not counted, on the source of the lambda values, and that the invoices concern only heated spaces.","evidenceIds":["e13","e5","e14"]},{"text":"For a building other than a (new) premium dwelling, residential building or collective residential building: also a floor plan that marks the insulated areas.","evidenceIds":["e15"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]}],"timing":[{"text":"Only for premium applications made from 1 July 2025 up to and including 28 February 2026. The 2025 decree started on 1 July 2025; applications made before that day follow the decree of 20 May 2022. The decree of 25 February 2026 repeals it from 1 March 2026 and keeps it for applications made before that day. A file from this period is still judged by these rules.","evidenceIds":["e8","e12","e9","e10","e11"]}],"limitations":["Source: the ministerial decree of 26 June 2025 in the Belgian Official Gazette (archived), in force from 1 July 2025 and repealed from 1 March 2026; changes in between were not checked. The premium articles themselves (6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit of 19 November 2010: amounts, minimum values, who may apply) are not part of this record.","Applications made from 1 March 2026 follow the decree of 25 February 2026: see lk-0ebf1175-6fcd-4687-bda2-c974b674fd12. That decree keeps the architect or certified-contractor declaration, but no longer names NBN B 62-002 for the lambda values. For applications before 1 July 2025 see lk-8751857c-1324-44b2-ab4f-0d3d19aea378.","The certificate of competence and its training are not described in this source.","A premium file is the client's application. A contractor can keep the data that its signed certificate must contain, but this record does not say that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e8","e12"],"note":"Art. 8 of the ministerial decree of 26 June 2025. Applications made before 1 July 2025 stay under the decree of 20 May 2022 (art. 7)."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e9","e10","e11"],"note":"Exclusive, by date of the premium application: repealed by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e9","e11"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules keep applying to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e10"]}],"verifiedOn":"2026-12-25"}}
```

## lk-411cbcdb-2ab4-4ace-9993-939465682534

- inputSha256: `0f363fb4fb656d5f83c73f6538817a92a8f8386597b53be3d09b0c0127dc9684`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-7adb0045d6fd0fea99bb4fd1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ace72fba864192dc52b19ca2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (context), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (cited), flemish-energy-decree-2010/p-dd3bb0c56b72dfd753577538 (cited), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-411cbcdb-2ab4-4ace-9993-939465682534","kind":"reference","title":"Historical rule (premium applications made from 1 July 2025 to 28 February 2026): ministerial decree of 26 June 2025 on energy premiums, art. 4: to get the higher EPC-label premium \"with ventilation provisions\", the ventilation meets part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018, as shown by the residential energy performance certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ace72fba864192dc52b19ca2","quote":"De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ace72fba864192dc52b19ca2","quote":"en zoals blijkt uit het energieprestatiecertificaat residenti"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-557acfb0c41390f261f225fb","versionId":"1536094","versionStart":"2026-01-01","quote":"EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.","id":"e7"},{"sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.","id":"e8"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025,","id":"e9"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"en niet later dan 30 juni 2030.","id":"e10"},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."}],"actor":{"text":"Applicant who claims the higher amount \"with ventilation provisions\" of the renovation premium for a better EPC label. This is not a general duty for contractors to install ventilation.","evidenceIds":["e1","e3","e4"]},"action":{"text":"To qualify for that higher amount, the ventilation provisions meet the minimum of part IX.2 of annex 18/4 to the ministerial decree of 28 December 2018, as shown by the residential energy performance certificate.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Context, Energiebesluit art. 6.4.1/1/4, § 2 (version from 1 January 2026): the premium has separate, higher amounts for a new label \"with ventilation provisions\", and the minister may set technical requirements for them.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Major energy renovations always get the amounts \"without ventilation provisions\" (same article, version from 1 January 2026).","evidenceIds":["e5"]}],"timing":[{"text":"Only for premium applications made from 1 July 2025 up to and including 28 February 2026. The 2025 decree started on 1 July 2025; applications made before that day follow the decree of 20 May 2022. The decree of 25 February 2026 repeals it from 1 March 2026 and keeps it for applications made before that day. A file from this period is still judged by these rules.","evidenceIds":["e11","e13","e7","e8","e12"]},{"text":"Separate deadline: premiums under the application procedure in force on 1 January 2025 could be requested up to and including 30 June 2026 (art. 6.4.1/1/4, § 5). That does not extend this technical rule: a request from 1 March 2026 falls under the decree of 25 February 2026.","evidenceIds":["e6","e8"]},{"text":"Label premiums activated before 1 January 2025 have their own procedure, with a relative deadline and 30 June 2030 as the last possible day (art. 12.3.39). Which technical text applies to them is not established here.","evidenceIds":["e9","e10"]}],"limitations":["Source: the ministerial decree of 26 June 2025 in the Belgian Official Gazette (archived), in force from 1 July 2025 and repealed from 1 March 2026; changes in between were not checked. The premium articles themselves (6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit of 19 November 2010: amounts, minimum values, who may apply) are not part of this record.","Applications made from 1 March 2026 follow art. 4 of the decree of 25 February 2026, with the same content: see lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13. Before 1 July 2025 the same rule stood in art. 3/1 of the decree of 20 May 2022, from 1 January 2025.","The minimum ventilation of part IX.2 could not be read: annex 18/4 is archived (flemish-epb-annex-18-4-ventilation-gazette), but its text layer is not readable.","The 2025 text refers to the fourth subparagraph of art. 6.4.1/1/4, § 2; in the version from 1 January 2026 the minister's power is the sixth subparagraph. The 2026 decree uses that new number.","A premium file is the client's application. A contractor can keep the data that its signed certificate must contain, but this record does not say that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e11","e13"],"note":"Art. 8 of the ministerial decree of 26 June 2025. Applications made before 1 July 2025 stay under the decree of 20 May 2022 (art. 7)."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7","e8","e12"],"note":"Exclusive, by date of the premium application: repealed by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e7","e12"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules keep applying to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e8"]}],"verifiedOn":"2026-12-25"}}
```

## lk-45dadece-c42c-4810-a4fe-ee13c329d676

- inputSha256: `e25efabd3af072da28aa649e06fd7c61a3658da9cda8fd88c3833d3ce2c29037`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0cbd2f9ada39bae404b3a39 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-33fd99c215c92a09ee43d368 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-bacfb937ffb253147e8ab90c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-caf03d8689a4368b86adcbd1 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45dadece-c42c-4810-a4fe-ee13c329d676","kind":"obligation","title":"Historical rule (premium applications made from 1 July 2025 to 28 February 2026): ministerial decree of 26 June 2025 on energy premiums, art. 2, 6° (glazing): the Ug value follows NBN EN 673 in line with the CE marking (plastic sheets and roof domes: NBN EN 16153 and NBN EN 1873), only new glass area without frames in heated spaces counts, verandas are excluded, and the file holds the listed data, declarations and a dated photo","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;\nc) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;\nd) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"e) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;\n5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;\n6) in voorkomend geval: het type beglazing dat werd vervangen;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"7) een verklaring dat het glas niet werd geplaatst in een veranda;\n8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-caf03d8689a4368b86adcbd1","quote":"veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning."},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."}],"actor":{"text":"Premium applicant and the glazing contractor who signs the attestation.","evidenceIds":["e4"]},"action":{"text":"To qualify for the premium, new glazing meets the technical rules below, and form, contractor's certificate, invoices and other proof together contain the listed data, declarations and a dated photo.","evidenceIds":["e1","e2","e4","e5","e7","e6"]},"conditions":[{"text":"Ug under NBN EN 673 with CE marking; polycarbonate and roof domes under NBN EN 16153 and NBN EN 1873.","evidenceIds":["e1","e2"]},{"text":"The premium area is the new glass area without the frame profiles. Only spaces that are heated directly or indirectly after the works qualify.","evidenceIds":["e2"]},{"text":"The file states: date of the works, brand and type, cost, area, Ug or U value and, where relevant, the type of glazing replaced; declarations that the glass is not in a veranda, on the calculation standard and that the invoices concern only heated spaces; and a dated photo of the glass that clearly shows the building.","evidenceIds":["e5","e7","e6"]}],"exceptions":[{"text":"Glazing in verandas does not qualify; a veranda is a room whose roof covering is at least half transparent, whose added walls are at least half glass and which can be fully closed off from the rest of the dwelling.","evidenceIds":["e3","e8"]}],"timing":[{"text":"Only for premium applications made from 1 July 2025 up to and including 28 February 2026. The 2025 decree started on 1 July 2025; applications made before that day follow the decree of 20 May 2022. The decree of 25 February 2026 repeals it from 1 March 2026 and keeps it for applications made before that day. A file from this period is still judged by these rules.","evidenceIds":["e9","e13","e10","e11","e12"]}],"limitations":["Source: the ministerial decree of 26 June 2025 in the Belgian Official Gazette (archived), in force from 1 July 2025 and repealed from 1 March 2026; changes in between were not checked. The premium articles themselves (6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit of 19 November 2010: amounts, minimum values, who may apply) are not part of this record.","Applications made from 1 March 2026 follow the decree of 25 February 2026, which has the same glazing points: see lk-c5d7f0b3-c5c1-40c5-a576-4da8d360279a. For applications before 1 July 2025 see lk-d9540f79-45fd-4e03-afb1-3a9fb7366135.","A dated site photo can be kept as the company's own record, without location tracking.","A premium file is the client's application. A contractor can keep the data that its signed certificate must contain, but this record does not say that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e9","e13"],"note":"Art. 8 of the ministerial decree of 26 June 2025. Applications made before 1 July 2025 stay under the decree of 20 May 2022 (art. 7)."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e10","e11","e12"],"note":"Exclusive, by date of the premium application: repealed by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e10","e12"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules keep applying to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e11"]}],"verifiedOn":"2026-12-25"}}
```

## lk-553b0ce3-5ec0-4172-9992-f0d113488c79

- inputSha256: `9042f1ccd4777f821c35d40ff7b1a3d02cc29a70c3b1a4bf97d2ba4ec66e45a2`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-b28d5435feab53c7135a586f (context), flemish-energy-ministerial-decision/p-6a080ea8daa2cd7883ff72ac (cited), flemish-energy-ministerial-decision/p-e580de52bb43d6603ed4e92b (context), flemish-energy-ministerial-decision/p-c5ada0b4e6a08d5a7ebf0ca9 (cited), flemish-energy-ministerial-decision/p-a4d1fdd4892b6b8aa632da3f (cited), flemish-energy-ministerial-decision/p-61be4bfadad17f9efc2c2ba0 (context), flemish-energy-ministerial-decision/p-a497dee3e2f4db84997af8d1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-553b0ce3-5ec0-4172-9992-f0d113488c79","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, arts. 11, 14 and 15 (versions of arts. 11 and 15 from 1 January 2026): an EPB reporter (verslaggever) follows 6 hours of permanent training per calendar year from a recognised offer; the content may be freely chosen within the core tasks, in 2026 and, unless the minister sets mandatory content, in later years","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"Artikel 11. ( 01/01/2026 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"De verslaggever volgt permanente vorming uit een erkend aanbod:"},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"2° vanaf 2019 volgt de verslaggever jaarlijks een totaalpakket van 6 uur permanente vorming."},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"4° het volgen van een webinar of een vorming op afstand via e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer."},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"De gevolgde basisopleiding tot verslaggever, zoals beschreven in bijlage 1, telt mee als permanente vorming voor het kalenderjaar waarin de verslaggever het getuigschrift tot het slagen van het examen heeft behaald."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"In het geval de verslaggever meer uren permanente vorming met vrije inhoud volgde dan vereist in artikel 15, wordt het overschot aan uren overgedragen naar het volgende kalenderjaar. Het overschot wordt eenmalig opgeteld bij de uren vrije inhoud die gevolgd zijn in het eerstvolgende kalenderjaar."},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-a4d1fdd4892b6b8aa632da3f","quote":"Artikel 15. ( 01/01/2026 - ... )"},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-a4d1fdd4892b6b8aa632da3f","quote":"4° tijdens het kalenderjaar 2024 minstens 3 uur vorming met verplichte inhoud over de warmtepomp, de invoer van eigentijdse technieken in de EPB-software en veelgemaakte fouten uit EPB-aangiften en 3 uur vorming met vrije inhoud;\n5° tijdens het kalenderjaar 2025 minstens 6 uur permanente vorming met vrij te kiezen inhoud;\n6° tijdens het kalenderjaar 2026 minstens 6 uur permanente vorming met vrij te kiezen inhoud."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-c5ada0b4e6a08d5a7ebf0ca9","quote":"De activiteit van permanente vorming moet betrekking hebben op de kerntaken van de verslaggever zoals beschreven in artikel 11.1.11 en artikel 11.1.6/1, § 2 van het Energiedecreet van 8 mei 2009."},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-a4d1fdd4892b6b8aa632da3f","quote":"3° vanaf het kalenderjaar 2019 minstens 6 uur permanente vorming met vrij te kiezen inhoud;"},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"De minister kan de verhouding van het aantal uren van het pakket aan vrij in te vullen inhoud en het pakket aan verplichte inhoud jaarlijks invullen."},{"id":"e12","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, over vaktechnische en beroepsondersteunende materies die direct en specifiek verband houden met de kerntaken van de verslaggever, vermeld in artikel 14;\n2° het volgen van informatiesessies voor verslaggevers, georganiseerd door of namens het VEKA;\n3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 14 centraal staat. Enkel de uren die gewijd worden aan de bespreking van de thema's die aansluiten bij de inhoud zoals beschreven in artikel 14 komen in aanmerking. Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 verslaggevers actief deelnemen;"},{"id":"e13","sourceId":"flemish-energy-ministerial-decision","passageId":"p-6a080ea8daa2cd7883ff72ac","quote":"De activiteit telt mee als permanente vorming voor het aantal uren gevolgde les of kennisuitwisseling."}],"actor":{"text":"An EPB reporter (verslaggever).","evidenceIds":["e2"]},"action":{"text":"Follows 6 hours of permanent training per calendar year from a recognised offer. The standing rule since 2019 is at least 6 hours with freely chosen content; the minister can set mandatory content for a year.","evidenceIds":["e2","e3","e10","e11"]},"conditions":[{"text":"The activity must relate to the reporter's core tasks under arts. 11.1.11 and 11.1.6/1, § 2 of the Energy Decree.","evidenceIds":["e9"]},{"text":"What counts as freely chosen content: a course, study day or seminar at a recognised training institution; information sessions by or for VEKA; working groups of a recognised institution with at most 20 active reporters per session, only for the hours spent on the relevant subjects; and distance learning. The hours of teaching or exchange count.","evidenceIds":["e12","e4","e13"]},{"text":"Distance learning (webinar or e-learning) counts only if a recognised training institution organises it, full attendance can be shown and the participants can be uniquely identified by their national register number.","evidenceIds":["e4"]}],"exceptions":[{"text":"The basic reporter training counts as permanent training for the calendar year in which the exam certificate was obtained.","evidenceIds":["e5"]},{"text":"More hours of freely chosen content than required carry over once, to the next calendar year.","evidenceIds":["e6"]}],"timing":[{"text":"Every calendar year. The versions of arts. 11 and 15 quoted here apply from 1 January 2026.","evidenceIds":["e1","e3","e7"]},{"text":"From 1 January 2027 the yearly 6 hours continue. The line for calendar year 2026 then ends, but the standing line \"from calendar year 2019\" stays; no mandatory content for 2027 is in the archived text.","evidenceIds":["e3","e10","e8"]}],"quantities":[{"text":"At least 6 hours per calendar year; in 2026 all with freely chosen content.","evidenceIds":["e3","e8","e10"]},{"text":"Past: 2025, at least 6 hours of freely chosen content; 2024, at least 3 hours of mandatory content (heat pumps, contemporary techniques in the EPB software, common errors in EPB declarations) and 3 hours of free content.","evidenceIds":["e8"]}],"limitations":["Source: the ministerial decree of 28 December 2018 in the archived Codex Vlaanderen consolidation; the annexes were not acquired. Whether a later version sets mandatory content for 2027 was not checked: look at art. 15 again in 2027.","What happens if the training is missing (for example for the recognition) is not in these articles and was not read. Reporters who teach have extra options under art. 13, not described here.","Relevant only to a company that employs, or is itself, an EPB reporter. The national register number concerns the attendance proof of the training institution; an employer does not need to collect it for this.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e7"],"note":"Start of the archived versions of arts. 11 and 15. The yearly 6 hours have applied since 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The articles show no end date. Only the separate line for calendar year 2026 ends on 31 December 2026; the standing line from 2019 asks for the same."},"verifiedOn":"2026-12-25"}}
```

## lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d

- inputSha256: `e747c3464a4cfc47302d6d3579af12881150072a4a103823573384691e56f5e4`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d","kind":"obligation","title":"Historical rule (premium applications made from 1 July 2025 to 28 February 2026): ministerial decree of 26 June 2025 on energy premiums, art. 2, 3° (insulation on the outside of an outer wall): existing insulation and finishing layers do not count towards the Rd minimum, lambda values follow NBN B 62-002, an ETA or the CE marking, only heated spaces qualify and shared walls do not, and the file holds the listed data and declarations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;\ne) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;\nf) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid,"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;\nb) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;\nd) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt"}],"actor":{"text":"Premium applicant and the contractor who signs the attestation.","evidenceIds":["e2"]},"action":{"text":"To qualify for the premium, new insulation on the outside of an outer wall meets the technical rules below, and form, contractor's certificate, invoices and other proof together contain the listed data and declarations.","evidenceIds":["e5","e6","e1","e2","e3","e7","e4"]},"conditions":[{"text":"Existing insulation and finishing layers do not count towards the Rd minimum; lambda values per NBN B 62-002, an ETA or the CE marking and DoP.","evidenceIds":["e6"]},{"text":"The premium area is the wall area insulated with newly bought material and can never exceed the purchased insulation.","evidenceIds":["e1","e13"]},{"text":"Only spaces that are heated directly or indirectly after the works qualify.","evidenceIds":["e2"]},{"text":"For a building other than a (new) premium dwelling, residential building or collective residential building: also a floor plan that marks the insulated areas.","evidenceIds":["e4"]},{"text":"The file states: date of the works, type, brand and model of the material, cost, area, thickness and Rd value, plus declarations that existing layers were not counted, on the source of the lambda values, and that the invoices concern only heated spaces.","evidenceIds":["e3","e7"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]}],"timing":[{"text":"Only for premium applications made from 1 July 2025 up to and including 28 February 2026. The 2025 decree started on 1 July 2025; applications made before that day follow the decree of 20 May 2022. The decree of 25 February 2026 repeals it from 1 March 2026 and keeps it for applications made before that day. A file from this period is still judged by these rules.","evidenceIds":["e8","e12","e9","e10","e11"]}],"limitations":["Source: the ministerial decree of 26 June 2025 in the Belgian Official Gazette (archived), in force from 1 July 2025 and repealed from 1 March 2026; changes in between were not checked. The premium articles themselves (6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit of 19 November 2010: amounts, minimum values, who may apply) are not part of this record.","Applications made from 1 March 2026 follow the decree of 25 February 2026: see lk-5672d69b-afc4-46a3-9214-48a49ab329ef. That decree no longer names NBN B 62-002 for the lambda values. For applications before 1 July 2025 see lk-8751857c-1324-44b2-ab4f-0d3d19aea378.","A premium file is the client's application. A contractor can keep the data that its signed certificate must contain, but this record does not say that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e8","e12"],"note":"Art. 8 of the ministerial decree of 26 June 2025. Applications made before 1 July 2025 stay under the decree of 20 May 2022 (art. 7)."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e9","e10","e11"],"note":"Exclusive, by date of the premium application: repealed by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e9","e11"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules keep applying to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e10"]}],"verifiedOn":"2026-12-25"}}
```

## lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f

- inputSha256: `6da4651339982ec089a4a25cd6dda70bb07401a2d53c378ea26e2d095be29b0f`
- dependencyDigests: `{}`
- passages: flemish-energy-ministerial-decision/p-26f26026c7d22257dbd15979 (context), flemish-energy-ministerial-decision/p-43fbc8b3e5e09fe4e6911dd3 (cited), flemish-energy-ministerial-decision/p-c40607af5463f5b64e9cedba (context), flemish-energy-ministerial-decision/p-0f8695e5cedf1d316d766af8 (cited), flemish-energy-ministerial-decision/p-95dc99b46995205b12f443dd (cited), flemish-energy-ministerial-decision/p-397e078a91d393f898d43184 (cited), flemish-energy-ministerial-decision/p-2d6f527c3205d18e8011f534 (context), flemish-energy-ministerial-decision/p-29b08ea1813b6dff3818b690 (context), flemish-energy-ministerial-decision/p-b094fb799588a8da8fa9c855 (cited), flemish-energy-ministerial-decision/p-1172e3f3063596cd28da374f (context), flemish-energy-ministerial-decision/p-bd201f72e75960007bdcf1a4 (context), flemish-energy-ministerial-decision/p-93fbae5e484d31e138fcf1f2 (cited), flemish-energy-ministerial-decision/p-a20e736b8e49b8bda680aee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f","kind":"obligation","title":"Flemish ministerial decree of 28 December 2018, arts. 29 to 31 and 33 (versions of arts. 30 and 31 from 1 January 2026): an energy expert type A follows at least 6 hours of permanent training per calendar year; only for calendar year 2026 all 6 hours may have free content, and the split for 2027 is not in the archive; exempt in the year of the training certificate","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"Artikel 29. ( 01/01/2025 - ... )"},{"id":"e2","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"De energiedeskundige type A volgt per kalenderjaar een totaalpakket van minstens 6 uur permanente vorming."},{"id":"e3","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"De energiedeskundige type A is vrijgesteld van het volgen van permanente vorming in het kalenderjaar waarin hij het getuigschrift van de opleiding heeft behaald."},{"id":"e4","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"Artikel 30. ( 01/01/2026 - ... )"},{"id":"e5","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 29, derde lid, centraal staat."},{"id":"e6","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 energiedeskundigen actief deelnemen;"},{"id":"e7","sourceId":"flemish-energy-ministerial-decision","passageId":"p-397e078a91d393f898d43184","quote":"3° tijdens het kalenderjaar 2025 minstens 2,5 uur vorming met verplichte inhoud over de wijzigingen in het inspectieprotocol, de definities gebouweenheden en gebouw en de veelgemaakte fouten en 3,5 uur vorming met vrije inhoud;\n4° tijdens het kalenderjaar 2026 minstens 6 uur vorming met vrije inhoud."},{"id":"e8","sourceId":"flemish-energy-ministerial-decision","passageId":"p-43fbc8b3e5e09fe4e6911dd3","quote":"Het totaalpakket omvat een aantal uren vorming met verplichte inhoud, zoals vermeld in het tweede lid, en een aantal uren vrij in te vullen permanente vorming, zoals vermeld in het derde lid. De minister bepaalt per kalenderjaar het aantal uren vorming met verplichte inhoud en het aantal uren vrij in te vullen permanente vorming."},{"id":"e9","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, vermeld in artikel 29, derde lid;\n2° het volgen van informatiesessies voor energiedeskundigen, georganiseerd door of namens het VEKA;"},{"id":"e10","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"4° het volgen van een vorming op afstand via webinar of e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer."},{"id":"e11","sourceId":"flemish-energy-ministerial-decision","passageId":"p-95dc99b46995205b12f443dd","quote":"Artikel 31. ( 01/01/2026 - ... )"},{"id":"e12","sourceId":"flemish-energy-ministerial-decision","passageId":"p-b094fb799588a8da8fa9c855","quote":"De energiedeskundige type A mag een overschot aan uren vrij in te vullen permanente vorming éénmalig overdragen naar het eerstvolgende kalenderjaar voor wat betreft de uren vrij in te vullen permanente vorming."},{"id":"e13","sourceId":"flemish-energy-ministerial-decision","passageId":"p-0f8695e5cedf1d316d766af8","quote":"De activiteit telt mee als permanente vorming voor het aantal uren gevolgde les of kennisuitwisseling."},{"id":"e14","sourceId":"flemish-energy-ministerial-decision","passageId":"p-93fbae5e484d31e138fcf1f2","quote":"De energiedeskundige type A verbindt zich er toe om de wetgeving inzake de energieprestatiecertificaten voor residentiële gebouwen, kleine niet-residentiële gebouwen en gemeenschappelijke delen na te leven"}],"actor":{"text":"An energy expert type A (energy performance certificates for residential buildings, small non-residential buildings and common parts).","evidenceIds":["e2","e14"]},"action":{"text":"Follows at least 6 hours of permanent training per calendar year. The minister decides per calendar year how many of these hours have mandatory content and how many are free.","evidenceIds":["e2","e8"]},"conditions":[{"text":"These activities count: a course, study day or seminar at a recognised training institution; information sessions by or for VEKA; working groups; and distance learning by a recognised institution, if full attendance can be shown and the participants can be uniquely identified by their national register number. The hours of teaching or exchange count.","evidenceIds":["e9","e10","e5","e13"]},{"text":"A working group counts only if a recognised training institution organises it, it is centred on exchange of knowledge about the subjects of art. 29, and at most 20 experts actively take part per session.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"No permanent training is required in the calendar year in which the expert obtained the training certificate.","evidenceIds":["e3"]},{"text":"A surplus of freely chosen hours may be carried over once, to the next calendar year, for the freely chosen hours of that year.","evidenceIds":["e12"]}],"timing":[{"text":"Every calendar year. Art. 29 applies in this version from 1 January 2025, arts. 30 and 31 from 1 January 2026.","evidenceIds":["e1","e2","e4","e11"]},{"text":"From 1 January 2027 the 6 hours a year continue. The split of art. 31 for 2026 then no longer applies; the archived text has none for 2027, so part of the hours may get mandatory content.","evidenceIds":["e2","e8","e7"]}],"quantities":[{"text":"At least 6 hours per calendar year.","evidenceIds":["e2"]},{"text":"Only calendar year 2026 (until 31 December 2026): at least 6 hours, all with free content.","evidenceIds":["e7"]},{"text":"Past, 2025: at least 2.5 hours of mandatory content and 3.5 hours of free content.","evidenceIds":["e7"]}],"limitations":["Source: the ministerial decree of 28 December 2018 in the archived Codex Vlaanderen consolidation; the annexes were not acquired. Check art. 31 again in 2027 for that year's split.","Not part of this record: the hours for 2021 and 2024 in art. 31 § 1, the duty of training institutions in art. 31 § 2, and the extra activities for experts who teach (art. 32). What happens if the training is missing was not read.","Relevant only to a company that employs, or is itself, an energy expert type A. An employer does not need to collect the national register number for this.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e11"],"note":"Latest start among the quoted articles: arts. 30 and 31 in the version from 1 January 2026. The yearly 6 hours of art. 29 apply in this version from 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"The yearly duty of art. 29 shows no end date. Only the split with 6 free hours is limited to calendar year 2026; the record says so in the title, timing and quantities."},"verifiedOn":"2026-12-25"}}
```

## lk-930c1f07-587e-4bb0-bc29-66f785d041d9

- inputSha256: `726cd0d1f8119e14fa2c96a953cbb3954a9a253b69087ec33aa81d2387144afd`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-a6c922ed41020a8c584fa75d (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (cited), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-930c1f07-587e-4bb0-bc29-66f785d041d9","kind":"threshold","title":"Historical (until 31 December 2025): Antwerp LEZ regulation art. 4.1 § 4: diesel vehicles of category M or N with Euro 4 or IV, and special diesel vehicles with Euro 3 or III, could get a paid LEZ permission","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8bac1e2c7da0d0152cb8be41","quote":"Volgende motorvoertuigen met dieselmotor komen tot en met 31 december 2025 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 3 of III, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Could get a paid LEZ permission for the Antwerp zone up to and including 31 December 2025.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M or N with a diesel engine Euro 4 or IV: no further feature needed.","evidenceIds":["e2"]},{"text":"Category M or N with a diesel engine Euro 3 or III: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]}],"timing":[{"text":"Up to and including 31 December 2025.","evidenceIds":["e2"]},{"text":"A permission can never end after the last day of this window (art. 4.3 § 2).","evidenceIds":["e5"]}],"limitations":["Since 1 January 2026 an ordinary Euro 4 vehicle can no longer get a permission; only the special Euro 4 vehicles can (lk-11bf393c-b725-4c53-b050-41230876b7d1). For other vehicles there is the day pass (lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d). Example in art. 4.3 § 2 of the regulation: a permission requested in September 2025 for a Euro 4 diesel ended on 31 December 2025 (lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c).","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start of the archived text of the regulation (chapter 8: changes decided in December 2023). An earlier wording may have applied before."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2"],"note":"Exclusive end: the text gives 31 December 2025 as the last day."},"verifiedOn":"2026-12-25"}}
```

## lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b

- inputSha256: `7ff1e89543c203b15b1fe4c8da299a326b78e30b5994d1803b52f7766b1a1746`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-5bb6753fe4da9e289f0929dc (cited), brussels-lez-decree-2018/p-be047b4948f84d28857e77de (cited), brussels-lez-decree-2018/p-d69054d5736271127fb7a237 (context), brussels-lez-decree-2018-consolidated-2026-11/p-6824bbe639d1df3c541d2474 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-550b20685396844a876f436d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-059115d72cf63d9696d7f169 (context), brussels-lez-decree-2018/p-1993de7e9c4ea9f6a5bc17af (context), brussels-lez-decree-2018-consolidated-2026-11/p-0201175b6ba69f80658a85c4 (context), brussels-air-climate-energy-code-2013/p-1477b75a5bf145cb2606f0dc (context), brussels-air-climate-energy-code-2013/p-81a1b3e07d000963097c155b (cited), brussels-air-climate-energy-code-2013/p-d13143edbf86ea94470ccf25 (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 arts. 19 and 20 (wording in force from 11 July 2022): for a vehicle that is no longer admitted because of the stricter criteria of 2025 or a later year, the first established infringement leads to a warning, not a fine; a tolerance period of three months then runs before a fine is possible","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-be047b4948f84d28857e77de","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 � 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e5","sourceId":"brussels-lez-decree-2018","passageId":"p-be047b4948f84d28857e77de","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, � 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e7","sourceId":"brussels-lez-decree-2018","passageId":"p-be047b4948f84d28857e77de","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e9","sourceId":"brussels-lez-decree-2018","passageId":"p-5bb6753fe4da9e289f0929dc","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-6824bbe639d1df3c541d2474","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete."},{"id":"e12","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026."},{"id":"e13","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e15","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e16","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"},{"id":"e17","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e18","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:\nCategorieën van voertuigen/\nCatégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036"}],"actor":{"text":"Driver or owner of a vehicle that is no longer admitted because the access criteria became stricter.","evidenceIds":["e5","e6","e11"]},"action":{"text":"Gets a warning instead of a fine for the first established infringement with that vehicle: the transition period ends for each vehicle on the first day on which an infringement is established for it, and no fine is imposed during that period. From that infringement a tolerance period of three uninterrupted months runs (art. 19).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]},"timing":[{"text":"For vehicles excluded since 2025 or by a later step: one transition period per vehicle, up to the day of the first established infringement; then three uninterrupted months of tolerance, counted from the infringement for which the warning or a fine was imposed.","evidenceIds":["e5","e6","e9","e10"]},{"text":"Past: for vehicles excluded from 2019, 2020 and 2022 the transition period was three months.","evidenceIds":["e3","e4"]},{"text":"Controls continue during the transition period.","evidenceIds":["e11"]},{"text":"In force in this wording from 11 July 2022; both archived copies are updated to 9 July 2026.","evidenceIds":["e17","e1","e2"]},{"text":"Access itself: the ordinance of 17 October 2024 (in force 1 January 2025) admits, up to and including 31 December 2026, vehicles that meet the 2025 column of the table in art. 5 or a higher standard. According to the Constitutional Court (ruling 174/2025 of 11 December 2025) this changed nothing for the vehicles admitted and banned from 2025; the timetable has applied since 1 January 2025, and the ordinance of 21 March 2025, which admitted more vehicles, is annulled. In the archived decree the next stricter step of the table is 2028, not 1 January 2027.","evidenceIds":["e12","e13","e14","e15","e16","e18"]}],"limitations":["Two archived Justel copies of the consolidated decree are quoted; both are updated to 9 July 2026 and the quoted passages say the same. From 1 January 2027, unless the minister set another date, the tax department of Atlas.brussels replaces Brussel Fiscaliteit (lk-79580889-f2a1-4f41-9581-ad14854a4f64); that does not change these periods.","The access criteria are in lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 (cars and vans) and lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (lorries). A warning does not admit the vehicle: entering stays an infringement.","The first paragraph of art. 20 (nine months from 1 January 2018 for vehicles excluded in 2018) is past and not part of this record.","How the administration combines the transition period and the tolerance period in practice was not checked. The fine after that is 350 euro under art. 3.4.1/1, § 1 of the Code, in the archived copy updated to 28 March 2025.","The rulings are in lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40 (suspension) and lk-33a546b7-bec6-41cf-934f-40b783a71a78 (annulment). Whether an ordinance or decree adopted after 11 December 2025 changed the timetable, or what is meant to follow the date of 31 December 2026 in the 2024 ordinance, cannot be told from the archive. Check this before relying on the criteria.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e17"],"note":"Start of the present second and third paragraphs of art. 20, replaced by the decree of 30 June 2022, and of the words on a warning in art. 19. The rule for vehicles excluded from 2025 had its first effect on 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 9 July 2026. The date of 31 December 2026 in the ordinance of 17 October 2024 concerns access, not the transition period."},"verifiedOn":"2026-12-25"}}
```

## lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a

- inputSha256: `a3c9296d7bffaec6a8a9cab813dcc0dcea0ae88fb41d128db990e92a55c0de61`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-29b0d3c668ddc8c562597b08 (context), flemish-energy-decree-2009/p-3a5dd6497585204cfd8687e7 (cited), flemish-energy-decree-2009/p-74bb3e2d66fbee3a79abea19 (context), flemish-energy-decree-2009/p-aad2c1df57432837384dfe55 (context), flemish-energy-decree-2009/p-cb757de971148096687e75a3 (cited), flemish-energy-decree-2009/p-b3549412069ae78f9b9f39a3 (context), flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context), flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (cited), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context), be-2017011332-gazette-article/p-fddd0e1e06755a6c94d60b39 (context), be-2017011332-gazette-article/p-7290577e856361081e169ea1 (cited), be-2017011332-gazette-article/p-cbb577a735b8a7206aac3a64 (context), be-2017011332-gazette-article/p-6e5e0bfd337523bdb9d1e723 (context), be-2017011332-gazette-article/p-61b8dbdc8b4a93c6aa994ba0 (cited), be-2017011332-gazette-article/p-0eb3db9114c1e07366b4e30d (context), be-2017011332-gazette-article/p-62092dc30607b4485fdc9a23 (context), be-2017011332-gazette-article/p-d585148ae49f7f284f987a81 (cited), be-2017011332-gazette-article/p-d4d2ef7d8d477e7d7e42c63b (context), be-2017011332-gazette-article/p-eb735dff3d0219c2414ba433 (cited), be-2017011332-gazette-article/p-b1f22e851910b1ac07d54643 (context), be-2017011332-gazette-article/p-41745aef9bd2feff3053d168 (context), be-2017011332-gazette-article/p-4f9ca1989185ff075b43f210 (cited), be-2017011332-gazette-article/p-a6f301e2475006272a87643e (context), flemish-energy-decree-2009/p-ee8bcc74ff7873c4df4fdd11 (context), flemish-energy-decree-2009/p-fb6a1a2525d03ee23247fc14 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a","kind":"financial","title":"Flemish Energy Decree art. 13.4.6 § 2 (EPB fines): since 30 March 2017 the municipal EPB requirements and the municipal EPB fine on which this paragraph depends are repealed; do not count on VEKA waiting one year for the municipality","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-3a5dd6497585204cfd8687e7","versionId":"1490038","versionStart":"2023-12-17","quote":"§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-cb757de971148096687e75a3","versionId":"1312313","versionStart":"2017-03-30","quote":"..."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-b711e41ae1517a940d4c4f17","versionId":"1312295","versionStart":"2017-03-30","quote":"§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend."},{"id":"e4","sourceId":"be-2017011332-gazette-article","passageId":"p-7290577e856361081e169ea1","quote":"Art. 9. In artikel 11.1.1 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"be-2017011332-gazette-article","passageId":"p-7290577e856361081e169ea1","quote":"2° paragraaf 1/1 wordt opgeheven."},{"id":"e6","sourceId":"be-2017011332-gazette-article","passageId":"p-61b8dbdc8b4a93c6aa994ba0","quote":"Art. 26. In titel XIII van hetzelfde decreet wordt hoofdstuk VI, dat bestaat uit artikel 13.6.1, opgeheven."},{"id":"e7","sourceId":"be-2017011332-gazette-article","passageId":"p-d585148ae49f7f284f987a81","quote":"Art. 31. Dit decreet treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 15"},{"id":"e8","sourceId":"be-2017011332-gazette-article","passageId":"p-eb735dff3d0219c2414ba433","quote":"Inhoudstafel van 30 maart 2017"},{"id":"e9","sourceId":"be-2017011332-gazette-article","passageId":"p-4f9ca1989185ff075b43f210","quote":"3° in paragraaf 2 wordt de zinsnede \"en § 1, eerste lid, 2° \" vervangen door de zinsnede \"en § 1, eerste lid, 2° en 15° \"."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-fb6a1a2525d03ee23247fc14","versionId":"1490038","versionStart":"2023-12-17","quote":"17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil"}],"actor":{"text":"Declarant (aangifteplichtige) whose EPB declaration shows that EPB requirements are not met, and VEKA, which imposes the fines.","evidenceIds":["e1","e10"]},"action":{"text":"Art. 13.4.6 § 2 still says that VEKA imposes certain fines only if the municipality did not fine the declarant within one year. That rule supposes stricter municipal requirements (art. 11.1.1 § 1/1) and a municipal fine (art. 13.6.1). Both were repealed on 30 March 2017. The ordinary rule of § 1 stays: VEKA fines the declarant when the declaration shows that the EPB requirements of art. 11.1.1 § 1 are not met.","evidenceIds":["e1","e4","e5","e6","e10"]},"conditions":[{"text":"Text of § 2: it applies only if the declaration shows that both the requirements of art. 11.1.1 § 1 and those of § 1/1 are not met. VEKA then adds the municipal fine of art. 13.6.1 § 1 to its own.","evidenceIds":["e1"]},{"text":"In the archived text art. 11.1.1 has no § 1/1 and art. 13.6.1 reads only \"...\".","evidenceIds":["e2","e3"]},{"text":"UNKNOWN: whether § 2 still has a use for older files. The repealing decree has no transitional rule for this in the archived text, and it changed § 2 on the same day instead of repealing it.","evidenceIds":["e9","e7"]},{"text":"The paragraph also points to § 1, point 15°, which now concerns energy meters; the S-level is now point 17°.","evidenceIds":["e1","e11","e12"]}],"timing":[{"text":"Repeal in force on 30 March 2017, the day on which the decree of 17 February 2017 was published.","evidenceIds":["e7","e8"]},{"text":"Period in § 2: one year after the EPB declaration was filed.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum in § 2: EUR 25 per cubic metre of newly created protected volume.","evidenceIds":["e1"]}],"limitations":["Art. 11.1.14 § 2 of the Energy Decree still mentions stricter municipal requirements under art. 11.1.1 § 1/1. That reference is also left over; it does not bring the repealed paragraph back.","The earlier wording of art. 11.1.1 § 1/1 and of art. 13.6.1 is not archived, so the former municipal requirements and fines are not described.","The present wording of § 2 is the version from 17 December 2023. It names point 15° of § 1; in the present § 1 the S-level is point 17° and point 15° concerns energy meters. Which amending act changed the numbering was not checked.","The amounts per deviation and the general maximum are in art. 13.4.6 § 1 and are not listed here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-03-30","evidenceIds":["e5","e6","e7","e8"],"note":"Arts. 9, 2° and 26 of the decree of 17 February 2017, in force on the day of publication (art. 31), 30 March 2017. Before that day the municipal requirements and fine existed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No later text that brings the municipal requirements or fine back is archived. Art. 13.4.6 § 2 itself is still printed in the version from 17 December 2023."},"verifiedOn":"2026-12-25"}}
```

## lk-bf26c826-f563-4391-bec1-8a9a22fab90f

- inputSha256: `771b4fe647e4cf997bed71e4ed96d50eeb8dd4a2194fa86e34a92a8caacc89f9`
- dependencyDigests: `{"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a": "374d42dc55fe900496ef12f1af93aab557c3e6317d600db72e35da5cdaade5a7"}`
- passages: antwerp-lez-regulation-2023-12-18/p-2b0321358c230a427b9b32be (context), antwerp-lez-regulation-2023-12-18/p-f12e59bedd40a21eed29d56d (cited), antwerp-lez-regulation-2023-12-18/p-f451aa8fc7099384b55078d1 (context), antwerp-lez-regulation-2023-12-18/p-8bac1e2c7da0d0152cb8be41 (context), antwerp-lez-regulation-2023-12-18/p-1ad9a08bd98f2cbf3bf19d37 (cited), antwerp-lez-regulation-2023-12-18/p-b4f5487d786496df1bbb203f (context), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), flemish-lez-government-decree-2016/p-b2f13618310c782b7103aa1e (context), flemish-lez-government-decree-2016/p-875dde69904fed4a8a2a2d9b (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf26c826-f563-4391-bec1-8a9a22fab90f","kind":"threshold","title":"Future rule, from 1 January 2031: Antwerp LEZ regulation art. 4.1 § 4: diesel vehicles with Euro 6d or VI (special vehicles Euro 6 or VI) can get a paid LEZ permission; no practical effect while the Flemish order admits every diesel from Euro 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f12e59bedd40a21eed29d56d","quote":"§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-1ad9a08bd98f2cbf3bf19d37","quote":"Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2031 in aanmerking voor een LEZ-toelating:\n1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6d of VI;\n2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 6 of VI, én:\ndie blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;\ndie, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;\ndie bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar."},{"id":"e4","sourceId":"flemish-lez-government-decree-2016","passageId":"p-875dde69904fed4a8a2a2d9b","versionId":"1535122","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:\n1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;\n2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"}],"actor":{"text":"Applicant for an LEZ permission for a diesel vehicle that is neither admitted without formalities nor subject to registration.","evidenceIds":["e1"]},"action":{"text":"Can get a paid LEZ permission for the Antwerp zone from 1 January 2031.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Category M1, M2 or M3 of class III or B, or N, with a diesel engine Euro 6d or VI.","evidenceIds":["e2"]},{"text":"Category M or N with a diesel engine Euro 6 or VI: only if specially equipped, by construction, equipment or other permanent features, for supervising, inspecting and maintaining infrastructure and installations of public interest; or used by or on behalf of the army, the police, the road manager, civil protection or the fire service for emergencies or rescue operations; or meant for itinerant trade and fairs, with sales part and engine part inseparable.","evidenceIds":["e2"]},{"text":"The permission is paid and individual, holds for one specific vehicle and at most one year, and can be renewed if the conditions are met.","evidenceIds":["e3"]},{"text":"A permission is only for vehicles that are not already admitted. The Flemish LEZ order admits every category M or N diesel vehicle from Euro 5 or V, from 1 January 2020 and without an end date.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 January 2031; the text gives no end.","evidenceIds":["e2"]}],"limitations":["The window before it is in lk-7fe79637-f68b-4f63-8e9b-a0bbda69e187. No fee regulation for 2028 or later is archived.","Source: archived coordinated text of the Antwerp LEZ regulation with the changes of 18 December 2023, in effect from 1 January 2024. Whether it was changed later was not verified. The text loses list numbers and indents; the three kinds of special vehicle are read as alternatives.","An action for annulment of the Flemish decree of 28 November 2025 was still pending in the archived Codex text (see lk-47e281fc-b2e5-4348-9642-409303d20271). What an annulment would mean for this window was not examined.","Ceremonial vehicles (art. 4.1 § 3) and petrol vehicles (art. 4.1 § 5, lk-b7616abd-bde4-4090-8b31-91a596875963) have separate grounds.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a","evidenceIds":["e4"],"note":"That record holds the Flemish admission rules in the version from 15 December 2025."},{"type":"SPLIT_FROM","target":"lk-8573a605-2360-453e-92a8-30007df87feb","evidenceIds":["e2"],"note":"Successor for this window of art. 4.1 § 4, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2031-01-01","evidenceIds":["e2"],"note":"The text gives 1 January 2031 as the first day."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later changes were not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-68bbcc3e8af818211a685ced (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 3°, en in artikel 6.4.1/5, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-f17fbb8c135a9fc34ddc1a14 (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 4°, en in artikel 6.4.1/5, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, § 1, eerste lid, 5°, en in artikel 6.4.1/5, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-37878ed823efdd760310a14c (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, § 1, eerste lid, 6°, en in artikel 6.4.1/5, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (context by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (context by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (context by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-411cbcdb-2ab4-4ace-9993-939465682534, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-7adb0045d6fd0fea99bb4fd1 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ace72fba864192dc52b19ca2 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Art. 4. De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0cbd2f9ada39bae404b3a39 (cited by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, § 1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-33fd99c215c92a09ee43d368 (context by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-bacfb937ffb253147e8ab90c (context by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
Vlaamse overheid
26 JUNI 2025. - Ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010
Omgeving
Rechtsgronden
Dit besluit is gebaseerd op:
- het Energiedecreet van 8 mei 2009, artikel 7.5.1, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013, artikel 8.7.1, gewijzigd bij het decreet van 4 juni 2021 en artikel 12.6.1, ingevoegd bij het decreet van 19 november 2021 en gewijzigd bij de decreten van 23 december 2022 en 19 april 2024;
- het Energiebesluit van 19 november 2010, artikel 6.4.1/1, § 1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/1/1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/5, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025 en artikel 6.4.1/5/1, zesde lid, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- de Inspectie van Financiën heeft advies gegeven op 21 mei 2025;
- de Raad van State heeft advies 77.803/1 gegeven op 19 juni 2025 met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN WONEN, ENERGIE EN KLIMAAT, TOERISME EN JEUGD BESLUIT:
HOOFDSTUK 1. - Nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-caf03d8689a4368b86adcbd1 (cited by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-30ed0be3a58bfa7ee522a6b0 (context by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, § 1, achtste lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 1°, en in artikel 6.4.1/5, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-ministerial-decision p-b28d5435feab53c7135a586f (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Afdeling 1. Inhoud en duur van de permanente vorming (... - ...)
```

### flemish-energy-ministerial-decision p-6a080ea8daa2cd7883ff72ac (cited by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 11. ( 01/01/2026 - ... )
De verslaggever volgt permanente vorming uit een erkend aanbod:
1° voor de jaren 2017 en 2018 volgt de verslaggever jaarlijks een totaalpakket van 10 uur permanente vorming,
2° vanaf 2019 volgt de verslaggever jaarlijks een totaalpakket van 6 uur permanente vorming.
Het totaalpakket omvat een jaarlijks pakket aan verplichte inhoud overeenkomstig artikel 15 en een jaarlijks pakket aan vrij te kiezen relevante bijscholing over vaktechnische en beroepsondersteunende materies, vermeld in artikel 14. De minister kan de verhouding van het aantal uren van het pakket aan vrij in te vullen inhoud en het pakket aan verplichte inhoud jaarlijks invullen. Als vrij in te vullen inhoud komen, voor de looptijd van een kalenderjaar, de volgende activiteiten in aanmerking:
1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, over vaktechnische en beroepsondersteunende materies die direct en specifiek verband houden met de kerntaken van de verslaggever, vermeld in artikel 14;
2° het volgen van informatiesessies voor verslaggevers, georganiseerd door of namens het VEKA;
3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 14 centraal staat. Enkel de uren die gewijd worden aan de bespreking van de thema's die aansluiten bij de inhoud zoals beschreven in artikel 14 komen in aanmerking. Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 verslaggevers actief deelnemen;
4° het volgen van een webinar of een vorming op afstand via e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer.
De activiteit telt mee als permanente vorming voor het aantal uren gevolgde les of kennisuitwisseling.
De gevolgde basisopleiding tot verslaggever, zoals beschreven in bijlage 1, telt mee als permanente vorming voor het kalenderjaar waarin de verslaggever het getuigschrift tot het slagen van het examen heeft behaald.
Om in aanmerking te komen als permanente vorming mag de verslaggever meerdere vormingen volgen over een zelfde thema, mits het gaat om verschillende, inhoudelijk unieke vormingen. De vorming mag ook in aanmerking komen voor de permanente vorming van de architect of andere.
In het geval de verslaggever meer uren permanente vorming met vrije inhoud volgde dan vereist in artikel 15, wordt het overschot aan uren overgedragen naar het volgende kalenderjaar. Het overschot wordt eenmalig opgeteld bij de uren vrije inhoud die gevolgd zijn in het eerstvolgende kalenderjaar.
```

### flemish-energy-ministerial-decision p-e580de52bb43d6603ed4e92b (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 12. ( 01/01/2019 - ... )
Het aantal uren verplichte inhoud is afgestemd op de belangrijkste wijzigingen in de EPB-regelgeving, de EPB-eisen, de berekeningsmethode en de EPB-software. De inhoud en duur van het pakket aan verplichte inhoud wordt vastgelegd door de minister in artikel 15.
```

### flemish-energy-ministerial-decision p-c5ada0b4e6a08d5a7ebf0ca9 (cited by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 14. ( 01/01/2019 - ... )
De activiteit van permanente vorming moet betrekking hebben op de kerntaken van de verslaggever zoals beschreven in artikel 11.1.11 en artikel 11.1.6/1, § 2 van het Energiedecreet van 8 mei 2009. De inhoud wordt ingevuld door vakgebieden opgesomd in bijlage 1 van dit besluit die bijdragen tot een versterking en groei van de kennis en inzichten van de verslaggever over de energieprestatie van gebouwen en het binnenklimaat in ruimere zin, zoals detailberekeningen van bouwknopen, dynamische simulaties van het energieverbruik van een gebouw en innovatieve energiebesparende technieken.
```

### flemish-energy-ministerial-decision p-a4d1fdd4892b6b8aa632da3f (cited by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 15. ( 01/01/2026 - ... )
Overeenkomstig artikel 11 volgt de verslaggever:
1° tijdens het kalenderjaar 2017 een totaalpakket van 10 uur permanente vorming die bestaat uit 4 uur vrij te kiezen inhoud en 6 uur vorming met verplichte inhoud;
2° tijdens het jaar 2018 een totaalpakket van 10 uur permanente vorming die bestaat uit 4 uur vrij te kiezen inhoud;
3° vanaf het kalenderjaar 2019 minstens 6 uur permanente vorming met vrij te kiezen inhoud;
4° tijdens het kalenderjaar 2024 minstens 3 uur vorming met verplichte inhoud over de warmtepomp, de invoer van eigentijdse technieken in de EPB-software en veelgemaakte fouten uit EPB-aangiften en 3 uur vorming met vrije inhoud;
5° tijdens het kalenderjaar 2025 minstens 6 uur permanente vorming met vrij te kiezen inhoud;
6° tijdens het kalenderjaar 2026 minstens 6 uur permanente vorming met vrij te kiezen inhoud.
```

### flemish-energy-ministerial-decision p-61be4bfadad17f9efc2c2ba0 (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Afdeling 2. Erkenning van de vormingsinstellingen (... - ...)
```

### flemish-energy-ministerial-decision p-a497dee3e2f4db84997af8d1 (context by lk-553b0ce3-5ec0-4172-9992-f0d113488c79)

```text
Artikel 13. ( 01/01/2022 - ... )
Voor verslaggevers die opleidingen of vorming geven bij een erkende opleidings- of vormingsinstelling, komen naast de punten opgesomd in artikel 11, ook volgende activiteiten in aanmerking voor permanente vorming:
1° het volgen of doceren van een train-de-trainer-sessie of werkgroep voor de lesgevers van verslaggevers, georganiseerd door of namens het VEKA, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 11, centraal staat;
2° het doceren van opleidingsonderdelen van de basisopleiding tot verslaggever, zoals beschreven in bijlage 1 van dit besluit, door de lesgever van een erkende opleidingsinstelling;
3° het doceren van een vorming voor artikel 11 derde lid, 1°, 2° en 4° door een lesgever van een erkende vormingsinstelling.
Het doceren en/of volgen van een train-de-trainer-sessie komt per unieke les éénmalig in aanmerking als permanente vorming. De gedoceerde uren tellen dubbel mee als bijscholing zoals beschreven in artikel 11.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0d82d27d97c82f95c9bc70f (context by lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 2°, en in artikel 6.4.1/5, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-ministerial-decision p-26f26026c7d22257dbd15979 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
HOOFDSTUK 4. Permanente vorming voor energiedeskundige type A (... - ...)
```

### flemish-energy-ministerial-decision p-43fbc8b3e5e09fe4e6911dd3 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 29. ( 01/01/2025 - ... )
De energiedeskundige type A volgt per kalenderjaar een totaalpakket van minstens 6 uur permanente vorming. Het totaalpakket omvat een aantal uren vorming met verplichte inhoud, zoals vermeld in het tweede lid, en een aantal uren vrij in te vullen permanente vorming, zoals vermeld in het derde lid. De minister bepaalt per kalenderjaar het aantal uren vorming met verplichte inhoud en het aantal uren vrij in te vullen permanente vorming.
De vorming met verplichte inhoud is afgestemd op de belangrijkste wijzigingen in de energieprestatiecertificatenregelgeving, het inspectieprotocol residentieel en de certificatiesoftware residentieel. De inhoud wordt vastgelegd door de minister.
De inhoud van de vrij in te vullen permanente vorming wordt ingevuld door vaktechnische en beroepsondersteunende materies, die bijdragen tot een versterking en groei van de kennis en inzichten van de energiedeskundige type A over de energieprestatie van gebouwen en het binnenklimaat én die direct en specifiek verband houden met de taken van de energiedeskundige en de onderwerpen zoals opgesomd in bijlage 1/1 van dit besluit.
De energiedeskundige type A is vrijgesteld van het volgen van permanente vorming in het kalenderjaar waarin hij het getuigschrift van de opleiding heeft behaald.
```

### flemish-energy-ministerial-decision p-c40607af5463f5b64e9cedba (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Afdeling 1. Inhoud en duur van de permanente vorming (... - ...)
```

### flemish-energy-ministerial-decision p-0f8695e5cedf1d316d766af8 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 30. ( 01/01/2026 - ... )
Als permanente vorming komen, voor de looptijd van een kalenderjaar, de volgende activiteiten in aanmerking:
1° het volgen van een vorming, studiedag of seminarie bij een erkende vormingsinstelling, vermeld in artikel 29, derde lid;
2° het volgen van informatiesessies voor energiedeskundigen, georganiseerd door of namens het VEKA;
3° het deelnemen aan een werkgroep, georganiseerd door een erkende vormingsinstelling, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 29, derde lid, centraal staat. Enkel de uren die gewijd worden aan de bespreking van de thema's die aansluiten bij de inhoud zoals beschreven in artikel 29, komen in aanmerking. Een werkgroep is hierbij een interactieve onderwijsvorm waaraan per sessie maximaal 20 energiedeskundigen actief deelnemen;
4° het volgen van een vorming op afstand via webinar of e-learning, georganiseerd door een erkende vormingsinstelling, waarbij aantoonbaar is dat de opleiding volledig is gevolgd en de deelnemers uniek identificeerbaar zijn via hun Rijksregisternummer.
De activiteit telt mee als permanente vorming voor het aantal uren gevolgde les of kennisuitwisseling.
Om in aanmerking te komen als permanente vorming mag de energiedeskundige meerdere vormingen volgen over een zelfde thema, mits het gaat om verschillende, inhoudelijk unieke vormingen. De vorming mag ook in aanmerking komen voor de permanente vorming van architect of andere beroepen.
```

### flemish-energy-ministerial-decision p-95dc99b46995205b12f443dd (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 31. ( 01/01/2026 - ... )
```

### flemish-energy-ministerial-decision p-397e078a91d393f898d43184 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
§ 1. Overeenkomstig artikel 29 volgt de energiedeskundige type A:
1° tijdens het kalenderjaar 2021 minstens 2 uur permanente vorming met verplichte inhoud over de veelgemaakte fouten en tips bij de opmaak van een EPC gemeenschappelijke delen en het toepassingsgebied en 4 uur permanente vorming met vrije inhoud;
2° tijdens het kalenderjaar 2024 minstens 3 uur vorming met verplichte inhoud over de wijzigingen in het inspectieprotocol en de veelgemaakte fouten en 3 uur vorming met vrije inhoud;
3° tijdens het kalenderjaar 2025 minstens 2,5 uur vorming met verplichte inhoud over de wijzigingen in het inspectieprotocol, de definities gebouweenheden en gebouw en de veelgemaakte fouten en 3,5 uur vorming met vrije inhoud;
4° tijdens het kalenderjaar 2026 minstens 6 uur vorming met vrije inhoud.
```

### flemish-energy-ministerial-decision p-2d6f527c3205d18e8011f534 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
§ 2. De wijzigingen aan het inspectieprotocol worden vooraf door het VEKA toegelicht via een overleg waaraan erkende vormingsinstellingen verplicht deelnemen.
```

### flemish-energy-ministerial-decision p-29b08ea1813b6dff3818b690 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 32. ( 01/01/2022 - ... )
Voor energiedeskundigen type A die opleidingen of vorming geven bij een erkende opleidings- of vormingsinstelling komen volgende activiteiten in aanmerking voor permanente vorming:
1° het volgen of doceren van een train-de-trainer-sessie of werkgroep voor de lesgevers van energiedeskundigen type A, georganiseerd door of namens het VEKA, waarbij kennisuitwisseling over inhoud zoals beschreven in artikel 29, derde lid, centraal staat;
2° het doceren van opleidingsonderdelen van de basisopleiding tot energiedeskundige type A, zoals beschreven in bijlage 1/1 van dit besluit, door de lesgever van een erkende opleidingsinstelling;
3° het doceren van een vorming voor artikel 30, 1°, 2° en 4° door een lesgever van een erkende vormingsinstelling.
Het doceren en/of volgen van een train-de-trainer-sessie komt per unieke les éénmalig in aanmerking als permanente vorming.
```

### flemish-energy-ministerial-decision p-b094fb799588a8da8fa9c855 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Artikel 33. ( 01/01/2019 - ... )
De energiedeskundige type A mag een overschot aan uren vrij in te vullen permanente vorming éénmalig overdragen naar het eerstvolgende kalenderjaar voor wat betreft de uren vrij in te vullen permanente vorming.
```

### flemish-energy-ministerial-decision p-1172e3f3063596cd28da374f (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Afdeling 2. Erkenning van de vormingsinstelling (... - ...)
```

### flemish-energy-ministerial-decision p-bd201f72e75960007bdcf1a4 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
Vorm en inhoud EPB-aangifte (aangifte van de energieprestatie en het binnenklimaat van een gebouw)
(→ link naar de bijlage nog invoegen)
BIJLAGE ( 01/07/2024 - ... )
Bijlage 21
Deze bijlage wordt voor wat betreft EPW-eenheden waarvan de melding of de vergunningsaanvraag dateert vanaf 1 januari 2012 opgeheven met ingang van 1 juli 2024.
BIJLAGE 22 ( 01/01/2026 - ... )
Vorm en inhoud van de EPB-aangifte - Transmissieformulier
(→ link naar de bijlage nog invoegen)
BIJLAGE 23 ( 01/01/2026 - ... )
Vorm en inhoud EPB-aangifte / Renovatie EPW-eenheid
EPB aangifte Residentiële eenheid
(→ link naar de bijlage nog invoegen)
BIJLAGE 23/1. ( 01/01/2026 - ... )
Vorm en inhoud EPB-aangifte met EPC Bouw EPW-eenheid
(→ link naar de bijlage nog invoegen)
BIJLAGE 24. ( 01/01/2026 - ... )
Vorm en inhoud van de EPB-aangifte – energieprestatiecertificaat bouw EPN-eenheid
(→ link naar de bijlage nog invoegen)
BIJLAGE 25. ( 01/07/2026 - ... )
Vorm en inhoud van het energieprestatiecertificaat residentiële gebouwen (→ link naar de bijlage)
```

### flemish-energy-ministerial-decision p-93fbae5e484d31e138fcf1f2 (cited by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
BIJLAGE ( 01/01/2019 - ... )
Bijlage 26
BIJLAGE 26/1. ( 01/07/2025 - ... )
→ link naar de bijlage
BIJLAGE 26/2. ( 01/07/2026 - ... )
Vorm en inhoud van het energieprestatiecertificaat kleine niet-residentiële gebouwen (→ link naar de bijlage)
BIJLAGE 26/3 ( 01/01/2026 - ... )
Vorm en inhoud van het energieprestatiecertificaat niet-residentiële gebouwen
(→ link naar de bijlage nog invoegen)
BIJLAGE ( 01/01/2019 - ... )
Bijlage 27
BIJLAGE 28. ( 06/08/2022 - ... )
Bijlage 28: Verklaring op erewoord energiedeskundige type A
De energiedeskundige type A verbindt zich er toe om de wetgeving inzake de energieprestatiecertificaten voor residentiële gebouwen, kleine niet-residentiële gebouwen en gemeenschappelijke delen na te leven wat onder meer inhoudt dat hij:
1° Voor het opmaken van het energieprestatiecertificaat enkel gebruik maakt van de hem door het Vlaams Energie- en Klimaatagentschap ter beschikking gestelde certificatiesoftware.
2° Bij het gebruiken van de certificatiesoftware het bijhorende inspectieprotocol hanteert.
3° Geen energieprestatiecertificaten opmaakt gedurende de periode dat zijn erkenning is geschorst, of indien zijn erkenning is ingetrokken.
4° In het energieprestatiecertificaat of tijdens het contact met de klant geen commerciële voorstellen doet met betrekking tot energieleveringen aan de wooneenheid of tot de in het energieprestatiecertificaat aanbevolen energiebesparingsmaatregelen. Het energieprestatiecertificaat wordt op een objectieve wijze opgesteld en is niet geïnspireerd door mogelijke belangen van de energiedeskundige.
5° Onafhankelijk, objectief en neutraal werkt ten aanzien van de opdrachtgever, zodanig dat de opdrachtgever geen enkele invloed kan uitoefenen op het resultaat van het energieprestatiecertificaat.
6° Geen ruchtbaarheid geeft aan de gegevens of de feiten waarvan hij bij het uitvoeren van zijn opdracht kennis krijgt. Hij is gebonden door de discretieplicht.
```

### flemish-energy-ministerial-decision p-a20e736b8e49b8bda680aee8 (context by lk-7744aaaf-b632-45fc-9a44-7bb043f1da3f)

```text
7° Toestemming geeft en medewerking verleent aan het Vlaams Energie- en Klimaatagentschap om elk nazicht, elk onderzoek of elke controle te doen op de opgemaakte energieprestatiecertificaten.
8° Op eer verklaart dat hij zijn burgerrechten en politieke rechten geniet.
9° Op eer verklaart dat hij voldoet aan de verplichtingen die de sociale en fiscale wetgeving opleggen.
10° Een beroepsaansprakelijkheidsverzekering onderschrijft, ten einde zijn aansprakelijkheid jegens derden, voortvloeiend uit fouten of nalatigheid bij de uitoefening van zijn opdrachten, in redelijkheid te dekken.
BIJLAGE ( 06/08/2022 - ... )
Bijlage 29: Verklaring op erewoord energiedeskundige type D
De energiedeskundige type D verbindt zich er toe om de wetgeving inzake de energieprestatiecertificaten voor niet-residentiële gebouwen na te leven wat onder meer inhoudt dat hij:
1° Voor het opmaken van het energieprestatiecertificaat enkel gebruik maakt van de hem door het Vlaams Energie- en Klimaatagentschap ter beschikking gestelde certificatiesoftware.
2° Bij het gebruiken van de certificatiesoftware het bijhorende inspectieprotocol hanteert.
3° Geen energieprestatiecertificaten opmaakt gedurende de periode dat zijn erkenning is geschorst, of indien zijn erkenning is ingetrokken.
4° In het energieprestatiecertificaat of tijdens het contact met de klant geen commerciële voorstellen doet met betrekking tot energieleveringen aan de gebouweenheid of tot de in het energieprestatiecertificaat aanbevolen energiebesparingsmaatregelen. Het energieprestatiecertificaat wordt op een objectieve wijze opgesteld en is niet geïnspireerd door mogelijke belangen van de energiedeskundige.
5° Onafhankelijk, objectief en neutraal werkt ten aanzien van de opdrachtgever, zodanig dat de opdrachtgever geen enkele invloed kan uitoefenen op het resultaat van het energieprestatiecertificaat.
6° Geen ruchtbaarheid geeft aan de gegevens of de feiten waarvan hij bij het uitvoeren van zijn opdracht kennis krijgt. Hij is gebonden door de discretieplicht.
7° Toestemming geeft en medewerking verleent aan het Vlaams Energie- en Klimaatagentschap om elk nazicht, elk onderzoek of elke controle te doen op de opgemaakte energieprestatiecertificaten.
8° Op eer verklaart dat hij zijn burgerrechten en politieke rechten geniet.
9° Op eer verklaart dat hij voldoet aan de verplichtingen die de sociale en fiscale wetgeving opleggen.
10° Een beroepsaansprakelijkheidsverzekering onderschrijft, ten einde zijn aansprakelijkheid jegens derden, voortvloeiend uit fouten of nalatigheid bij de uitoefening van zijn opdrachten, in redelijkheid te dekken.
BIJLAGE ( 01/01/2019 - ... )
Bijlage 30
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
```

### antwerp-lez-regulation-2023-12-18 p-2b0321358c230a427b9b32be (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 4.1. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-f12e59bedd40a21eed29d56d (cited by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§1. In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die niet vallen onder de toegelaten voertuigen zonder bijkomende formaliteiten zoals bedoeld in artikel 2.1. van dit reglement of die niet vallen onder de registratieplicht zoals bepaald in hoofdstuk 3, in aanmerking voor een LEZ-toelating. De motorvoertuigen die in aanmerking komen worden opgesomd in de volgende paragrafen van dit artikel.
```

### antwerp-lez-regulation-2023-12-18 p-f451aa8fc7099384b55078d1 (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§2. Volgende motorvoertuigen komen tot en met 26 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder categorie M, N of T en die op de ingangsdatum van de LEZ-toelating ouder zijn dan 40 jaar blijkens de datum van eerste inschrijving komen.
```

### antwerp-lez-regulation-2023-12-18 p-a6c922ed41020a8c584fa75d (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9)

```text
§3. Volgende motorvoertuigen komen vanaf 27 april 2024 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen van de categorie M en N die bedoeld zijn voor ceremonieel vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer).
```

### antwerp-lez-regulation-2023-12-18 p-8bac1e2c7da0d0152cb8be41 (cited by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§4. Volgende motorvoertuigen met dieselmotor komen tot en met 31 december 2025 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 3 of III, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2026 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M2 klasse I, II of A of de categorie M3 klasse I, II of A waarvan de motor voldoet aan Euronorm 5 of V;
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2026 tot en met 31 december 2027 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 5 of V;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 4 of IV, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2028 tot en met 31 december 2030 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6 of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 5 of V, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-1ad9a08bd98f2cbf3bf19d37 (cited by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Volgende motorvoertuigen met dieselmotor komen vanaf 1 januari 2031 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M1, de categorie M2 klasse III of B, de categorie M3 klasse III of B of de categorie N waarvan de motor voldoet aan Euronorm 6d of VI;
2° de motorvoertuigen die vallen onder de categorie M of N waarvan de motor voldoet aan Euronorm 6 of VI, én:
die blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties van algemeen belang;
die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
die bedoeld zijn voor ambulante handel en foren en waarvan het verkoop- en motorgedeelte onafscheidbaar zijn.
```

### antwerp-lez-regulation-2023-12-18 p-dd6cb7880f3e8e8ebd182b59 (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 1.2Afbakening lage-emissiezone
De lage-emissiezone omvat de gemeente- en gewestwegen in het gebied zoals ingekleurd op de kaart in bijlage 1.
Op rechteroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen
binnen de R1, zoals ingekleurd op de kaart in bijlage 1, uitgebreid met (tot buiten de R1):
deel Schijnpoortweg;
deel Posthofbrug;
Zurenborgbrug;
Borsbeeksebrug,
zoals ingekleurd op de kaart in bijlage 1.
in het noorden begrensd door Kattendijkbrug, Mexicobruggen, Noorderlaan ten zuiden Groenendaallaan en de oever van Albertkanaal tot Lobroekdok, telkens zoals ingekleurd op de kaart in bijlage 1;
in het zuiden begrensd door D’Herbouvillekaai ten noorden van Generaal Armstrongweg, zoals ingekleurd op de kaart in bijlage 1;
en met uitzondering van volgende wegvakkken van de Singel (R10):
tussen afrit Zuid en Kolonel Silvertopstraat voor verkeer rijdend richting Kiel;
tussen Jan Van Rijswijcklaan en Generaal Lemanstraat in beide richtingen;
tussen Turnhoutsebaan en Stenenbrug/Herentalsebaan in beide richtingen.
Op linkeroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen gelegen tussen R1, Beatrijslaan vanaf ter hoogte van het Kaypad, Blancefloerlaan vanaf ter hoogte van Mariette Druartstraat, tot de Schelde, telkens zoals ingekleurd op de kaart in bijlage 1.
De plaatsing van de verkeersborden die het begin en het einde van de lage-emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### antwerp-lez-regulation-2023-12-18 p-4ca4c649b13ea736c84b7dfb (cited by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 1.3.Definities
Voor de toepassing van dit reglement (LEZ-reglement) wordt verstaan onder:
1° LEZ-decreet: het Vlaamse decreet betreffende de lage-emissiezones van 27 november 2015 en latere wijzigingen van dit decreet.
2° LEZ-besluit: het besluit van de Vlaamse regering betreffende lage-emissiezones van 26 februari 2016 en latere wijzigingen van dit besluit.
3° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, vermeld in artikel 37, §19, van de wet betreffende de verplichte verzekering voor geneeskundige zorgen en uitkeringen, gecoördineerd op 14 juli 1994.
4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar. De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
5° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien. Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
6° LEZ-toezichthouder: de persoon zoals gedefinieerd in artikel 2 van het LEZ-decreet.
7° LEZ-beheerder: de entiteit waaraan de stad Antwerpen bepaalde taken zoals voorzien in artikel 11 van het LEZ-decreet toevertrouwd heeft.
8° LEZ-databank: de databank zoals bedoeld in artikel 5 van het LEZ-decreet die beheerd wordt door een door de Vlaamse regering aangeduide gemachtigde dienst.
9° Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M zoals bedoeld en gedefinieerd in het LEZ-besluit.
10° Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N zoals bedoeld en gedefinieerd in het LEZ-besluit.
11° Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T zoals bedoeld en gedefinieerd in het LEZ-besluit.
12° Beveiligde zending: een zending zoals bedoeld in artikel 2 van het LEZ-decreet.
13° Ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar) én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
```

### antwerp-lez-regulation-2023-12-18 p-8af25e6e1ed296fa68da9646 (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9, lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
Artikel 1.4.Termijnen
```

### antwerp-lez-regulation-2023-12-18 p-1e7333672c742ae3fcd4f38e (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9)

```text
Artikel 7.3. Onmiddellijke inning en consignatie
De stad past de onmiddellijke inning zoals voorzien in artikel 10, §9 van het LEZ-decreet en in artikel 7 van het LEZ-besluit en de consignatieregeling zoals voorzien in artikel 10, §10 van het LEZ-decreet toe. In overeenstemming met artikel 11, 2° van het LEZ-decreet worden deze taken toevertrouwd aan de LEZ-beheerder. De onmiddellijke inning en consignatie worden uitgevoerd in naam en voor rekening van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-556edeecefc82a40fa114d26 (cited by lk-930c1f07-587e-4bb0-bc29-66f785d041d9)

```text
Artikel 7.4 Calamiteiten en bijzondere omstandigheden
Indien er zich calamiteiten of bijzondere omstandigheden voordoen en er ten gevolge hiervan niet-toegelaten voertuigen de lage-emissiezone betreden, zullen deze geen administratieve geldboete verschuldigd zijn. De calamiteiten en bijzondere omstandigheden die beschouwd kunnen worden in de zin van dit artikel zijn:
een operationele coördinatie of een administratieve fase die in het kader van het Koninklijk Besluit van 16 februari 2006 betreffende de nood- en interventieplannen afgekondigd wordt;
een gemeentelijke, provinciale of federale inzetoefening die in het kader van hetzelfde Koninklijk Besluit op het grondgebied van de stad Antwerpen binnen de lage-emissiezone doorgaat en in de gemeentelijke veiligheidscel afgesproken werd;
een monodisciplinair noodplan van een discipline dat conform hetzelfde Koninklijk Besluit geactiveerd wordt en waarvoor voertuigen zich binnen het kader van het afgekondigde noodplan in de lage-emissiezone moeten begeven;
een verkeersgeleiding of wegomleiding die door politie of wegbeheerder wordt opgelegd en waardoor doorgaand verkeer van buiten de lage-emissiezone verplicht afgeleid wordt via de lage-emissiezone;
een evenement waarbij niet-toegelaten voertuigen zich onder begeleiding van de politie doorheen de lage-emissiezone verplaatsen;
een pandemie waarbij niet-toegelaten voertuigen zich in de LEZ-zone begeven ingevolge een uitdrukkelijke schriftelijke oproep of vordering van de stedelijke, provinciale, Vlaamse of federale overheid of ingevolge een algemene beslissing van de stedelijke overheid om de lage-emissiezone tijdelijk buiten werking te stellen.
De calamiteiten of bijzondere omstandigheden zoals bedoeld in dit artikel worden uiterlijk binnen de week na de dag waarop de gebeurtenis zich voordeed door de verantwoordelijke instantie gemeld aan de LEZ-beheerder en aan de beboetingsambtenaar. Bijkomend wordt naargelang de situatie binnen dezelfde termijn:
de inzet van niet-toegelaten voertuigen in het kader van een noodplan geattesteerd door het hoofd van de discipline die het monodisciplinair noodplan opstartte;
na de activatie van de operationele coördinatie, de fase of de oefening een lijst van de nummerplaten van de niet-toegelaten motorvoertuigen die omwille van de interventie de lage-emissiezone binnenreden door de rampenambtenaar van de stad Antwerpen bezorgd. In het geval van een monodisciplinair plan wordt deze lijst door het disciplinehoofd overgemaakt;
door de politie een lijst bezorgd van de nummerplaten van niet-toegelaten voertuigen die zich in het kader van het evenement onder begeleiding van de politie doorheen de lage-emissiezone verplaatst hebben.
Hoofdstuk 8. Inwerkingtreding reglement en overgangsbepalingen
Het reglement, zoals vastgesteld door het gemeenteraadsbesluit van 27 juni 2016, trad in werking op 1 oktober 2016, met uitzondering van hoofdstuk 7. Hoofdstuk 7 trad in werking op 1 februari 2017.
De wijziging van artikel 7.4, zoals vastgesteld door het gemeenteraadsbesluit van 26 juni 2017, trad in werking 5 dagen na publicatie van het gemeenteraadsbesluit.
De wijzigingen, zoals vastgesteld door het gemeenteraadsbesluit van 24 juni 2019, traden in werking op 1 september 2019.
De wijzigingen, zoals vastgesteld door het gemeenteraadsbesluit van 21 oktober 2019, traden in werking op 1 januari 2020.
De wijzigingen, zoals vastgesteld door de gemeenteraad in april 2021, traden in werking op 1 juni 2021.
De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024.
```

### antwerp-lez-regulation-2023-12-18 p-0939a7c89af2812a376ea3dd (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9)

```text
§1. Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een geldigheidsduur van een week, een maand, vier maanden of een jaar.
```

### antwerp-lez-regulation-2023-12-18 p-8db8190a6341970ad632f4d4 (cited by lk-930c1f07-587e-4bb0-bc29-66f785d041d9)

```text
§2. De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder. De ingangs- en einddatum van de LEZ-toelating worden vermeld in de definitieve goedkeuring. De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement.
Bijvoorbeeld: op 5 september 2025 wordt voor een dieselvoertuig Euro 4 een LEZ-toelating met een looptijd van 4 maanden aangevraagd. Deze LEZ-toelating zal als einddatum 31 december 2025 hebben aangezien vanaf 1 januari 2026 voor een LEZ-toelating minimum Euro 5 vereist is.
```

### antwerp-lez-regulation-2023-12-18 p-481d1d85147663c1ad2c4a30 (context by lk-930c1f07-587e-4bb0-bc29-66f785d041d9)

```text
§3. De verleende LEZ-toelating is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### brussels-lez-decree-2018 p-90ee082d2bb9e46366e49dfa (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018 p-ed6ab233811665d8f3de93d4 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018 p-2ca86ec131eef202410f4b89 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018 p-5bb6753fe4da9e289f0929dc (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 19.Er worden gedoogperiodes ingevoerd, zoals bedoeld in artikel 3.4.1/1 � 2, van het Wetboek.
Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.
Deze periode bedraagt drie maanden.
----------
(1)<BESL 2022-06-30/02, art. 10, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Overgangsperiode
```

### brussels-lez-decree-2018 p-be047b4948f84d28857e77de (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 20.Voor de voertuigen die zijn uitgesloten, in uitvoering van artikel 5 van dit besluit, vanaf het jaar 2018 in de lage-emissiezone, wordt de overgangsperiode, zoals voorzien in artikel 3.4.1/1 � 3 van het Wetboek, bepaald op 9 maanden te tellen vanaf 1 januari 2018.
[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 � 3 van het Wetboek een overgangsperiode van 3 maanden voorzien.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, � 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2.
[1 ...]1
Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen.
----------
(1)<BESL 2021-09-22/07, art. 2, 007; Inwerkingtreding : 14-10-2021>
(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>
Afdeling 3. - Dagpas
```

### brussels-lez-decree-2018 p-d69054d5736271127fb7a237 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 21. De minister die belast is met financi�n bepaalt de datum van inwerkingtreding van artikel 6 van dit besluit.
Afdeling 4. - Inwerkingtreding
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6824bbe639d1df3c541d2474 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 19.Er worden gedoogperiodes ingevoerd, zoals bedoeld in artikel 3.4.1/1 § 2, van het Wetboek.
Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.
Deze periode bedraagt drie maanden.
----------
(1)<BESL 2022-06-30/02, art. 10, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Overgangsperiode
```

### brussels-lez-decree-2018-consolidated-2026-11 p-550b20685396844a876f436d (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 20.Voor de voertuigen die zijn uitgesloten, in uitvoering van artikel 5 van dit besluit, vanaf het jaar 2018 in de lage-emissiezone, wordt de overgangsperiode, zoals voorzien in artikel 3.4.1/1 § 3 van het Wetboek, bepaald op 9 maanden te tellen vanaf 1 januari 2018.
[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2.
[1 ...]1
Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen.
----------
(1)<BESL 2021-09-22/07, art. 2, 007; Inwerkingtreding : 14-10-2021>
(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>
Afdeling 3. - Dagpas
```

### brussels-lez-decree-2018-consolidated-2026-11 p-059115d72cf63d9696d7f169 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 21. De minister die belast is met financiën bepaalt de datum van inwerkingtreding van artikel 6 van dit besluit.
Afdeling 4. - Inwerkingtreding
```

### brussels-lez-decree-2018 p-1993de7e9c4ea9f6a5bc17af (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1�, 2�, 4�, 5�, 7� en 8� van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3� en 6� worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, � 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt ��nmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt ge�llustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de re�le werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comit� van klimaatexperts dat is opgericht bij artikel 1.5.1, � 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comit� van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-lez-decree-2018-consolidated-2026-11 p-0201175b6ba69f80658a85c4 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1°, 2°, 4°, 5°, 7° en 8° van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3° en 6° worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, § 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt éénmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt geïllustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de reële werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comité van klimaatexperts dat is opgericht bij artikel 1.5.1, § 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comité van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-air-climate-energy-code-2013 p-1477b75a5bf145cb2606f0dc (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1.Voor elke ton kooldioxide-equivalent die een installatie uitstoot en waarvoor de exploitant geen emissierechten heeft ingeleverd, bedraagt de boete, ten laste van de exploitant, 100 euro.
[2 Voor elke ton uitgestoten kooldioxide waarvoor de gereglementeerde entiteit geen emissierechten heeft ingeleverd, uiterlijk op 30 september van elk jaar, overeenkomstig artikel 3.3.16/10, bedraagt de boete, ten laste van de gereglementeerde entiteit, 100 euro.]2
[2 Deze bedragen worden]2 op 1 januari van elk jaar aangepast aan het [1 Europese]1 indexcijfer der consumptieprijzen [1 ...]1 van de maand december die eraan voorafgaat.
De betaling van de boete op de overtollige emissies ontheft de exploitant [2 of de gereglementeerde entiteit]2 niet van de verplichting, bij de inlevering van de emissierechten die overeenstemmen met het volgende kalenderjaar, een hoeveelheid emissierechten in te leveren die gelijk is aan deze overtollige emissies.
----------
(1)<ORD 2015-12-18/51, art. 15, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2025-02-13/04, art. 36, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-81a1b3e07d000963097c155b (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1/1. [1 § 1. Een administratieve boete wordt opgelegd voor elke inbreuk op de artikelen 3.2.16 tot en met 3.2.27 en de uitvoeringsbesluiten ervan.
Na afloop van de overgangsperiode, bedraagt de boete 350 euro.
§ 2. Gedoogperiode
In afwijking van § 1, mag de Regering gedoogperiodes inlassen. Tijdens deze ononderbroken periodes, wordt er geen administratieve boete opgelegd voor elke inbreuk begaan met hetzelfde voertuig.
Het instellen van een beroep schorst deze gedoogperiode niet.
§ 3. Overgangsperiode
De Regering kan, in afwijking van § 1, voorzien in overgangsperiodes voor de toepassing. Tijdens deze ononderbroken periodes aan het begin van elke nieuwe fase van de lage-emissiezone, wordt voor geen enkele begane overtreding een administratieve boete opgelegd.
Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete.
§ 4. De personen die betaling verschuldigd zijn, zijn gehouden om, mondeling of schriftelijk, op verzoek van de op basis van de wetgeving betreffende de lage-emissiezones in het Brussels Hoofdstedelijk Gewest betrokken ambtenaren, alle inlichtingen te verstrekken die aan hen gevraagd worden, om de precieze inning te controleren van de bedragen vermeld in § 1, te hunner laste of ten laste van derden. Elke weigering tot het verstrekken van inlichtingen en elke onjuiste of onvolledige mededeling van inlichtingen leidt tot een administratieve boete van 25 euro.
Deze inlichtingen dienen verstrekt te worden binnen de maand na het verzoek om inlichtingen of onmiddellijk in het geval van een controle op de openbare weg. Het niet-naleven van deze verplichting leidt tot een administratieve boete van 25 euro.
Elke onjuiste of onvolledig informatie verstrekt tijdens een registratie met betrekking tot de lage-emissiezone(s) geeft desgevallend aanleiding tot een administratieve boete van 25 euro.
§ 5. In afwijking van artikel 3.4.2, zijn de modaliteiten voor de boete- en de beroepsprocedures deze die bepaald worden in de artikelen 3.2.16 tot en met 3.2.27 en in dit artikel.
§ 6. Het niet-naleven van de verplichting tot registratie voor de toegang tot de lage-emissiezone(s) leidt tot een administratieve boete van 150 euro buiten de overgangsperiodes.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 15, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-d13143edbf86ea94470ccf25 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.2.Onder voorbehoud van het tweede lid, zijn de procedureregels voor het opleggen van boetes en het instellen van beroep die welke zijn vastgelegd door [1 [3 de artikelen 45, leden 1, 2, 4 en 6, 47, 49, 50, 51, 52, 53 et 54]3 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1.
In afwijking van artikel [1 45, vijfde lid, van het Wetboek voor de inspectie, de preventie, de bestraffing van misdrijven en voor de milieuaansprakelijkheid]1, worden de ontvangsten gestort in het Klimaatfonds bedoeld in artikel 4.1.4 van onderhavig Wetboek en de beslissing om een administratieve boete op te leggen wordt niet aan de Procureur des Konings meegedeeld.
----------
(1)<ORD 2014-05-08/54, art. 152, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2018-07-23/10, art. 33, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2022-12-15/26, art. 7, 016; Inwerkingtreding : 01-06-2023>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c92ddc9bf5e3fe842256af00 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 4.§ 1 In uitvoering van artikel 3.2.16 van het Wetboek wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement "Brussel-Hoofdstad" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als "de Ring" in het Brussels Hoofdstedelijk Gewest.
§ 2 De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone.
§ 3 Zonder afbreuk te doen aan artikel 5, is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt.
----------
(1)<BESL 2018-09-27/04, art. 2, 002; Inwerkingtreding : 20-10-2018>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-3929148ea663350266c4f04d (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 5.[1 § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de emissies van luchtverontreinigende stoffen van de gemotoriseerde voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor:
1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2018 tot en met 31 december 2018,:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II of 2;
2) de voertuigen met een benzine- of aardgasmotor;
b) vanaf 1 januari 2019 tot en met 31 december 2019:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
c) vanaf 1 januari 2020 tot en met 31 december 2021:
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
d) vanaf 1 januari 2022 tot en met 31 december 2024:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V of 5, 5a of 5b;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:
Categorieën van voertuigen/
Catégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036
M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### flemish-energy-decree-2009 p-29b0d3c668ddc8c562597b08 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume en 10 euro per m3 beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat.
```

### flemish-energy-decree-2009 p-3a5dd6497585204cfd8687e7 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 2. In afwijking van § 1 zal het VEKA indien uit de EPB-aangifte blijkt dat zowel aan de EPB-eisen, vermeld in artikel 11.1.1, § 1, als de EPB-eisen, vermeld in § 1/1, niet is voldaan, de sancties, vermeld in § 1, eerste lid, 1°, wat betreft het K-peil, en § 1, eerste lid, 2° en 15°, enkel opleggen wanneer de gemeente niet binnen één jaar na het indienen van de EPB-aangifte is overgegaan tot het sanctioneren van de aangifteplichtige op grond van artikel 13.6.1, § 1. Deze sanctie wordt door het VEKA vermeerderd met de sanctie, vermeld in artikel 13.6.1, § 1, eerste lid. De maximale boete bedraagt 25 euro per m3 nieuw gecreëerd beschermd volume.
```

### flemish-energy-decree-2009 p-74bb3e2d66fbee3a79abea19 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
In afwijking van artikel 4.5.1, §2, zevende lid, vervalt de beslissing tot toelating van een directe lijn of een directe leiding die op grond van artikel 4.5.1, §2, is verleend voor de datum van de inwerkingtreding van dit artikel, vijf jaar na de datum van de inwerkingtreding van dit artikel, bij gebrek aan indienststelling van de directe lijn of directe leiding.
```

### flemish-energy-decree-2009 p-aad2c1df57432837384dfe55 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De Vlaamse Regering bepaalt de nadere regels tot vaststelling van de vorm en de inhoud van het technisch EPB-dossier, de EPB-conceptnota, de voorafberekening, de startverklaring, de haalbaarheidsstudie de EPB-aangifte, de bijbehorende plannen en bijlagen. De Vlaamse Regering bepaalt de nadere regels voor het indienen van het technisch EPB-dossier, de EPB-conceptnota, de voorafberekening, de startverklaring, de haalbaarheidsstudie en de EPB-aangifte.
```

### flemish-energy-decree-2009 p-cb757de971148096687e75a3 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
...
```

### flemish-energy-decree-2009 p-b3549412069ae78f9b9f39a3 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De inkomsten die voortvloeien uit de opbrengst van de administratieve geldboetes, vermeld in dit decreet, worden rechtstreeks toegewezen aan het Energiefonds, vermeld in artikel 3.2.1.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### be-2017011332-gazette-article p-fddd0e1e06755a6c94d60b39 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 8. Aan artikel 10.1.5, eerste lid, van hetzelfde decreet worden de woorden "en aannemers van daarmee verband houdende energiediensten" toegevoegd.
```

### be-2017011332-gazette-article p-7290577e856361081e169ea1 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 9. In artikel 11.1.1 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1 wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.";
2° paragraaf 1/1 wordt opgeheven.
```

### be-2017011332-gazette-article p-cbb577a735b8a7206aac3a64 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 10. In artikel 11.1.4, eerste lid, van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, wordt punt 5° vervangen door wat volgt:
"5° voor industriegebouwen of werkplaatsen;".
```

### be-2017011332-gazette-article p-6e5e0bfd337523bdb9d1e723 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 25. In artikel 13.4.8, § 1, eerste en tweede lid, en § 3, derde lid, van hetzelfde decreet wordt het woord "brief" telkens vervangen door het woord "zending".
```

### be-2017011332-gazette-article p-61b8dbdc8b4a93c6aa994ba0 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 26. In titel XIII van hetzelfde decreet wordt hoofdstuk VI, dat bestaat uit artikel 13.6.1, opgeheven.
```

### be-2017011332-gazette-article p-0eb3db9114c1e07366b4e30d (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 27. In artikel 13.7.1 van hetzelfde decreet, ingevoegd bij het decreet van 18 november 2011 en gewijzigd bij het decreet van 14 februari 2014, wordt het tweede lid opgeheven.
```

### be-2017011332-gazette-article p-62092dc30607b4485fdc9a23 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Abol,vaststelling de bij controle vastgestelde waarde van de equivalente boloppervlakte van de betreffende bestemming, in m².
5° in punt 3 wordt in de tabel de volgende zin toegevoegd:
"- Het S-peil (kWh/m²) wordt afgerond tot op twee cijfers na de komma.".
HOOFDSTUK 3. - Slotbepalingen
```

### be-2017011332-gazette-article p-d585148ae49f7f284f987a81 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 31. Dit decreet treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 15, dat in werking treedt op de eerste dag van de vierde maand die volgt op de maand van de bekendmaking van dit decreet in het Belgisch Staatsblad.
```

### be-2017011332-gazette-article p-d4d2ef7d8d477e7d7e42c63b (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 32. Artikel 11.1.9, § 2, van het Energiedecreet van 8 mei 2009 zoals van kracht vóór de inwerkingtreding van artikel 15, blijft van toepassing op de dossiers waarvan de authentieke akte werd verleden voor de datum van inwerkingtreding van artikel 15 van dit decreet.
Kondigen dit decreet af, bevelen dat het in het Belgisch Staatsblad zal worden bekendgemaakt.
Brussel, 17 februari 2017.
De minister-president van de Vlaamse Regering,
G. BOURGEOIS
De Vlaamse minister van Begroting, Financiën en Energie,
B. TOMMELEIN
_______
Nota
Zitting 2016-2017
Documenten - Ontwerp van decreet : 966 - Nr. 1
Verslag : 966 - Nr. 2
Tekst aangenomen door de plenaire vergadering : 966 - Nr. 3
Handelingen - Bespreking en aanneming: Vergadering van 8 februari 2017.
```

### be-2017011332-gazette-article p-eb735dff3d0219c2414ba433 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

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
Belgisch Staatsblad
Inhoudstafel van 30 maart 2017
Numac : 2017011332
2017011332
```

### be-2017011332-gazette-article p-b1f22e851910b1ac07d54643 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Vlaamse overheid
17 FEBRUARI 2017 - Decreet houdende wijziging van het Energiedecreet van 8 mei 2009, wat betreft de energieprestaties van gebouwen
Het VLAAMS PARLEMENT heeft aangenomen en Wij, REGERING, bekrachtigen hetgeen volgt :
Decreet houdende wijziging van het Energiedecreet van 8 mei 2009, wat betreft de energieprestaties van gebouwen
HOOFDSTUK 1. - Algemene bepalingen
```

### be-2017011332-gazette-article p-41745aef9bd2feff3053d168 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 21. In artikel 13.4.5 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden tussen de woorden "een startverklaring" en de woorden "niet voldoet" de woorden "of een voorafberekening" ingevoegd;
2° in paragraaf 3, eerste lid, worden tussen de woorden "een startverklaring" en de woorden "laattijdig of helemaal niet" de woorden "of een voorafberekening" ingevoegd;
3° in paragraaf 4, tweede lid, worden tussen de woorden "nieuw gecreëerd beschermd volume" en de woorden "Het Vlaams" de woorden "of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume" ingevoegd;
4° in paragraaf 5, tweede lid, worden tussen de woorden "nieuw gecreëerd beschermd volume" en de woorden "Het Vlaams" de woorden "of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume" ingevoegd.
```

### be-2017011332-gazette-article p-4f9ca1989185ff075b43f210 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 22. In artikel 13.4.6 van hetzelfde decreet, gewijzigd bij het decreet van 25 april 2014, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, eerste lid, wordt een punt 15° toegevoegd, dat luidt als volgt:
"15° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet.";
2° in paragraaf 1, derde lid, worden de woorden "verbouwd beschermd volume" vervangen door de woorden "beschermd volume dat gerenoveerd wordt of een functiewijziging ondergaat";
3° in paragraaf 2 wordt de zinsnede "en § 1, eerste lid, 2° " vervangen door de zinsnede "en § 1, eerste lid, 2° en 15° ".
```

### be-2017011332-gazette-article p-a6f301e2475006272a87643e (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Art. 23. In artikel 13.4.7, § 1, van hetzelfde decreet, vervangen bij het decreet van 18 december 2011 en gewijzigd bij de decreten van 21 december 2012 en 14 maart 2014, worden de volgende wijzigingen aangebracht:
1° aan het eerste lid worden een punt 21° en 22° toegevoegd, die luiden als volgt:
"21° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;
22° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden.";
2° het tweede lid wordt vervangen door wat volgt:
"Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°. ";
3° het derde lid wordt vervangen door wat volgt:
"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°. ";
4° tussen het achtste en het negende lid wordt een nieuw lid ingevoegd, dat luidt als volgt:
"Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°. ";
5° het bestaande negende lid, dat het tiende lid wordt, wordt vervangen door wat volgt:
"De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro.";
6° in paragraaf 5, tweede lid, worden de woorden "tweede lid" vervangen door de zinsnede "eerste lid, in fine".
```

### flemish-energy-decree-2009 p-ee8bcc74ff7873c4df4fdd11 (context by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
Het is verboden om een stookolieketel te plaatsen in zowel residentiële als niet-residentiële gebouwen waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot nieuwbouw of de ingrijpende energetische renovatie wordt aangevraagd vanaf 1 januari 2022.
Met behoud van de toepassing van het eerste lid mag bij bestaande residentiële gebouwen en bij niet-residentiële gebouwen vanaf 1 januari 2022 alleen nog een stookolieketel of een ketellichaam worden vervangen door een andere stookolieketel of een ander ketellichaam, of een andere verwarmingstechnologie dan een stookolieketel worden vervangen door een stookolieketel, als er ter hoogte van het gebouw geen aardgasnet in de straat beschikbaar is of als het gebouw niet door een onderboring op de aardgasleiding aan de overkant van de straat kan worden aangesloten.
```

### flemish-energy-decree-2009 p-fb6a1a2525d03ee23247fc14 (cited by lk-b9ab44fa-4a51-4b0d-9790-adfd8ae4279a)

```text
§1. Als uit de EPB-aangifte blijkt dat de EPB-eisen vermeld in artikel 11.1.1, § 1, niet werden gerespecteerd, legt het VEKA, tot vijf jaar na de indiening van de EPB-aangifte, de aangifteplichtige een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in 1.1.1 en 1.1.2 van de bijlage bij dit decreet;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in 1.2 van de bijlage bij dit decreet;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in 1.3 van de bijlage bij dit decreet;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 1.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 1.5 van de bijlage, die bij dit decreet is gevoegd;
6° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 1.7.1 van de bijlage bij dit decreet;
7° 15 euro per afwijking van 1 m2 op het systeemrendement van elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 1.7.2 van de bijlage bij dit decreet;
8° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 1.7.3 van de bijlage bij dit decreet;
9° 75 cent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 1.7.4 van de bijlage bij dit decreet;
10° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 1.7.5 van de bijlage bij dit decreet;
11° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 1.7.6 van de bijlage bij dit decreet;
12° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 1°, van de bijlage bij dit decreet;
13° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 1.7.7, 2°, van de bijlage bij dit decreet;
14° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 1.7.8 van de bijlage bij dit decreet;
15° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 1.7.9 van de bijlage bij dit decreet;
16° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en systemen met andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 1.7.10 van de bijlage bij dit decreet;
17° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 1.8 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 1.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### antwerp-lez-regulation-2023-12-18 p-b4f5487d786496df1bbb203f (context by lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§5. Volgende motorvoertuigen met benzinemotor komen vanaf 1 januari 2031 tot en met 31 december 2034 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N en waarvan de motor voldoet aan Euronorm 5 of V.
Volgende motorvoertuigen met benzinemotor komen vanaf 1 januari 2035 in aanmerking voor een LEZ-toelating:
1° de motorvoertuigen die vallen onder de categorie M of N en waarvan de motor voldoet aan Euronorm 6 of VI.
```

### flemish-lez-government-decree-2016 p-b2f13618310c782b7103aa1e (context by lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§ 2. De registratie moet plaatsvinden uiterlijk de dag nadat het voertuig de LEZ heeft betreden. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie
```

### flemish-lez-government-decree-2016 p-875dde69904fed4a8a2a2d9b (cited by lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2016 p-15e4740546e5c1f9ca6237d2 (context by lk-bf26c826-f563-4391-bec1-8a9a22fab90f)

```text
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, §2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.
```

