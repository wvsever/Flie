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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at c0fdfd88025fbf577b9762dabbe8a20a20ae39e8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at c0fdfd88025fbf577b9762dabbe8a20a20ae39e8"
 }
]
```

## lk-040d4d58-22ac-4335-873c-34bc51bd28d6

- inputSha256: `d0127167af02b39e534288409e867a37fe53e0f630e8ac33404aae4b54d939c5`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-040d4d58-22ac-4335-873c-34bc51bd28d6","kind":"exception","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 6 in its 2022 wording): no premiums of arts. 6.4.1/1 and 6.4.1/1/1 for housing companies for homes within their statutory tasks","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021."}],"actor":{"text":"Housing companies (woonmaatschappijen).","evidenceIds":["e1"]},"action":{"text":"Do not receive the premiums of arts. 6.4.1/1 and 6.4.1/1/1 for dwellings, housing units and residential buildings that are the object of their tasks under art. 4.40 of the Flemish Housing Code of 2021.","evidenceIds":["e1"]},"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","Art. 4.40 of the Flemish Housing Code was not read. Whether later versions of the Energy Decision keep § 6 was not checked.","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the exclusion of housing companies.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the exclusion of housing companies."}]}
```

## lk-23a00113-f891-4c73-933b-2ae63fbbcf64

- inputSha256: `fd89d038878e70f3967cdab632cf97b133127ef51713021794ac0a23e695ed49`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-energy-decree-2010/p-e27e703488a684083de6f732 (context), flemish-energy-decree-2010/p-3f251584f34cf0615c8f2f3f (cited), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23a00113-f891-4c73-933b-2ae63fbbcf64","kind":"threshold","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 2 in its 2022 wording): building at least 15 years old for arts. 6.4.1/1 and 6.4.1/5; grid connection before 2014 or a permit older than five years for arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1; no rebuild","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-3f251584f34cf0615c8f2f3f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:\n1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Receives the premium only for a building that meets the condition for that premium.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Premiums of arts. 6.4.1/1 and 6.4.1/5: the building is at least 15 years old on the application date, checked by the date of connection to the electricity distribution grid or the most recent data of the FPS Finance; in a dispute the older of the two dates counts.","evidenceIds":["e1"]},{"text":"A rebuild does not qualify for the premiums of arts. 6.4.1/1, 6.4.1/1/4 and 6.4.1/5.","evidenceIds":["e2"]},{"text":"Premiums of arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1: the building was connected to the electricity distribution grid before 1 January 2014, or the planning permit was granted more than five years before the date of the final invoice, the building meets the EPB requirements that apply to it and the EPB declaration was filed in time.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"This is the wording as replaced in 2022. A later version of art. 6.4.1/6 has another age rule: the archived Energy Decision (version from 1 July 2025) requires, for the premiums of arts. 6.4.1/1 and 6.4.1/5, a building connected to the grid or first used before 1 January 2006. From which date the 15-year rule stopped applying is not established here.","evidenceIds":["e1","e6"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","In the archived Energy Decision (version from 1 July 2025) the second condition for arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1 accepts an EPB fine below EUR 250 instead of naming the EPB declaration. The rebuild exclusion reads the same.","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the conditions on the building.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the conditions on the building."}]}
```

## lk-6151b72a-c291-41ba-99b0-febad2804ce7

- inputSha256: `1c5380e9d22e8b3ee4898b3c4b3540b6a5e8123d08cb75bf699e5e55ba064c57`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-decree-2010/p-5f2f75c60ef4b257fa83f0a1 (context), flemish-energy-decree-2010/p-00af2ccf78e3347a516ed916 (cited), flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6151b72a-c291-41ba-99b0-febad2804ce7","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 22 (Energy Decision art. 6.4.1/5/2, § 1): premium of at most 20,000 euro and 40% of the eligible costs for energy-efficient indoor lighting by a contractor in non-residential buildings at least 15 years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-00af2ccf78e3347a516ed916","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-edceb24f1bbd94dae9296874","quote":"§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for the energy-efficient adaptation of indoor lighting carried out by a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is connected to the electricity distribution grid and at least 15 years old on the application date.","evidenceIds":["e3"]},{"text":"The minister sets the amount of the premium from the technical performance and the installed power.","evidenceIds":["e4"]},{"text":"The premium is paid only for invoices dated in the 24 months before the application was filed.","evidenceIds":["e10"]}],"exceptions":[{"text":"No premium goes to a customer in a target group for which the Flemish Government has definitively approved an energy policy agreement that the customer has not signed or does not respect.","evidenceIds":["e11"]}],"timing":[{"text":"In the archived Energy Decision § 1 still reads this way in the version from 1 January to 31 December 2026. It is repealed from 1 January 2027 (decree of 29 May 2026, art. 17); applications made before that date keep the earlier text (art. 66).","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"At most EUR 20,000, and always at most 40% of the eligible investment costs excluding VAT.","evidenceIds":["e2","e9"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The ministerial rules on technical requirements and amounts were not read.","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the indoor lighting premium (§ 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the indoor lighting premium (§ 1)."}]}
```

## lk-676edbe6-cd0f-418c-8688-1902333a20ba

- inputSha256: `8d64dc9107290b40ff211158cbacfd2465b84f22eb0c165b1f192e1782deba96`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-028db72101fd64b00df505dc (context), flemish-single-desk-premiums-decree-2022-02-04/p-f2bc968ac6351988d572301e (cited), flemish-single-desk-premiums-decree-2022-02-04/p-b9cd39c7cb6bbdc5f7bddb17 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-c0daac3fe1c0bba65b42e340 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-d138e31253dc5e1ef661247a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-676edbe6-cd0f-418c-8688-1902333a20ba","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 10 (Energy Decision art. 6.4.1/1/1 in its 2022 wording): premiums for solar collectors, heat pumps and heat-pump boilers placed by a contractor in dwellings, capped at 40% of eligible costs excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"een premie van 550 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste geothermische warmtepomp"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 2250 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:\ncriterium premie"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-b9cd39c7cb6bbdc5f7bddb17","quote":"premieaanvragen tot en met 31 december 2025 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020."}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"May receive a premium for a solar thermal collector system for hot water, a geothermal, air-water or air-air heat pump, or a heat-pump boiler, newly placed by a contractor.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The works concern existing dwellings and residential buildings, or other buildings wholly or partly converted into them, in the Flemish Region.","evidenceIds":["e1"]},{"text":"A heat-pump boiler is used only for producing domestic hot water and has a control that raises the water temperature on an external signal, so that heat can be stored. That control is not required for investments with final invoices up to 31 December 2020.","evidenceIds":["e12","e14"]}],"exceptions":[{"text":"Premiums for a solar thermal collector system and for a heat-pump boiler cannot be combined. Premiums for a geothermal heat pump, an air-water heat pump and a heat-pump boiler can be combined only if the heat-pump boiler is placed before the heat pump.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Solar thermal collectors: EUR 550 per m² of aperture, at most EUR 2,750 per dwelling and 40% of the eligible costs excluding VAT.","evidenceIds":["e2"]},{"text":"Basic amounts per dwelling: geothermal heat pump EUR 4,000, air-water heat pump EUR 2,250, air-air heat pump EUR 300, each capped at 40% of the eligible costs excluding VAT.","evidenceIds":["e9","e10","e11"]},{"text":"Heat-pump boiler: EUR 300, capped at 40% of the eligible costs excluding VAT, for premium applications up to 31 December 2025 (basic amount).","evidenceIds":["e13"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Higher amounts for the exclusive night tariff, for replacing electric resistance heating or an area without a gas grid, and for residents and landlords who meet the housing-code criteria (50% ceiling) are in the cited passages but not stated in full. Hybrid heat pumps were added by art. 11. Lower air-water amounts applied to final invoices up to 31 December 2021.","Checked on 10 December 2026 against the saved texts: in the Energy Decision as archived (flemish-energy-decree-2010), art. 6.4.1/1/1 (version from 1 January 2026) sets its amounts by request date, the solar-collector premium only for requests before 1 July 2025 and some heat-pump rows up to 31 December 2027. The rule that solar-collector and heat-pump-boiler premiums cannot be combined is still there.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only solar collectors, heat pumps and heat-pump boilers (art. 10; art. 6.4.1/1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e1"],"note":"Atomic successor: solar collectors, heat pumps and heat-pump boilers (art. 10; art. 6.4.1/1/1)."}]}
```

## lk-718fea07-0cac-4ef0-92d0-582f1ce95273

- inputSha256: `9b79e1ee3d259053d762e3141ddc4a5a0ee7355315b9b5570c927b7c4c89bd34`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (context), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a6b82fa335a36bfda09cac26 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-718fea07-0cac-4ef0-92d0-582f1ce95273","kind":"obligation","title":"Brussels low-emission zone: vehicles with a foreign number plate must be registered with Brussels Taxation before they enter the zone (COBRACE art. 3.2.16, § 3; decree of 25 January 2018, art. 9)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s)."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>\n(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"Whoever brings into the zone a vehicle that is not in the Belgian vehicle register, such as a foreign-registered van of a subcontractor. The text does not name the person who must register.","evidenceIds":["e1","e3"]},"action":{"text":"Has the vehicle registered with Brussels Taxation (Brussel Fiscaliteit), on an electronic form, before it drives in the low-emission zone.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The Government can also require registration for certain types of vehicles that it determines (art. 3.2.16, § 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Registration is not required for number plates of countries for which Brussels Taxation has the information needed to check the access criteria. The registration portal names those countries.","evidenceIds":["e6"]}],"timing":[{"text":"Before the vehicle drives in the zone. If the driver could not register beforehand, registration can still be requested until the fifth day after the day on which the vehicle drove in the zone.","evidenceIds":["e4"]},{"text":"A registration is valid for five years, as long as the number plate does not change.","evidenceIds":["e5"]},{"text":"The period for later registration applies in this wording from 26 March 2024, and the first sentence of art. 9 from 1 January 2025.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 §§ 1-3 and 5; this copy predates ruling 174/2025 and still prints § 6 in the annulled wording. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Read in the archived consolidated Dutch text of the Government decree of 25 January 2018. The registration portal and its list of countries were not read. Regularisation during a mobile check and the fine for wrong information are not described here.","The Government's powers to set the zones are recorded in lk-fac9422e-259a-446c-af98-69a7b11d1f73.","Split on 24 December 2026 from lk-5816b11a-212f-4dc1-9fce-b03d1ef44059; this record states only the duty to register vehicles.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5816b11a-212f-4dc1-9fce-b03d1ef44059","evidenceIds":["e1"],"note":"Atomic successor: the duty to register vehicles."}]}
```

## lk-95b02988-c8a1-475e-88b6-16226286b043

- inputSha256: `5864cb2e046bdfac108ede972e54461eb051fb240ea2f63d4e94b3afa5797927`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95b02988-c8a1-475e-88b6-16226286b043","kind":"obligation","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 1 in its 2022 wording): the premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 can be applied for only through the single desk","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket"}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Applies for the premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 only through the single desk of the decree of 4 February 2022.","evidenceIds":["e1"]},"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","In the archived Energy Decision (version from 1 July 2025) § 1 also names art. 6.4.1/1/4.","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the single desk for the application.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the single desk for the application."}]}
```

## lk-ac1f7adc-23b8-4030-bc88-006026a6590b

- inputSha256: `8b62a3963fd6b57137e23187a7a78c784d477793a29e8c13cffd419fbaf4599f`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1dfd44d16140fb54ded6604c (context), brussels-air-climate-energy-code-2013/p-8c0ccfba0629ed69f254b5a4 (cited), brussels-air-climate-energy-code-2013/p-6b351b6cae18f3f71ec40ac3 (context), brussels-air-climate-energy-code-2013/p-66b43cfa6486f437b0e49556 (cited), brussels-air-climate-energy-code-2013/p-cf5f118747aba3091f0a8aa2 (context), brussels-air-climate-energy-code-2013-fr/p-1f595977dc6adebd2ba29f12 (context), brussels-air-climate-energy-code-2013-fr/p-59c84c14522281fe9d5f0686 (cited), brussels-air-climate-energy-code-2013-fr/p-48047466ae034bfd8e6af74d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ac1f7adc-23b8-4030-bc88-006026a6590b","kind":"threshold","title":"COBRACE art. 2.2.3 § 4 (current version): new EPB units meet the 'zero energy' EPB requirements from 31 December 2020 and the zero-emission EPB requirements from 31 December 2029; the government sets the EPB requirements for new, assimilated-to-new, heavily and simply renovated units at least as strict as the cost-optimal level, expressed for energy performance in kWh/m² per year and revised at least every five years; under § 5 Parliament may suspend these obligations for the duration of a force-majeure impossibility found by the government; art. 2.2.4 allows prior derogations where compliance is not feasible","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.\nDe EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen \"zero energieverbruik\".\nVanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8c0ccfba0629ed69f254b5a4","quote":"Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-66b43cfa6486f437b0e49556","quote":"Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet."},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-59c84c14522281fe9d5f0686","quote":"Ces exigences [2 sont au minimum aussi strictes que le niveau de coût optimum]2, lequel est fixé en prenant en considération la durée de vie économique estimée de l'unité PEB ou de l'un de ses éléments."}],"actor":{"text":"Declarants of new EPB units in Brussels and their design teams.","evidenceIds":["e3"]},"action":{"text":"New EPB units must meet the zero-energy EPB requirements now and the zero-emission requirements from 31 December 2029.","evidenceIds":["e3"]},"conditions":[{"text":"The government sets the detailed requirements for each category of works. They are at least as strict as the cost-optimal level, which is established on the estimated economic lifetime of the unit or of one of its elements.","evidenceIds":["e1","e5","e12"]}],"exceptions":[{"text":"§ 5: where the government finds a case of force majeure (unforeseeable and unavoidable obstacle) making compliance with these EPB requirements impossible, it informs Parliament, which may after evaluation suspend the obligations for the duration of the impossibility.","evidenceIds":["e6"]},{"text":"Art. 2.2.4 §§ 1-3: EPB units may obtain a prior full or partial derogation from the EPB requirements where meeting them in part or in full is not technically, functionally or economically feasible. The request goes to the authority that receives the notice of the start of works, before that notice is filed, and concerns the EPB requirements of art. 2.2.3 § 1. Brussels Environment or the permitting authority grants it. It does not release the applicant from the other duties of the Code.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Art. 2.2.4 § 4: for goods protected under the Brussels planning code (BWRO) or on the safeguard list that are being renovated, the issuing authority may derogate in full or in part from the art. 2.2.3 requirements when granting the permit, if full compliance would endanger the preservation of the protected heritage.","evidenceIds":["e11"]}],"timing":[{"text":"Zero energy from 31 December 2020; zero emission from 31 December 2029.","evidenceIds":["e3"]},{"text":"§§ 3-5 as replaced or inserted by the ordinance of 7 March 2024, in force 1 April 2024.","evidenceIds":["e4"]},{"text":"Requirements revised at least every five years.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.3 §§ 1, 2 and 4 (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the equally authentic French text was compared only for the relation to the cost-optimal level in § 1.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Art. 2.2.4 § 2 ties the derogation request to the EPB requirements 'bedoeld in artikel 2.2.3, § 1'. Whether a derogation can also lift the zero-energy and zero-emission targets that § 4 itself sets for new units is not stated and is UNKNOWN. The government's criteria, thresholds and procedure for derogations were not read.","The current version prints § 2 and a replaced § 3 with overlapping text; the copy is ambiguous about which § 2 wording applies today.","What 'zero emission' requires in numbers is defined by the government (art. 2.1.1, 8°/1), not read.","The 'TOEKOMSTIG RECHT' version of this article (same passages) is covered in a separate proposition on renovation targets.","In § 1 the archived Dutch copy lacks the verb ('Deze vereisten [2 ...]2 het kostenoptimaal niveau'). The equally authentic French text is complete ('sont au minimum aussi strictes que'), and the record follows it on this point.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: added the derogations of art. 2.2.4 as exceptions, with their conditions."]}
```

## lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37

- inputSha256: `f501d48a6136bcb07b9016d2f4718e30d1bb99a8fb1262b70707d86595eef5ab`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37","kind":"financial","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 5 in its 2022 wording): application only after the final invoice, invoices of the last 24 months, at least 1000 euro excluding VAT per category, premium never above the invoice amount","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden"}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Applies for the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1 only after the final invoice for the works has been drawn up.","evidenceIds":["e1"]},"timing":[{"text":"Premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 are paid only for invoices dated in the 24 months before the application date.","evidenceIds":["e2"]}],"quantities":[{"text":"A premium is never higher than the invoice amount excluding VAT for the eligible costs.","evidenceIds":["e3"]},{"text":"The eligible investment is at least EUR 1,000 excluding VAT per category of works of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.","evidenceIds":["e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","These rules read the same in the archived Energy Decision (version from 1 July 2025).","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the rules on invoices and amounts.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the rules on invoices and amounts."}]}
```

## lk-fac9422e-259a-446c-af98-69a7b11d1f73

- inputSha256: `54d6e480ba8d3918fdd1a305b7ea682dd23dc33836783ca162bfc49cebecfc04`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fac9422e-259a-446c-af98-69a7b11d1f73","kind":"definition","title":"COBRACE art. 3.2.16, §§ 1, 2 and 5: the Brussels Government sets permanent low-emission zones, restricts access by the pollutant emissions of the vehicle, can define derogations and can introduce paid temporary access","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren."},{"id":"e5","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"1° in paragraaf 2, eerste lid, worden de woorden \", onder voorbehoud van de toepassing van paragraaf 6,\" ingevoegd"},{"id":"e6","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"2° het artikel wordt aangevuld met een paragraaf 6, luidende:"},{"id":"e7","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>"},{"id":"e9","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"The Brussels Government.","evidenceIds":["e1"]},"action":{"text":"Sets one or more permanent low-emission zones in the Brussels-Capital Region to improve air quality, and sets how access is restricted by the pollutant emissions of the motor vehicle, subject to the application of § 6.","evidenceIds":["e1","e2"]},"conditions":[{"text":"§ 2 makes the emission restriction subject to § 6. The ordinance of 17 October 2024 added that reservation and a first § 6, in force 1 January 2025; the ordinance of 21 March 2025 gave § 6 another wording. The Constitutional Court annulled the ordinance of 21 March 2025 (ruling 174/2025 of 11 December 2025). What § 6 says since that annulment is UNKNOWN from the archived sources: no consolidated text after the ruling is archived. § 6 is not presented here as a right of access.","evidenceIds":["e2","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"The Government can define derogations by the nature, type or use of the vehicle, by socio-economic criteria, and for exceptional situations limited in time.","evidenceIds":["e3"]},{"text":"It can introduce a system of temporary access against payment.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 §§ 1-3 and 5; this copy predates ruling 174/2025 and still prints § 6 in the annulled wording. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The access criteria, the day pass and the derogations are in arts. 5 to 8 of the Government decree of 25 January 2018 (archived consolidated text brussels-lez-decree-2018-consolidated-2026-11). They are not restated here.","The annulled wording of § 6 is recorded in lk-6cb3b27c-ba6c-4fd8-96b5-f5f29f975194 and the ruling in lk-33a546b7-bec6-41cf-934f-40b783a71a78.","The duty to register vehicles is recorded in lk-718fea07-0cac-4ef0-92d0-582f1ce95273.","Split on 24 December 2026 from lk-5816b11a-212f-4dc1-9fce-b03d1ef44059; this record states only the government's powers to set and shape the zones.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5816b11a-212f-4dc1-9fce-b03d1ef44059","evidenceIds":["e1"],"note":"Atomic successor: the government's powers to set and shape the zones."}]}
```

## lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250

- inputSha256: `663afb79f01dc30912442e0de4b790ddf8ff5c33ff32d63fa6a87e99a3ed9481`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250","kind":"prohibition","title":"Flemish energy premiums (Energy Decision art. 6.4.1/6, § 3 in its 2022 wording): no new application for the same category of works on the same building for five or ten years; certain works form one category and go in one application","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1"}],"actor":{"text":"The investor who applies for a Flemish energy premium.","evidenceIds":["e3"]},"action":{"text":"Cannot apply again for a premium for the same category of works on the same building during the waiting period.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The works of art. 6.4.1/1, first paragraph, 2°, 3° and 4° count as one category and can be applied for only in one application; the same holds for those of art. 6.4.1/5, first paragraph, 2°, 3° and 4°.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Five years from the application date of a granted premium of art. 6.4.1/1 or 6.4.1/5.","evidenceIds":["e3"]},{"text":"Ten years from the application date of a granted premium of art. 6.4.1/1/1 or 6.4.1/5/1.","evidenceIds":["e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the wording of art. 6.4.1/6 of the Energy Decision as replaced in 2022, not necessarily the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates.","The waiting periods read the same in the archived Energy Decision (version from 1 July 2025).","Split on 24 December 2026 from lk-28fa8957-012d-4d6f-8e85-db22ca80d695; this record states only the waiting periods and the grouping of works.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","evidenceIds":["e1"],"note":"Atomic successor: the waiting periods and the grouping of works."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (cited by lk-040d4d58-22ac-4335-873c-34bc51bd28d6, lk-23a00113-f891-4c73-933b-2ae63fbbcf64, lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-95b02988-c8a1-475e-88b6-16226286b043, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-040d4d58-22ac-4335-873c-34bc51bd28d6, lk-23a00113-f891-4c73-933b-2ae63fbbcf64, lk-6151b72a-c291-41ba-99b0-febad2804ce7, lk-95b02988-c8a1-475e-88b6-16226286b043, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-040d4d58-22ac-4335-873c-34bc51bd28d6, lk-23a00113-f891-4c73-933b-2ae63fbbcf64, lk-95b02988-c8a1-475e-88b6-16226286b043, lk-b1d68f6f-0163-4c33-99bd-2c04c56f3a37, lk-fef3afda-8a2b-4d69-b5a0-f59ae6901250)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-energy-decree-2010 p-e27e703488a684083de6f732 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (cited by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (context by lk-23a00113-f891-4c73-933b-2ae63fbbcf64)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere 
[... 5788 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-decree-2010 p-5f2f75c60ef4b257fa83f0a1 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
...
```

### flemish-energy-decree-2010 p-00af2ccf78e3347a516ed916 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste
van de twee data.
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-028db72101fd64b00df505dc (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
1° de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit elkaar;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-f2bc968ac6351988d572301e (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 10. Artikel 6.4.1/1/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 29 november 2013, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/1/1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 550 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
/ 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 4800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 2250 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 2700 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 4500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
/ 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
```

### flemish-single-desk-premiums-decree-2022-02-04 p-b9cd39c7cb6bbdc5f7bddb17 (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
premieaanvragen tot en met 31 december 2025 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid worden aan bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning en die in het Vlaamse Gewest liggen:
1° een premie van 660 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water. De premie wordt beperkt tot 3300 euro per premiewoning of nieuwe premiewoning en begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
/ 6400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 9600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 3600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 5400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
/ 480 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 720 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning of nieuwe premiewoning voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning of nieuwe premiewoning van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 540 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c0daac3fe1c0bba65b42e340 (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,een lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp.
In afwijking van het eerste lid, 3°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen met eindfactuur tot en met 31 december 2021:
1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 1500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 1800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het derde lid, 1°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen met eindfactuur tot en met 31 december 2021 voor bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021:
1° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 1800 euro begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 3600 euro begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste en vierde lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste en tweede lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-d138e31253dc5e1ef661247a (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 11.[1 In artikel 6.4.1/1/1 van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt een punt 3/1° ingevoegd dat luidt als volgt:
"3/1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
Tot en met 31 december 2021 / 800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 960 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 1600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 / 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 / 1500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 1800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
";
2° in het tweede lid wordt een punt 3/1° ingevoegd dat luidt als volgt:
"3/1° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
Tot en met 31 december 2021 / 960 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 1920 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 / 3200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### brussels-air-climate-energy-code-2013 p-3f280159fd7fe29e7918fafd (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3.2.15.Bij overschrijding van één of meer alarmdrempels, wordt het persbericht gepubliceerd in twee Nederlandstalige kranten en in twee Franstalige kranten die in het Gewest worden verspreid en officieel op radio en televisie aangekondigd op een uur met grote luister- en kijkdichtheid. Dat bericht wordt ook gepubliceerd op de internetsite van [1 Leefmilieu Brussel]1.
Bovendien kan [1 Leefmilieu Brussel]1 de Regering bijkomende informatiemaatregelen voorstellen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 8. - Lage-emissiezones
```

### brussels-air-climate-energy-code-2013 p-6cd7c4fe494b046fb665204e (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3.2.16.[1 § 1. De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren.
§ 2. De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering.
De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd.
De Regering bepaalt de procedure voor de toekenning van de afwijkingen en stelt de statutaire of contractuele ambtenaren aan die deze zullen toekennen.
Onverminderd de registratie zoals bedoeld in § 3, dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ.
De Regering bepaalt de voorwaarden van de registratie.
§ 3. Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s).
De Regering bepaalt de voorwaarden van de registratie.
§ 4. Het plaatsen van verkeerstekens die de lage-emissiezone(s) aangeven, met name de verkeerstekens F117 en F118, bedoeld in artikel 71.2 van de Wegcode, gebeurt overeenkomstig de bepalingen van de ordonnantie van 3 april 2014 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
§ 5. De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren.
De Regering :
1° legt de modaliteiten van dit systeem vast en legt de procedure voor aanvraag, toekenning en betaling van deze tijdelijke toegang tegen betaling vast ;
2° bepaalt desgevallend het bedrag van de retributie die voor deze toegang verschuldigd is.]1
[2 § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2
----------
(1)<ORD 2017-12-07/03, art. 3, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>
(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>
```

### brussels-air-climate-energy-code-2013 p-7777280b50433a5dd41eb87e (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3.2.17.[1 § 1. De uitvoering van de bepalingen van dit hoofdstuk en zijn uitvoeringsbesluiten, met uitzondering van artikel 3.2.27, en van artikel 3.4.1/1, leidt tot de verwerking van persoonsgegevens door de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7), van de AVG, die door de Regering is aangewezen voor de uitvoering van de in artikel 3.2.16 bedoelde taken.
Deze verwerking van persoonsgegevens streeft de volgende doeleinden na:
1° het verlenen van afwijkingen op de door de Regering met toepassing van artikel 3.2.16, § 2, tweede lid, vastgestelde beperkingen van het toegangsrecht;
2° de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3;
3° het verlenen van tijdelijke toegang tegen betaling bepaald door de Regering met toepassing van artikel 3.4.16, § 5;
4° het toezicht op de naleving van de door de Regering krachtens artikel 3.2.16, § 1, vastgestelde beperkingen inzake de toegang tot lage-emissiezones en, in geval van niet-naleving, het bestraffen van de niet-naleving van deze beperkingen overeenkomstig artikel 3.4.1/1;
5° het toezicht op de naleving van de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3, en, in voorkomend geval, het bestraffen van de niet-naleving van deze verplichting overeenkomstig artikel 3.1.1/1, § 6;
6° het uitvoeren van statistische en wetenschappelijke onderzoeken om de effecten van de invoering van de lage-emissiezones op de luchtkwaliteit in het Brussels Hoofdstedelijk Gewest te analyseren.
§ 2. De categorieën van persoonsgegevens waarop de in paragraaf 1 bedoelde verwerking betrekking heeft en de categorieën van betrokkenen op wie deze verwerking betrekking heeft, zijn:
1° met het oog op de toekenning van afwijkingen die door de Regering zijn bepaald in toepassing van artikel 3.2.16, § 2, tweede lid:
a) de identificatiegegevens van de persoon die de afwijkingsaanvraag indient, van de nummerplaathouder van het motorvoertuig waarop de afwijkingsaanvraag betrekking heeft en, in voorkomend geval, de identificatiegegevens van de persoon wiens situatie in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van het identificatienummer van het Rijksregister bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
b) de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp vormt van de afwijkingsaanvraag alsmede, indien de door de Regering vastgestelde afwijking daarmee rekening houdt, de bewijzen van het gebruik van het motorvoertuig of van de bijzondere aanpassingen die aan het motorvoertuig zijn aangebracht;
c) de gegevens die nodig zijn voor de verificatie van de situatie van de betrokkene die in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van gegevens over gezondheid in de zin van artikel 4, 15) van de AVG, die verband houden met een bijzondere, door de bevoegde overheidsinstantie erkende, toestand van kwetsbaarheid of lichamelijke of mentale beperking, wanneer de door de Regering vastgestelde afwijking rekening houdt met dergelijke omstandigheden;
2° voor de registratie van voertuigen als bedoeld in artikel 3.2.16, § 3:
a) de identificatiegegevens van de persoon die de inschrijving van het motorvoertuig verricht en de identificatiegegevens van de nummerplaathouder van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld overeenkomstig artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
3° voor het verlenen van tijdelijke toegang tegen betaling in uitvoering van artikel 3.2.16, § 5:
a) de identificatiegegevens van de persoon die de aanvraag van tijdelijke toegang tegen betaling heeft ingediend;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld met toepassing van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig waarvoor tijdelijke toegang tegen betaling wordt gevraagd;
4° met het oog op de controle op de naleving van de toegangsbeperkingen tot lage-emissiezones die de Regering met toepassing van artikel 3.2.16, § 1, heeft vastgelegd en op de naleving van de verplichting tot registratie van de voertuigen bedoeld in artikel 3.2.16, § 3:
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a6b82fa335a36bfda09cac26 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 10.De in artikel 3.2.20 van het Wetboek bedoelde contractuele of statutaire personeelsleden zijn de personeelsleden die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek.
[1 Voor de mobiele controle zijn de contractuele of statutaire personeelsleden bedoeld in artikel 3.2.20 van het Wetboek de personeelsleden van Brussel Mobiliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek]1
----------
(1)<BESL 2022-06-30/02, art. 6, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Eedaflegging
```

### brussels-air-climate-energy-code-2013 p-1dfd44d16140fb54ded6604c (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.2.§ 1. De Regering legt de berekeningsmethodes vast voor de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden op basis van de elementen vermeld in bijlage 2.1.
§ 2. De Regering kan bepalen dat EPB-eenheden die gebruik maken van concepten of bouwtechnologieën die niet in aanmerking worden genomen door de methodes die de Regering krachtens paragraaf één heeft vastgelegd, een alternatieve berekeningsmethode mogen toepassen. De Regering bepaalt de principes die aan de basis liggen van de alternatieve berekeningsmethodes en de categorieën van EPB-eenheden die ze kunnen genieten.
§ 3. De Regering bepaalt alle Richtlijnen en criteria die nodig zijn voor het berekenen van de energieprestatie [1 , de operationele broeikasgasemissies en de GWP]1 van de EPB-eenheden en van de naleving van de EPB-eisen.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; Inwerkingtreding : 01-04-2024>
Afdeling 3. - EPB-eisen [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 15, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-8c0ccfba0629ed69f254b5a4 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.3.§ 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan.
§ 2. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen voor de volledige gerenoveerde EPB-eenheid worden vastgelegd of enkel voor de gerenoveerde systemen of onderdelen.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.
De EPB-eisen op het vlak van energieprestatie worden uitgedrukt in kWh/m2 per jaar.
De EPB-eisen beoogd in § 1 mogen ook slaan op de inrichtingen die het beheer van de energiebehoefte van de EPB-eenheid verbeteren.
§ 3. [2 § 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 § 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 § 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.3.TOEKOMSTIG_RECHT.
§ 1. De Regering bepaalt de EPB-eisen waaraan de nieuwe EPB-eenheden [2 , de met nieuw gelijkgestelde EPB-eenheden,]2 alsook de zwaar en eenvoudig gerenoveerde EPB-eenheden moeten voldoen. Deze vereisten [2 ...]2 het kostenoptimaal niveau, dat wordt vastgesteld op basis van de geraamde economische levensduur van de EPB-eenheid of één van de elementen ervan.
§ 2. [3 De Regering legt de EPB-eisen vast waaraan de EPB-eenheden binnen tien en twintig jaar na de inwerkingtreding van deze bepaling moeten voldoen. De EPB-eenheden in de gebouwencategorie onder bijlage 2.1, 5, a), van dit Wetboek voldoen minstens aan een primair energieverbruik dat lager ligt of gelijk is aan 275 kWh/m2 per jaar binnen tien jaar en of ten laatste in 2033 en aan 150 kWh/m2 per jaar binnen twintig jaar na de inwerkingtreding van deze bepaling.]3.
§ 3. [2 § 3. Bij het bepalen van de EPB-eisen, mag de Regering een onderscheid maken tussen verschillende categorieën van EPB-eenheden, rekening houdend met de bestemming, de uitgevoerde werken en de omvang.
De EPB-eisen mogen worden vastgelegd op een algemeen niveau voor de gehele EPB-eenheid of specifiek voor de elementen van de EPB-eenheid.
```

### brussels-air-climate-energy-code-2013 p-6b351b6cae18f3f71ec40ac3 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
De EPB-eisen worden ten laatste om de vijf jaar herzien en, in voorkomend geval, aangepast aan de technische vooruitgang.]2
[2 § 4. Vanaf 31 december 2020, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen "zero energieverbruik".
Vanaf 31 december 2029, beantwoorden de nieuwe EPB-eenheden aan de EPB-eisen zero emissie.]2
[2 § 5. Indien de Regering een geval van overmacht vaststelt dat de naleving van de EPB-eisen, bedoeld in de vorige paragrafen of bepaald door de Regering krachtens deze bepalingen, onmogelijk maakt, rekening houdend met het onvoorzienbare en onvermijdelijke karakter van de belemmering, stelt zij het Parlement hiervan op de hoogte en kan de uitvoering van deze verplichtingen door het Parlement na evaluatie worden opgeschort voor de duur van de onmogelijkheid.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; Inwerkingtreding : 01-04-2024>
(3)<ORD 2024-03-07/16, art. 16,§2, 017; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-66b43cfa6486f437b0e49556 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.4.§ 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
§ 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
Art. 2_2.4.TOEKOMSTIG_RECHT.
§ 1. De [2 ...]2 EPB-eenheden kunnen vooraf een volledige of gedeeltelijke afwijking van de EPB-eisen bekomen wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking [2 aan de EPB-eisen bedoeld in artikel 2.2.3, § 1,]2 worden ingediend bij de overheid waaraan de kennisgeving van het begin van de werkzaamheden bedoeld in artikel 2.2.8 wordt bezorgd en dit vóór het indienen van de kennisgeving van het begin van de werkzaamheden.
[3 De verzoeken tot afwijking aan de EPB-eisen bedoeld in artikel 2.2.3, § 2, en in artikel 2.4.2, § 1, derde lid, worden ingediend bij Leefmilieu Brussel en dit één jaar vóór de termijn om aan deze eisen te voldoen.]3
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor het toekennen van die afwijking.
De afwijkingen worden toegekend door [1 Leefmilieu Brussel]1 of de vergunningverlenende overheid. Ze kunnen het voorwerp uitmaken van hoger beroep bij het Milieucollege behalve als de uitreikende overheid de Regering is. De modaliteiten van het hoger beroep worden vastgelegd door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die onderhavig Wetboek oplegt.
§ 4. Voor de goederen die krachtens het BWRO beschermd zijn of ingeschreven staan op de bewaarlijst en die het voorwerp uitmaken van renovatie, mag de uitreikende overheid gedeeltelijk of volledig afwijken van de eisen voorzien in artikel 2.2.3 binnen het kader van de toekenning van de vergunning, in het geval dat het volledig naleven van die eisen het behoud van het beschermde erfgoed op het spel zet. De toekenning van de afwijking wordt via elektronische weg meegedeeld aan [1 Leefmilieu Brussel]1.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(2)<ORD 2024-03-07/16, art. 17, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-cf5f118747aba3091f0a8aa2 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
(3)<ORD 2024-03-07/16, art. 17,3°, 017; Inwerkingtreding : onbepaald >
Afdeling 3/1. [1 - EPB-verplichtingen]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 18, 017; Inwerkingtreding : 01-04-2024>
Onderafdeling 1. [1 - Opstellen van het EPB-certificaat]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 19, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-1f595977dc6adebd2ba29f12 (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.2.§ 1er. Le Gouvernement fixe les méthodes de calcul de la performance énergétique [1 , des émissions opérationnelles de gaz à effet de serre et du PRP]1 des unités PEB sur la base des éléments figurant à l'annexe 2.1.
§ 2. Le Gouvernement peut déterminer que des unités PEB qui font usage de concepts ou de technologies de construction, qui ne sont pas pris en considération par les méthodes fixées par le Gouvernement en vertu du paragraphe premier, peuvent appliquer une méthode de calcul alternative. Le Gouvernement détermine les principes qui régissent les méthodes de calcul alternatives et les catégories d'unités PEB pouvant en bénéficier.
§ 3. Le Gouvernement établit l'ensemble des lignes directrices et des critères nécessaires au calcul de la performance énergétique [1 , des émissions opérationnelles de gaz à effet de serre et du PRP]1 des unités PEB et du respect des exigences PEB.
----------
(1)<ORD 2024-03-07/16, art. 13, 017; En vigueur : 01-04-2024>
Section 3. - Exigences PEB [1 ...]1
----------
(1)<ORD 2024-03-07/16, art. 14, 017; En vigueur : 01-04-2024>
Sous-section 1re.
<Abrogé par ORD 2024-03-07/16, art. 15, 017; En vigueur : 01-04-2024>
```

### brussels-air-climate-energy-code-2013-fr p-59c84c14522281fe9d5f0686 (cited by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Art. 2.2.3.§ 1er. Le Gouvernement détermine les exigences PEB auxquelles doivent répondre les unités PEB neuves, [2 les unités PEB assimilées à du neuf,]2 les unités PEB rénovées lourdement et les unités PEB rénovées simplement. Ces exigences [2 sont au minimum aussi strictes que le niveau de coût optimum]2, lequel est fixé en prenant en considération la durée de vie économique estimée de l'unité PEB ou de l'un de ses éléments.
§ 2. Lorsqu'il fixe des exigences PEB, le Gouvernement peut faire une distinction entre différentes catégories d'unités PEB en tenant compte de l'affectation, des travaux réalisés et de la taille.
Les exigences PEB peuvent être fixées soit pour l'ensemble de l'unité PEB rénovée, soit pour les seuls systèmes ou composants rénovés.
Les exigences PEB sont revues au plus tard tous les cinq ans et le cas échéant adaptées aux progrès techniques.
Les exigences PEB en matière de performance énergétique sont exprimées en kWh/m2 par an.
Les exigences PEB visées au § 1er peuvent également porter sur les dispositifs qui améliorent la gestion de la demande d'énergie de l'unité PEB.
§ 3. [2 Lorsqu'il fixe des exigences PEB, le Gouvernement peut faire une distinction entre différentes catégories d'unités PEB en tenant compte de l'affectation, des travaux réalisés et de la taille.
Les exigences PEB peuvent être fixées soit avec un niveau global pour l'ensemble de l'unité PEB soit spécifiquement sur les éléments de l'unité PEB.
Les exigences PEB sont revues au plus tard tous les cinq ans et le cas échéant adaptées aux progrès techniques.]2.
[2 § 4. A partir du 31 décembre 2020, les unités PEB neuves répondent aux exigences PEB consommation " zéro énergie ".
A partir du 31 décembre 2029, les unités PEB neuves répondent aux exigences PEB zéro émission.]2
[2 § 5. Si le Gouvernement constate un cas de force majeure qui rend impossible le respect des exigences PEB visées dans les paragraphes précédents ou déterminées par le Gouvernement en vertu de ces dispositions, en tenant compte du caractère imprévisible et inévitable de l'obstacle au respect, il en informe le Parlement et l'exécution de ces obligations peut être suspendue par le Parlement après évaluation pendant la durée de l'impossibilité.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; En vigueur : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; En vigueur : 01-04-2024>
Art. 2_2.3.DROIT_FUTUR.
§ 1er. Le Gouvernement détermine les exigences PEB auxquelles doivent répondre les unités PEB neuves, [2 les unités PEB assimilées à du neuf,]2 les unités PEB rénovées lourdement et les unités PEB rénovées simplement. Ces exigences [2 sont au minimum aussi strictes que le niveau de coût optimum]2, lequel est fixé en prenant en considération la durée de vie économique estimée de l'unité PEB ou de l'un de ses éléments.
§ 2. [3 Le Gouvernement détermine les exigences PEB à atteindre par les unités PEB dans les dix et vingt ans de l'entrée en vigueur de la présente disposition. Les unités PEB rentrant dans la catégorie de bâtiment visée à l'annexe 2.1, 5, a), du présent Code répondent au minimum à une consommation d'énergie primaire inférieure ou égale à 275 kWh/m2 par an dans les dix ans ou au plus tard en 2033 et à 150 kWh/m2 par an dans les vingt ans de l'entrée en vigueur de la présente disposition.]3
§ 3. [2 Lorsqu'il fixe des exigences PEB, le Gouvernement peut faire une distinction entre différentes catégories d'unités PEB en tenant compte de l'affectation, des travaux réalisés et de la taille.
Les exigences PEB peuvent être fixées soit avec un niveau global pour l'ensemble de l'unité PEB soit spécifiquement sur les éléments de l'unité PEB.
```

### brussels-air-climate-energy-code-2013-fr p-48047466ae034bfd8e6af74d (context by lk-ac1f7adc-23b8-4030-bc88-006026a6590b)

```text
Les exigences PEB sont revues au plus tard tous les cinq ans et le cas échéant adaptées aux progrès techniques.]2.
[2 § 4. A partir du 31 décembre 2020, les unités PEB neuves répondent aux exigences PEB consommation " zéro énergie ".
A partir du 31 décembre 2029, les unités PEB neuves répondent aux exigences PEB zéro émission.]2
[2 § 5. Si le Gouvernement constate un cas de force majeure qui rend impossible le respect des exigences PEB visées dans les paragraphes précédents ou déterminées par le Gouvernement en vertu de ces dispositions, en tenant compte du caractère imprévisible et inévitable de l'obstacle au respect, il en informe le Parlement et l'exécution de ces obligations peut être suspendue par le Parlement après évaluation pendant la durée de l'impossibilité.]2
----------
(1)<ORD 2018-07-23/10, art. 6, 007; En vigueur : 01-01-2019>
(2)<ORD 2024-03-07/16, art. 16, 017; En vigueur : 01-04-2024>
(3)<ORD 2024-03-07/16, art. 16, 017; En vigueur : indéterminée >
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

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

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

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

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-fac9422e-259a-446c-af98-69a7b11d1f73)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

