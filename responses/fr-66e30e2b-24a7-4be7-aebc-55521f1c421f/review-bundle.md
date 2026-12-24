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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd

- inputSha256: `39448effff9c9259d64b261a349b74e6b3b682f09dbd2f299a1696e71b6a96a6`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (context), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (cited), flemish-residential-renovation-obligation/p-f7f1919a72f37e78fd552c6f (cited), flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (cited), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (cited), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd","kind":"exception","title":"Flemish residential renovation obligation (government guidance page): it applies to every notarial transfer of full ownership (sale, exchange, gift, contribution to a legal person), whatever the share, to the establishment or transfer of a building lease or long lease to a third party and to contributions of a branch of activity; it does not apply to transfers of only usufruct or bare ownership, to certain transfers between natural persons who are already co-owners on divorce, end of cohabitation or leaving joint ownership where one keeps the main residence there, to extensions of a lease between the same parties, to inheritance, mergers, absorptions, (partial) divisions and share deals; a running obligation stays in force after an inheritance","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-5bada4b7a72658ea28c8fb03","quote":"Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.\nHet maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-5bada4b7a72658ea28c8fb03","quote":"Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"als in het kader van echtscheiding of de beëindiging van een (al dan niet wettelijke) samenwoning er een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen al eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen renovatieverplichting."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Echter, als er al een renovatieverplichting van toepassing was op het overgedragen residentieel gebouw, dan blijft die gelden."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt."},{"id":"e6","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."},{"id":"e7","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e8","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis."},{"id":"e9","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing."},{"id":"e10","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"Bij een splitsing is de renovatieverplichting niet van toepassing."},{"id":"e11","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"Bij een share deal is er sprake van een overdracht of verkoop van aandelen."},{"id":"e12","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd45628cdc4da693260935df","quote":"een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen."},{"id":"e13","sourceId":"flemish-residential-renovation-obligation","passageId":"p-f7f1919a72f37e78fd552c6f","quote":"Inbreng of overdracht van\neen bedrijfstak of algemeenheid"}],"actor":{"text":"Parties to transfers of residential buildings in Flanders and their notaries.","evidenceIds":["e1"]},"action":{"text":"Treat the listed transfers as triggering the renovation obligation and the listed others as not triggering it.","evidenceIds":["e1","e5","e7"]},"conditions":[{"text":"Triggers: notarial transfer of full ownership of any share; establishment or transfer of a building lease or long lease to a third party; contribution or transfer of a branch of activity or universality.","evidenceIds":["e1","e5","e7","e13"]}],"exceptions":[{"text":"Not triggered by transfer of only usufruct or only bare ownership.","evidenceIds":["e2"]},{"text":"Not triggered by certain transfers between natural persons who are all already owners, on divorce, end of cohabitation or leaving joint ownership, where at least one keeps the main residence there; a running obligation stays.","evidenceIds":["e3","e4"]},{"text":"Not triggered by extension of a lease between the same parties, by inheritance, merger, absorption, (partial) division or share deal; an inheritance does not end a running obligation.","evidenceIds":["e6","e8","e9","e10","e11","e12"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","The obligation rests on the new owner or holder of the real right, not on the contractor. For a construction company it matters as context for renovation clients (deadline, target label, proof by a new EPC); Flie should not decide whether a client is subject to it.","The page refers to circular OMG/VEKA 2022/1 for leases, branch contributions and divisions; the circular was not read. The table layout of the page is extracted text; the row labels are reconstructed from the surrounding wording.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decree art. 11.2/2.1 § 1 (flemish-energy-decree-2009, article version from 1 September 2026) confirms the trigger by sale, exchange, gift or contribution to a legal person in full ownership and by establishing or transferring a building lease or long lease, the two exceptions between natural persons who are all already owners where one keeps the main residence, and that an heir or later acquirer must meet a running obligation within the remaining term. It says that a split, merger or takeover of a legal person creates no obligation, but that a running obligation passes to the legal successor. The decree also has exceptions the page does not list: a sale, exchange or gift between spouses or legal cohabitants of part of the residential building where both have and keep their main residence, and an expropriation handled by the federal acquisition committee or the Flemish tax service's property department; Energy Decision art. 9.3.5 (flemish-energy-decree-2010, version from 1 September 2026) further exempts a building lease or long lease on the roof of a residential building. Share deals, lease extensions between the same parties and contributions of a branch of activity are not named in the article; for those the page and the unread circular are the only source.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2d802860-702a-4e76-97a7-696803d08197

- inputSha256: `3ce2d81a2c6e76e94da8663ad5366b8188cc959adfaaf30630236a0ab1ca8706`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (cited), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context), flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context), flemish-energy-decree-2009/p-ff5763e6b81d210559a1a562 (cited), flemish-energy-decree-2009/p-6aa9115e9b0b8acc9f73d64f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d802860-702a-4e76-97a7-696803d08197","kind":"financial","title":"Flemish residential renovation obligation (government guidance page): VEKA starts enforcement if six years after the transfer or the establishment of the lease no EPC exists or the EPC shows the required level is not met; the administrative fine is 500 to 5000 euro for a residential unit and 500 to 200,000 euro for a non-residential unit, and the fine does not end the obligation: VEKA sets a new term","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,\nof als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;\n2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Als nog steeds niet aan de verplichting werd voldaan, bedraagt in afwijking van het eerste lid, 2°, de maximumboete voor residentiële gebouweenheden in dat geval bij herhaling 10.000 euro."}],"actor":{"text":"The owner or holder of the real right who has not met the renovation obligation in time.","evidenceIds":["e1"]},"action":{"text":"May be given an administrative fine by VEKA (a power, not an automatic fine) and must still meet the obligation within a new term set by VEKA.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"No EPC six years after the transfer or establishment of the lease, or an EPC showing the required level is not reached.","evidenceIds":["e1"]}],"timing":[{"text":"After the fine, VEKA immediately sets a new term.","evidenceIds":["e3","e6"]}],"quantities":[{"text":"Residential unit: 500 to 5000 euro; non-residential unit: 500 to 200,000 euro.","evidenceIds":["e2"]},{"text":"If the obligation is still not met after the new term, a repeated fine for a residential unit can reach at most 10,000 euro.","evidenceIds":["e7"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","The obligation rests on the new owner or holder of the real right, not on the contractor. For a construction company it matters as context for renovation clients (deadline, target label, proof by a new EPC); Flie should not decide whether a client is subject to it.","The page also says, more loosely, that the fine is 500 to 200,000 euro; the split by unit type is the more specific statement. The page announces a 'genuanceerd handhavingskader' still to be worked out.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decree art. 13.4.9/1 (flemish-energy-decree-2009, article version from 13 June 2024) gives the same amounts: VEKA may fine the person on whom the obligation rests, per building unit that does not comply, 500 to 200,000 euro for a non-residential unit and 500 to 5000 euro for a residential unit, and also sets a new term. Not on the page: if the person is still in default when the new term ends, VEKA may fine again, the maximum for a residential unit then being 10,000 euro, and this repeats until the obligation is met. The fine is a power ('kan'), and the article ties it to the finding that the obligation was not respected; the 'six years without an EPC' trigger is the page's wording. The same article is already proposed from the decree itself in lk-c5af2f61-6be1-4376-878e-21772141d5a0.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation. Review on 10 December 2026 added Energy Decree art. 13.4.9/1 § 1 (saved consolidated text), which confirms the fine ranges as a power of VEKA ('kan'), the new term and a repeat maximum of 10,000 euro for a residential unit; the six-year enforcement trigger remains the page's explanation."]}
```

## lk-388e2baf-ac41-4b8d-bd31-200a54d19de3

- inputSha256: `72892085cd1fd3f66f4e9efd605f4c72bd21f8c0526153613f7705d488deec14`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-2bba655b0097d1c45c42cadb (cited), flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (context), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (cited), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (cited), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-388e2baf-ac41-4b8d-bd31-200a54d19de3","kind":"obligation","title":"Flemish residential renovation obligation (government guidance page): since 1 January 2023 a new owner of a house or apartment with EPC label E or F, after a sale, exchange, gift or contribution in full ownership by authentic deed or after the establishment of a building lease or long lease, must renovate it to at least label D within six years (raised from five years for running and new transfers, finally approved on 12 December 2025), proven with a new EPC; the term runs from the deed date, applies per unit and passes to a later buyer or heir for the remaining term","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"Sinds 1 januari 2023 geldt de renovatieverplichting voor residentiële gebouwen, dus voor eengezinswoningen en appartementen."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"Nieuwe eigenaars van energieverslindende woongebouwen (met een EPC-label E of F) worden verplicht om binnen de 6 jaar na aankoop (of andere overdracht (open definitie) ) of na vestigen van erfpacht of opstalrecht, de woning grondig energetisch te renoveren tot minimaal EPC-label D. Dit moet bewezen worden met een nieuw EPC."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"Deze maatregel werd al finaal goedgekeurd op 12/12/2025."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"voor een wooneenheid, niet voor een volledig appartementsgebouw, en niet voor collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen)."},{"id":"e6","sourceId":"flemish-residential-renovation-obligation","passageId":"p-dd6f01cf80e41036f8b8a44a","quote":"De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen."},{"id":"e7","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b72bf2cd0ac65920ce121f8f","quote":"Het is niet nodig om dit EPC expliciet aan te melden. Wanneer een energiedeskundige het nieuwe EPC indient, komt dit EPC automatisch terecht in de energieprestatiedatabank van het Vlaams Energie- en Klimaatagentschap (VEKA), waar VEKA dit EPC kan raadplegen."},{"id":"e8","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht."}],"actor":{"text":"The new owner, long leaseholder or building-lease holder of a residential unit with EPC label E or F.","evidenceIds":["e2"]},"action":{"text":"Renovates the unit to at least EPC label D within six years and proves it with a new EPC, which reaches VEKA automatically when the energy expert files it.","evidenceIds":["e2","e7"]},"conditions":[{"text":"Applies to residential units (houses and apartments) transferred from 1 January 2023, judged on the actual situation at the deed or at the establishment of the right.","evidenceIds":["e1","e8"]},{"text":"Per residential unit, not for a whole apartment building or collective parts.","evidenceIds":["e5"]},{"text":"A later buyer, leaseholder or donee must meet the previous owner's requirements within the remaining term.","evidenceIds":["e6"]}],"timing":[{"text":"Six years from the authentic deed or the establishment of the building lease or long lease; the extension from five to six years was finally approved on 12 December 2025 and applies to running and new transfers.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","The obligation rests on the new owner or holder of the real right, not on the contractor. For a construction company it matters as context for renovation clients (deadline, target label, proof by a new EPC); Flie should not decide whether a client is subject to it.","Parts of the page still speak of five years (the long-term path example and the inheritance note); the six-year term is the page's latest statement; the archived decision also says six years (next limitation).","Checked by Fable on 10 December 2026 against the saved texts: Energy Decision art. 9.3.4 (flemish-energy-decree-2010, article version from 1 September 2026, the only version of the article in the archive) says residential buildings and units reach label D 'binnen uiterlijk zes jaar' after the authentic deed for deeds from 1 January 2023 and have a new EPC within six years; no new EPC is needed where a valid EPC at the deed already shows the label, and art. 9.3.6 puts the duty on the owner, building-lease holder or long leaseholder, on each of them if there are several. Energy Decree art. 11.2/2.1 § 1 (flemish-energy-decree-2009) confirms that the obligation passes to an heir or later acquirer for the remaining term, and adds that a later acquirer must also meet a level that was tightened in the meantime. Art. 9.3.4 does not name label E or F: it requires label D, which comes to the same. From which date six years replaced five, and that it also covers running terms, is stated only by the page.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4160b06e-7988-43dd-a4b5-86e905631c13

- inputSha256: `aabe8be9bdfdc0eece146af9bd2a7a7e00e4eee81f51341a58584f963c28352a`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-a9214ca26b4ce482ab2913d6 (context), flemish-nonresidential-renovation-obligation/p-449b15b4d242690870e003f8 (cited), flemish-nonresidential-renovation-obligation/p-c2f308e27cda6bcac8716eac (cited), flemish-nonresidential-renovation-obligation/p-8631ffa049d7bd30de2feea5 (cited), flemish-nonresidential-renovation-obligation/p-0b622a04a81e93b2c3818fe5 (cited), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-renovation-obligation-circular-omg-veka-2022-1/p-883972d4fd90e42815fdae35 (context), flemish-renovation-obligation-circular-omg-veka-2022-1/p-e5d0a6be45e5193416b10c54 (cited), flemish-energy-decree-2009/p-d1c469c6587af2b12a81e5a4 (context), flemish-energy-decree-2009/p-1efe61c28f2d8c5a7b11cbe0 (cited), flemish-energy-decree-2009/p-f28ad64ee1298d5f55e8ca7d (context), flemish-energy-decree-2010/p-ee957b3fdd557d6fbe00279c (context), flemish-energy-decree-2010/p-5eb3bef47bdb76d4e93dd815 (cited), flemish-energy-decree-2010/p-2163353dacfe20a89d31ad49 (context), flemish-energy-decree-2010/p-981f9de02d8dd171f9b4b6a6 (context), flemish-energy-decree-2010/p-bdb3ba48f2d6c801703815bc (cited), flemish-energy-decree-2010/p-63ce7e93b188b2bc53636011 (context), flemish-energy-decree-2010/p-cd898b843bd279c5965ecddd (context), flemish-energy-decree-2010/p-d16733db86b5d91cd6bb3562 (cited), flemish-energy-decree-2010/p-2df7698c0dd533daccfc6c6a (context), flemish-energy-ministerial-decision/p-8ae631de0c04b79e0bda4e77 (context), flemish-energy-ministerial-decision/p-1ef7dd0038f80793a0e3108f (cited), flemish-energy-ministerial-decision/p-eefd681904ae816f391b5ef3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4160b06e-7988-43dd-a4b5-86e905631c13","kind":"definition","title":"Non-residential renovation obligation in Flanders: qualifying transfers and statutory exemptions under Energiebesluit arts. 9.3.1–9.3.3, with separate VEKA guidance on transfer types and continuity of an existing obligation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-449b15b4d242690870e003f8","quote":"De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-c2f308e27cda6bcac8716eac","quote":"Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.\nHet maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen."},{"id":"e3","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-c2f308e27cda6bcac8716eac","quote":"Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing."},{"id":"e4","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-c2f308e27cda6bcac8716eac","quote":"Bij akten met een declaratieve werking geldt de renovatieverplichting niet"},{"id":"e5","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing."},{"id":"e6","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e7","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen."},{"id":"e8","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-8631ffa049d7bd30de2feea5","quote":"Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing."},{"id":"e9","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-0b622a04a81e93b2c3818fe5","quote":"Bij een splitsing is de renovatieverplichting niet van toepassing."},{"id":"e10","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-0b622a04a81e93b2c3818fe5","quote":"Bij een share deal is er sprake van een overdracht of verkoop van aandelen."},{"id":"e11","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-c2f308e27cda6bcac8716eac","quote":"Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt."},{"id":"e12","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-449b15b4d242690870e003f8","quote":"voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht."},{"id":"e13","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e14","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort."},{"id":"e15","sourceId":"flemish-renovation-obligation-circular-omg-veka-2022-1","passageId":"p-e5d0a6be45e5193416b10c54","versionId":"1462933","versionStart":"2023-01-01","quote":"Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting."},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid."},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen."},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-5eb3bef47bdb76d4e93dd815","versionId":"1546003","versionStart":"2026-09-01","quote":"§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-bdb3ba48f2d6c801703815bc","versionId":"1546004","versionStart":"2026-09-01","quote":"In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-d16733db86b5d91cd6bb3562","versionId":"1431031","versionStart":"2022-01-01","quote":"De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter."},{"id":"e26","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen."},{"id":"e27","sourceId":"flemish-energy-decree-2009","passageId":"p-1efe61c28f2d8c5a7b11cbe0","versionId":"1540861","versionStart":"2026-09-01","quote":"Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid."},{"id":"e28","sourceId":"flemish-energy-ministerial-decision","passageId":"p-1ef7dd0038f80793a0e3108f","quote":"Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019."}],"actor":{"text":"The owner, building-right holder or emphyteutic lessee of the non-residential building or unit, and the qualifying successor where an existing obligation passes under Energiedecreet art. 11.2/2.1 §1. A construction contractor is not liable solely for carrying out works.","evidenceIds":["e17","e18","e25"]},"action":{"text":"Assess whether a qualifying transfer triggers the minimum renovation requirements or a running obligation continues, subject to statutory exemptions and the actual situation at the authentic deed.","evidenceIds":["e12","e17","e18","e20","e21"]},"conditions":[{"text":"Binding art. 9.3.1 §1 (version from 1 September 2026): sale, exchange, gift or contribution to a legal person in full ownership, or creation or transfer of a building right or emphyteutic lease. Distinguish the deed-triggered duty from other EPC or energy duties.","evidenceIds":["e20","e11","e15"]},{"text":"Agency guidance interprets full-ownership transfers irrespective of share, and treats contribution or transfer of a branch of activity or universality as qualifying; the latter interpretation is not expressly stated in the archived circular or the statutory trigger list.","evidenceIds":["e2","e6","e20"]}],"exceptions":[{"text":"Not qualifying: declaratory deeds; extension of a building or long lease between the same parties; inheritance; merger or absorption; demerger including partial demerger; share deals; transfer of only usufruct or only bare ownership.","evidenceIds":["e3","e4","e5","e7","e8","e9","e10"]},{"text":"Energiedecreet art. 11.2/2.1 §1: division, merger or acquisition of a legal person creates no new obligation by itself, but an existing obligation survives for the legal successor within its remaining term. The circular treats a mere extension between the same parties as no new right and a partial demerger as a demerger; other listed guidance-only interpretations are not statutory exemptions in the cited text.","evidenceIds":["e13","e14","e16","e26"]},{"text":"Binding art. 9.3.2, third paragraph: creation or transfer of a building right or emphyteutic lease on the roof of a non-residential building is exempt from the art. 9.3.1 renovation obligation. This is not a general exemption from unrelated rooftop PV or building duties.","evidenceIds":["e21"]},{"text":"Binding art. 9.3.2, first and second paragraphs: non-residential buildings demolished within six years of the qualifying transfer are exempt; the specified protected monuments, townscapes/village-scapes and inventoried architectural heritage are exempt from art. 9.3.1 §§1 and 2, not automatically from every other duty.","evidenceIds":["e22","e23"]},{"text":"Art. 9.3.2 fourth paragraph enables ministerial exemptions. Ministerial decree of 28 December 2018 art. 93/1, archived version from 18 November 2024, exempts temporary movable constructions not permanently anchored to the ground from the relevant renovation duties. Verify facts and any proof requirements before classification; no general exemption for site cabins.","evidenceIds":["e24","e28"]},{"text":"Energiedecreet art. 11.2/2.1 §1 excludes expropriations handled by the federal committee for purchase of immovable property or the Flemish Tax Service's real-estate transactions service; this is not a blanket exception for every forced transfer.","evidenceIds":["e27"]}],"timing":[{"text":"Under the version effective 1 September 2026, the six-year term is measured from the date of the authentic deed of the qualifying sale, exchange, gift, contribution, creation or transfer of a building right or emphyteutic lease. Guidance also describes the six-year period. Earlier deed cohorts and any transitional application require the applicable amending provisions.","evidenceIds":["e1","e20"]},{"text":"An heir (or legatee) or new owner during the term must comply within the remaining term; the Energiedecreet says so itself for heirs and legatees and for a new owner, long leaseholder or building leaseholder (art. 11.2/2.1, § 1, second paragraph, 1° and 2°), and adds that where the required level was tightened in the meantime, the new owner, long leaseholder or building leaseholder must also meet the tightened level within a set term after the authentic deed.","evidenceIds":["e7","e17","e18","e19"]},{"text":"Corporate division, merger or acquisition during an existing obligation: the legal successor meets the predecessor's applicable minimum energy level within the remaining original period.","evidenceIds":["e26"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Circular OMG/VEKA 2022/1 is now archived (flemish-renovation-obligation-circular-omg-veka-2022-1, guidance, effect from 1 January 2023) and was read: it covers the creation of a building or long lease between different parties and its transfer to a third party, excludes a mere extension between the same parties and a partial demerger, and refers to the Energiedecreet for merger, absorption and demerger. It does not mention a branch of activity or universality, so the web page's inclusion of those \"according to the principles of the circular\" remains the agency's reading. The circular speaks of five years, the instrument now of six. The share-deal exclusion is inferred by the guidance from the property staying with the same legal person; this is the agency's reading, not a legal instrument.","Second reading (10 December 2026), checked against the archived Energiebesluit (flemish-energy-decree-2010, LEGISLATION, version from 1 September 2026): art. 9.3.1 § 1 names sale, exchange, gift or contribution to a legal person in full ownership and the creation or transfer of a building lease or long lease, with a term of six years from the authentic deed, which matches the page. Art. 9.3.2 also exempts a building lease or long lease on the roof of a non-residential building, which the page does not list. Merger, absorption and demerger are excluded by the Energiedecreet, art. 11.2/2.1, § 1 (flemish-energy-decree-2009, version from 1 September 2026), which also passes a running obligation to an heir or legatee and to a new owner, long leaseholder or building leaseholder; extension and partial demerger are excluded by the circular (guidance). Declaratory deeds, share deals, usufruct or bare ownership alone and the inclusion of a branch of activity were not found in any instrument read and remain the agency's reading. The companion page flemish-nonresidential-energy-guidance still says five years; the instrument says six.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Targeted correction: structured statutory transfer scope, actor and exceptions are supported by the archived Energiebesluit 9.3.1–9.3.3. Existing guidance-only transfer interpretations are retained as guidance, not binding law. Exact historical transition and ministerial exemption/proof rules remain unverified. No automatic compliance decision; additional label/renewable-share and component-level requirements are separate claims. Independent final review required for the revised digest.","Direct statutory continuity and expropriation provisions and the ministerial exemption added; older transfer cohorts, exact proof rules and guidance-only interpretations remain bounded. Prior second opinions are retained, and independent final review of the revised digest is required."]}
```

## lk-489c04b5-e517-4cd7-a846-e29697b65566

- inputSha256: `78ea416dd9e32867700fbdcc11b69945a5b8916b2e29c551eb2be79190290f09`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-dd45628cdc4da693260935df (context), flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (cited), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-489c04b5-e517-4cd7-a846-e29697b65566","kind":"obligation","title":"Flemish residential renovation obligation (government guidance page): whoever sells, exchanges, gives, contributes in full ownership, or establishes or transfers a building lease or long lease on, a residential building with label E or F mentions the renovation obligation in the related advertising; where the obligation applies, it is also mentioned in the private agreement (compromis) and the authentic deed; tenants generally have no duties but will have to reckon with possible nuisance from the new owner's works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-35d1243f066e3dcfd751ce15","quote":"De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.\nDoorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders."}],"actor":{"text":"Sellers and other transferors of residential buildings with label E or F, and the notary drafting the deeds.","evidenceIds":["e1","e2"]},"action":{"text":"Mention the renovation obligation in the advertising, and where it applies in the private agreement and the authentic deed.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Tenants generally have no duties under the obligation, but must take account of nuisance during the works.","evidenceIds":["e3"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","This concerns property transfers, not construction work; it is recorded because renovation contractors are often asked about it. Flie has no role in it.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decree art. 11.2/2.1 § 2 (flemish-energy-decree-2009, article version from 1 September 2026) holds the three duties: whoever sells, exchanges, gives or contributes a residential or non-residential building in full ownership, or establishes or transfers a building lease or long lease on it, mentions in the related advertising that the obligations apply; whoever draws up a private agreement for such an act mentions it; and the instrumenting officer states in the authentic deed which obligations apply. The article is not worded by label, so the limit to labels E and F and the remark on tenants are the page's own.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-539fb210-c6d8-4956-a3f0-921d3d10f745

- inputSha256: `09f8c27eb920dd3f0b8fc7a66a77d25009aa90c3250d6541fc2bacf9c3380276`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (cited), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (cited), mvp-contractor-information-sheet/p-8c948d8513502838dffde146 (cited), mvp-contractor-information-sheet/p-4ac06c04c5e6d20a8f4c55e3 (context), mvp-contractor-information-sheet/p-1a9de43adb7ae662175dc82e (cited), mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-539fb210-c6d8-4956-a3f0-921d3d10f745","kind":"threshold","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (published 1 June 2026): eligible insulation works are new roof or attic-floor insulation of (in)directly heated spaces with Rd ≥ 4.5 m²K/W (roof windows and domes Ug ≤ 1.0 W/m²K), cavity wall filling under STS 71-1, inner-side wall insulation with Rd ≥ 2 m²K/W by a certified contractor or a contractor supervised by an architect, outer-side wall insulation with Rd ≥ 3 m²K/W, and floor or basement-ceiling insulation with Rd ≥ 2 m²K/W; related renovation works count only if sufficient new insulation is placed, and the sheet lists works that never count, such as an extra layer below the minimum Rd, interior finishing and an overlay roof over asbestos roofing","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"dakrenovatie zonder plaatsing voldoende nieuwe isolatie"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"overzetdak over asbesthoudende dakbedekking"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"afwerking binnenkant van dak (bv. gipsplaten)"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of"},{"id":"e11","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"aannemer begeleid door architect"},{"id":"e12","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W"},{"id":"e13","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:"},{"id":"e14","sourceId":"mvp-contractor-information-sheet","passageId":"p-8c948d8513502838dffde146","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van"},{"id":"e15","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een"},{"id":"e16","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"verwarmde ruimte, met Rd ≥ 2 m²K/W"},{"id":"e17","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5"},{"id":"e18","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"werken aan vloeren van tussenverdiepingen (= binnenrenovatie)"},{"id":"e19","sourceId":"mvp-contractor-information-sheet","passageId":"p-3152aadb08aa2a25ed353ea0","quote":"enkel werken aan buitenmuren van (in)direct verwarmde ruimtes"},{"id":"e20","sourceId":"mvp-contractor-information-sheet","passageId":"p-1a9de43adb7ae662175dc82e","quote":"nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS"},{"id":"e26","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K"}],"actor":{"text":"The contractor advising and invoicing a customer who applies for Mijn VerbouwPremie or Mijn VerbouwLening for insulation works.","evidenceIds":["e1"]},"action":{"text":"Places insulation that meets the stated minimum thermal resistance for the category and states the technical data (area, brand and type, lambda value, Rd value; for cavity filling also cavity width and filled wall area) on the quote or invoice.","evidenceIds":["e1","e8","e20"]},"conditions":[{"text":"Roof or attic floor: only (in)directly heated spaces, Rd ≥ 4.5 m²K/W; roof windows and domes with Ug ≤ 1.0 W/m²K.","evidenceIds":["e1","e3"]},{"text":"Outer walls: only walls of (in)directly heated spaces; cavity filling under STS 71-1; inner-side insulation Rd ≥ 2 m²K/W, by a certified contractor or a contractor supervised by an architect; outer-side insulation Rd ≥ 3 m²K/W (the extraction reads 'Rd 3 ≥ m²K/W').","evidenceIds":["e9","e10","e11","e12","e19"]},{"text":"Floors: new insulation on solid ground or on the ceiling of a basement or ventilated space under a heated space, Rd ≥ 2 m²K/W.","evidenceIds":["e15","e16"]},{"text":"Related renovation works (for example roof structure, waterproofing, gutters, facade cladding, screed) count only when sufficient new insulation is placed.","evidenceIds":["e2","e13"]}],"exceptions":[{"text":"Not eligible, among others: roof renovation without sufficient new insulation; an extra layer below the minimum Rd; interior finishing of the roof; an overlay roof over asbestos-containing roofing; works on intermediate floors.","evidenceIds":["e4","e5","e6","e7","e14","e17","e18"]}],"quantities":[{"text":"Rd ≥ 4.5 m²K/W (roof), Rd ≥ 2 m²K/W (inner wall, floor), Rd ≥ 3 m²K/W (outer wall), Ug ≤ 1.0 W/m²K (roof windows and domes).","evidenceIds":["e1","e3","e10","e12","e16"]},{"text":"The sheet's values match the criteria of art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (roof 4.5, outside wall 3, inside wall 2, floor 2 m²K/W; cavity filling fully under the STS) and art. 5.189, § 2, first paragraph, 1°, f) of the Besluit Vlaamse Codex Wonen van 2021 (roof domes Ug ≤ 1.0 W/m²K).","evidenceIds":["e21","e22","e23","e24","e25","e26"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The Rd and Ug values are stated in guidance; follow-up 10 December 2026: they match the binding criteria, quoted here. Follow-up 10 December 2026: the minimum values are quoted from art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (flemish-energy-decree-2010, Codex version from 1 January 2026). In that version the article's premium rows cover applications filed up to 28 February 2026; for the housing premium art. 5.189, § 2, first paragraph of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) refers to the criteria 'door of krachtens artikel 6.4.1/1, §1, eerste lid', and art. 6.4.1/2, § 2 of the Energiebesluit keeps the energy premiums for common parts of apartment buildings applied for from 1 March 2026. Which premium an application falls under depends on the applicant and the application date and was not established here. The detailed technical conditions of the ministerial decree of 25 February 2026 are in separate propositions. STS 71-1 is still not archived.","The outer-wall value printed as 'Rd 3 ≥ m²K/W' in the extraction is read as Rd ≥ 3 m²K/W, which matches 'minimaal 3 m2K/W' in art. 6.4.1/1, § 1, first paragraph, 3° of the Energiebesluit.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae

- inputSha256: `689c843078607c4ab3efac9c54bc694e38ac5bb48588250368e6201cbb0c6318`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-2bba655b0097d1c45c42cadb (cited), flemish-residential-renovation-obligation/p-0839ea832fcea1d7cb933ae0 (cited), flemish-residential-renovation-obligation/p-b72bf2cd0ac65920ce121f8f (cited), flemish-residential-renovation-obligation/p-5bada4b7a72658ea28c8fb03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae","kind":"reference","title":"Flemish residential renovation obligation (government guidance page): the planned tightening to labels C, B and A for purchases from 2028, 2035, 2040 and 2045 (target label A for every home by 2050) is announced to be abolished by the 2024-2029 Flemish coalition agreement, keeping label D; separately, from 1 January 2030 a new energy standard in the minimum housing quality standards requires rented homes to reach a minimum EPC label that tightens gradually","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-0839ea832fcea1d7cb933ae0","quote":"Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b72bf2cd0ac65920ce121f8f","quote":"Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-2bba655b0097d1c45c42cadb","quote":"Voor de renovatieplicht bij residentiële gebouwen wordt een genuanceerd handhavingskader uitgewerkt."}],"actor":{"text":"Owners of residential units in Flanders (new owners; landlords for the 2030 standard).","evidenceIds":["e1","e3"]},"action":{"text":"Plan renovations knowing that the label D target is announced to stay and that rented homes must meet a minimum label from 2030.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The abolition of the tightening path and the nuanced enforcement framework are announcements in the coalition agreement, not adopted rules, according to the page.","evidenceIds":["e1","e4"]}],"timing":[{"text":"Tightening steps once planned for purchases from 2028, 2035, 2040 and 2045; minimum energy standard for rented homes from 1 January 2030.","evidenceIds":["e2","e3"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","An announcement in a coalition agreement is not law. Under the project's rule on conflicting sources, the value of the legal instrument in force stays the default until a legal instrument changes it; the next limitation records what the archived decision says about the 2028 step. The 2030 rental standard is in housing law (Vlaamse Codex Wonen), not read.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decision art. 9.3.4 (flemish-energy-decree-2010, article version from 1 September 2026; the archive holds no future version of the article) still lists label C for deeds from 1 January 2028 and the further steps for deeds from 1 January 2035, 2040 and 2045. In the saved texts the tightening path is therefore still in the legal instrument and its abolition is only an announcement on a guidance page; the two differ, and the instrument is the default.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ebb0a008-8d96-4223-866c-79e67f86cb91

- inputSha256: `6894916f91536c40a91973adb9cbf8a7503333fffe794958faa519fdd971b003`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context), flemish-single-desk-premiums-decree-2022-02-04/p-1dec4f426eea355038b59452 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e2c4b16bdbb1d0b19149b207 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-single-desk-premiums-decree-2022-02-04/p-21339a0f505b75968765ccb6 (context), flemish-single-desk-premiums-decree-2022-02-04/p-98d317152e7839fe62291aa9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6f5ed7b4cbfc92756f8c29b4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ebb0a008-8d96-4223-866c-79e67f86cb91","kind":"deadline","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 14, 15, 17 and 33: the payment of the Energy Decision art. 6.4.1/1/4 premium is requested within twelve months after its five-year term; the art. 6.4.1/1/5 premium is paid only for invoices dated in the 24 months before the request; the art. 6.4.1/3 premium is requested within twelve months of the EPC issued at construction, once per dwelling; and premiums requested before 1 January 2023 may cover invoices dated in the 27 months before the request","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1dec4f426eea355038b59452","quote":"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-dda06e328736e0f20ec97cec","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e2c4b16bdbb1d0b19149b207","quote":"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-98d317152e7839fe62291aa9","quote":"kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum."}],"actor":{"text":"Investors requesting the listed Flemish energy premiums.","evidenceIds":["e1","e3"]},"action":{"text":"Respect the request deadlines and invoice-age windows.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Twelve months after the five-year term (art. 6.4.1/1/4); twelve months after the EPC at construction (art. 6.4.1/3); invoices within 24 months, or 27 months for requests before 1 January 2023.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The content of the premiums of arts. 6.4.1/1/4, 6.4.1/1/5 and 6.4.1/3 was not read in this batch; only the inserted deadlines are proposed.","Checked by Fable on 10 December 2026 against the saved texts: in the Energy Decision as archived (flemish-energy-decree-2010) art. 12.3.8 (the 27-month window) is shown without text ('...') from 1 July 2025 and art. 6.4.1/3 from 1 January 2026, so those two rules are no longer in the decision. Art. 6.4.1/1/4 § 1 (version from 1 January 2026) still requires the payment request within twelve months after the five-year term, and art. 6.4.1/1/5 (version from 10 September 2022) still has the 24-month invoice window, for a premium limited to investments invoiced up to 31 December 2024.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f5315db3-619f-4536-af95-9863d78ce906

- inputSha256: `c133c1786ed37ba86ff26ac356771d879fcf0dbd11a2d3f259e6525269633bbc`
- dependencyDigests: `{}`
- passages: flemish-nonresidential-renovation-obligation/p-9e9906b1789bf3262c1b895f (cited), flemish-nonresidential-renovation-obligation/p-ed14a6eac1d42ff9215f7963 (cited), flemish-nonresidential-renovation-obligation/p-d0c55c26db7aed05cd9b23a3 (context), flemish-nonresidential-renovation-obligation/p-e8925d7d1da59dd9e835164c (context), flemish-energy-decree-2009/p-b21fe7f91539dd10aba46014 (context), flemish-energy-decree-2009/p-ff5763e6b81d210559a1a562 (cited), flemish-energy-decree-2009/p-6aa9115e9b0b8acc9f73d64f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5315db3-619f-4536-af95-9863d78ce906","kind":"financial","title":"Vlaanderen guidance (not law) on the non-residential renovation obligation: the Flemish Energy and Climate Agency starts enforcement if six years after the transfer no EPC exists or the EPC shows the required levels are not met, with an administrative fine of 500 to 200,000 euro that does not lift the obligation (a new term is set); whoever transfers a non-residential building with label F or worse must mention the renovation obligation in the related publicity and in the private and authentic deeds; in a shell lease a tenant who installs cooling must carry out the cooling measure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,\nof als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan."},{"id":"e2","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.\nde boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen."},{"id":"e3","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-9e9906b1789bf3262c1b895f","quote":"Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust."},{"id":"e4","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte."},{"id":"e5","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie."},{"id":"e6","sourceId":"flemish-nonresidential-renovation-obligation","passageId":"p-ed14a6eac1d42ff9215f7963","quote":"Sancties: Energiedecreet artikel 13.4.9/1"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:"},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"200.000 euro;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-ff5763e6b81d210559a1a562","versionId":"1504705","versionStart":"2024-06-13","quote":"Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd."}],"actor":{"text":"The person on whom the renovation obligation rests; transferors of buildings with label F or worse; tenants of shell-leased buildings who install cooling.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Faces enforcement and a fine for non-compliance; mentions the obligation in publicity and deeds; a shell-lease tenant carries out the cooling measure for the cooling it installed.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Enforcement starts when no EPC exists six years after the transfer or the EPC shows the levels are not met.","evidenceIds":["e1"]}],"timing":[{"text":"After the six-year term; the fine is followed by a new term set by the agency.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Administrative fine of 500 to 200,000 euro per non-residential building unit that does not comply (Energiedecreet art. 13.4.9/1 § 1, version from 13 June 2024, which says VEKA \"can\" impose it and sets a new term).","evidenceIds":["e2","e6","e7","e8","e9","e10"]}],"limitations":["flemish-nonresidential-renovation-obligation is a text-only snapshot of a Vlaanderen.be web page (authority INSTRUCTION): government guidance, not a legal instrument. It cannot change what the law requires; the snapshot date and whether the page was changed since were not verified.","Energiedecreet art. 13.4.9/1 § 1 (flemish-energy-decree-2009, Codex Vlaanderen, LEGISLATION, version from 13 June 2024 with no end date in the archive) was read and quoted on second reading (10 December 2026): the fine is per building unit, VEKA may impose it again after each new term until the duty is met, and the procedure of art. 13.4.8 applies (§ 2). The publicity and deed duties and the shell-lease tenant rule rest on the guidance page only; Energiedecreet art. 11.2/2.1, which the page cites, was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714

- inputSha256: `5d0c721734f2e2efc9c8a191a8888c8ee4c8cd309ab2da931b5451d536b68efc`
- dependencyDigests: `{}`
- passages: flemish-residential-renovation-obligation/p-35d1243f066e3dcfd751ce15 (context), flemish-residential-renovation-obligation/p-b134a154a60949b85135934a (cited), flemish-residential-renovation-obligation/p-dd6f01cf80e41036f8b8a44a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714","kind":"exception","title":"Flemish residential renovation obligation (government guidance page): what is demolished within six years of acquisition, temporary movable constructions used for less than two years, and residential buildings that are protected monuments, townscapes or on the established inventory of architectural heritage need not meet it; it covers holiday homes and second residences; for one apartment in co-ownership, legally required works on common parts can be decided by simple majority (50% + 1); the main purpose by largest usable floor area decides whether the residential or non-residential obligation applies, and a unit more than 70% industrial is outside both","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.\nTijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting."},{"id":"e2","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen."},{"id":"e3","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven."},{"id":"e4","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.\nWettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1)."},{"id":"e5","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt."},{"id":"e6","sourceId":"flemish-residential-renovation-obligation","passageId":"p-b134a154a60949b85135934a","quote":"Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting."}],"actor":{"text":"New owners of residential units in special situations (demolition, temporary constructions, heritage, holiday homes, co-ownership, mixed use).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Determine whether the obligation applies using these special rules.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Holiday homes and second residences are included.","evidenceIds":["e3"]},{"text":"The main purpose is the use with the largest usable floor area; with no largest share the unit counts as non-residential.","evidenceIds":["e5"]}],"exceptions":[{"text":"Demolished within six years of acquisition; temporary movable constructions used under two years; protected monuments, townscapes and buildings on the established inventory of architectural heritage.","evidenceIds":["e1","e2"]},{"text":"A unit whose industrial parts exceed 70% of usable floor area falls outside the obligation.","evidenceIds":["e6"]}],"quantities":[{"text":"Legally required works on common parts may be decided by a simple majority (50% + 1) of the co-owners' general meeting.","evidenceIds":["e4"]}],"limitations":["Archived text-only snapshot of the Flemish government web page 'Renovatieverplichting voor residentiële gebouwen' (INSTRUCTION, not law; SHA-256 49aa405d…; archive date not recorded in the passage). The page names Energy Decree art. 11.2/2.1 as the legislation; the proposition quotes only the page, so every statement here is the administration's explanation; a later limitation records what the archived decree and decision say.","The obligation rests on the new owner or holder of the real right, not on the contractor. For a construction company it matters as context for renovation clients (deadline, target label, proof by a new EPC); Flie should not decide whether a client is subject to it.","The simple-majority statement is the page's reading of co-ownership law (Civil Code), not checked. For a renovation contractor, the heritage exemption and the possible need for works on common parts are useful context when quoting.","Checked by Fable on 10 December 2026 against the saved texts: Energy Decision art. 9.3.5 (flemish-energy-decree-2010, article version from 1 September 2026) exempts residential buildings demolished within six years of the transfer, protected monuments, townscapes and buildings on the established inventory of architectural heritage, and also a building lease or long lease on the roof of a residential building, which the page does not mention. For temporary movable constructions art. 9.3.5 only lets the minister provide an exemption; the archived ministerial decree of 28 December 2018 (flemish-energy-ministerial-decision, art. 93/1, in force from 18 November 2024) exempts temporary movable constructions that are not permanently anchored to the ground, and does not have the page's 'used for less than two years'. The main-purpose rule and the 70% industry rule are in the definition of 'hoofdbestemming' in Energy Decision art. 1.1.1 § 2, 47°/2/1 (version from 20 July 2026). The simple-majority statement and the holiday-home statement were not looked up in a legal instrument.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-residential-renovation-obligation p-b72bf2cd0ac65920ce121f8f (cited by lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd, lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae)

```text
Schema van het langetermijnpad voor appartementen
Nieuwe energienorm vanaf 2030
Naast de renovatieverplichting voor nieuwe eigenaars geldt vanaf 1 januari 2030 de nieuwe energienorm. Dat is een nieuw onderdeel van de minimale woningkwaliteitsnormen. Woningen die verhuurd worden moeten vanaf dan een minimaal EPC-label halen, dat geleidelijk aan verstrengt.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie van uw woning:
Premies en fiscale steun voor energetische renovaties
Premies en fiscale steun voor energetische renovatiesPremies en fiscale steun voor energetische renovaties
Mijn VerbouwPremie, EPC-labelpremie,...
Vermindering van de onroerende voorheffing, btw-tarief van 6%,...
Lenen voor een woning
Lenen voor een woningLenen voor een woning
Mijn VerbouwLening, Renovatiekrediet met rentesubsidie
Sociale en goedkope leningen
Een EPC laten opstellen
Een energiedeskundige type A kan een label berekenen en een EPC opmaken. Zoek een energiedeskundige in uw buurt, via de energiekaart.
In afwachting kunt u zelf testen hoe goed uw woning scoort, via de online toepassing ‘Test uw EPC’.
Waar kan ik mijn nieuw EPC indienen en melden dat ik voldoe aan de renovatieverplichting?
Het is niet nodig om dit EPC expliciet aan te melden. Wanneer een energiedeskundige het nieuwe EPC indient, komt dit EPC automatisch terecht in de energieprestatiedatabank van het Vlaams Energie- en Klimaatagentschap (VEKA), waar VEKA dit EPC kan raadplegen.
In welk geval geldt de renovatieverplichting?
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
```

### flemish-residential-renovation-obligation p-5bada4b7a72658ea28c8fb03 (cited by lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd, lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae)

```text
Type overdracht
Renovatie-
verplichting? Toelichting
verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop,… Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom bij
echtscheiding, beëindiging
van samenwoning of
uit onverdeeldheid treden Renovatie-
verplichting
geldt niet
```

### flemish-residential-renovation-obligation p-f7f1919a72f37e78fd552c6f (cited by lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd)

```text
In een beperkt aantal gevallen van overdracht van volle eigendom van een residentieel gebouw tussen natuurlijke personen is de renovatieverplichting niet van toepassing:
als in het kader van echtscheiding of de beëindiging van een (al dan niet wettelijke) samenwoning er een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen al eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen renovatieverplichting.
in geval van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom, tussen natuurlijke personen die allen al eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, is er geen renovatieverplichting.
Echter, als er al een renovatieverplichting van toepassing was op het overgedragen residentieel gebouw, dan blijft die gelden.
De bovenstaande twee uitzonderingen zijn niet van toepassing bij overdracht in volle eigendom van niet-residentiële gebouwen of bij overdracht in volle eigendom tussen rechtspersonen. Daarvoor geldt de renovatieverplichting wél.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
```

### flemish-residential-renovation-obligation p-dd45628cdc4da693260935df (cited by lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd, lk-2d802860-702a-4e76-97a7-696803d08197, lk-489c04b5-e517-4cd7-a846-e29697b65566)

```text
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel:
een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 5-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
als de ene erfgenaam de andere uitkoopt, spreken we niet meer van ‘erfenis’. Bekijk dan de andere types overdracht. Bij een overdracht in volle eigendom, geldt de renovatieverplichting.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
```

### flemish-residential-renovation-obligation p-35d1243f066e3dcfd751ce15 (cited by lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd, lk-2d802860-702a-4e76-97a7-696803d08197, lk-489c04b5-e517-4cd7-a846-e29697b65566, lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714)

```text
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Informatieverplichting voor verkoper en notaris
Iedereen die een residentieel gebouw met slechte energieprestatie (label E of F) in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
Indien er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Zodra de residentiële gebouweenheid die u huurt, verkocht wordt, zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor residentiële gebouwen geen verplichtingen in voor huurders.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ) en na het vestigen van erfpacht of opstalrecht, geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
Hierin wordt een onderscheid gemaakt voor het boetebedrag tussen residentiële en niet-residentiële gebouwen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met 200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5.000 euro.
```

### flemish-residential-renovation-obligation p-b134a154a60949b85135934a (cited by lk-1d897d7e-b2bf-4d66-9b14-70064b7985dd, lk-2d802860-702a-4e76-97a7-696803d08197, lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-489c04b5-e517-4cd7-a846-e29697b65566, lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714)

```text
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Indien het label niet tijdig behaald wordt, kan een administratieve geldboete opgelegd worden van 500 euro tot 200.000 euro. Er wordt dan een nieuwe termijn opgelegd waarbinnen het label moet behaald worden.
Bijzondere situaties
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Geldt de renovatieverplichting voor een residentieel beschermd gebouw (erfgoed)?
Een woongebouw dat een beschermd monument, stads- of dorpsgezicht is of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, is vrijgesteld van de renovatieverplichting voor residentiële gebouwen.
Vallen een vakantiewoning of een tweede verblijf onder de renovatieverplichting?
Ja, de renovatieverplichting geldt voor alle residentiële gebouweenheden. Het maakt daarbij dus niet uit of er al dan niet een domicilie gevestigd is of er al dan niet permanente bewoning is en of er al dan niet een recreatief karakter is. De renovatieverplichting geldt dus ook voor vakantiewoningen en tweede verblijven.
Geldt de renovatieverplichting ook bij de aankoop van 1 appartement binnen een gebouw met mede-eigendom?
Ja. Het renoveren tot label D of beter is een wettelijke verplichting voor elk appartement dat vanaf 2023 wordt aangekocht, ook als de andere appartementen niet van eigenaar veranderen. Voor de renovatie kunnen werken nodig zijn aan delen van het gebouw die eigendom zijn van de gemeenschap, zoals de schildelen of collectieve verwarming.
Wettelijk verplichte werken kunnen beslist worden met een gewone meerderheid (50% + 1).
Het weigeren van deze werken is voor de andere eigenaren geen goede zaak. Op termijn zal ook hun appartement verkocht worden en onder de renovatieverplichting vallen. Het blokkeren van de nodige energetische renovatiewerken aan de gemeenschappelijke delen doet dus de toekomstige waarde van alle appartementen in het gebouw verminderen.
Als op de algemene vergadering niet de nodige meerderheid zou behaald worden om wettelijk verplichte werken uit te voeren, bvb. dakisolatie of de renovatieverplichting, kan de mede-eigenaar naar de vrederechter gaan om een beslissing die hem een persoonlijk nadeel oplevert, nietig te laten verklaren.
Wat als er ook een niet-residentiële functie voorkomt in de woning of het appartement, bijv. een dokterspraktijk?
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten. Om te weten of een gebouweenheid onder de residentiële of onder de niet-residentiële renovatieverplichting valt, wordt er gekeken naar de hoofdbestemming. Dit is de bestemming die de grootste bruikbare vloeroppervlakte inneemt.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid sowieso niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming gelijk is aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel kan bepaald worden, is de hoofdbestemming van de gebouweenheid niet-residentieel en valt de gebouweenheid onder de niet-residentiële renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
```

### flemish-residential-renovation-obligation p-dd6f01cf80e41036f8b8a44a (cited by lk-2d802860-702a-4e76-97a7-696803d08197, lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-fe2d9d1b-a9d5-4750-acbf-cb08b78df714)

```text
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Lees deze pagina in:
English
Ook interessant
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Test-uw-EPC - Simuleer of vergelijk het EPC-label van een woningTest-uw-EPC - Simuleer of vergelijk het EPC-label van een woning
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)Toekomstgericht renoveren - Zo maak je jouw huis energiezuinig (Testaankoop)
Verplichtingen voor niet-residentiële gebouwen
Verplichtingen voor niet-residentiële gebouwenVerplichtingen voor niet-residentiële gebouwen
Minimaal EPC-label vanaf 2030
Minimaal EPC-label vanaf 2030Minimaal EPC-label vanaf 2030
Sluit definitie
```

### flemish-energy-decree-2009 p-b21fe7f91539dd10aba46014 (context by lk-2d802860-702a-4e76-97a7-696803d08197, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
...
```

### flemish-energy-decree-2009 p-ff5763e6b81d210559a1a562 (cited by lk-2d802860-702a-4e76-97a7-696803d08197, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
§ 1. Als het VEKA vaststelt dat in strijd met artikel 11.2/2.1 de door de Vlaamse Regering vastgestelde minimale eisen voor een renovatie of het minimale energieprestatielabel bij residentiële gebouwen of niet-residentiële gebouwen niet werden gerespecteerd, dan kan het VEKA aan de natuurlijke persoon of de rechtspersoon op wie de verplichting rust per gebouweenheid die niet voldoet een administratieve geldboete opleggen:
1° voor een niet-residentiële gebouweenheid: van 500 euro tot en met
200.000 euro;
2° voor een residentiële gebouweenheid: van 500 euro tot en met 5000 euro..
Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd.
Als de natuurlijke persoon of de rechtspersoon bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen, als bedoeld in het eerste lid. Als nog steeds niet aan de verplichting werd voldaan, bedraagt in afwijking van het eerste lid, 2°, de maximumboete voor residentiële gebouweenheden in dat geval bij herhaling 10.000 euro.Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2/2.1 vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-6aa9115e9b0b8acc9f73d64f (context by lk-2d802860-702a-4e76-97a7-696803d08197, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-residential-renovation-obligation p-2bba655b0097d1c45c42cadb (cited by lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae)

```text
Gedaan met laden. U bevindt zich op: Renovatieverplichting voor residentiële gebouwen
Renovatieverplichting voor residentiële gebouwen
Sinds 1 januari 2023 geldt de renovatieverplichting voor residentiële gebouwen, dus voor eengezinswoningen en appartementen.
Alle woningen en appartementen die vanaf 2023 zijn aangekocht met label E of F, moeten verplicht gerenoveerd worden naar label D of beter, binnen een bepaald aantal jaren na aankoop (of andere overdracht).
Aangekondigde wijzigingen van renovatieverplichting
In het Vlaamse regeerakkoord 2024-2029 zijn de onderstaande wijzigingen aangekondigd.
De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028) wordt afgeschaft.
De termijn voor de uitvoering van de werkzaamheden om aan de renovatieplicht te voldoen en de termijn om de bewijsstukken bij Ingrijpende Energetische Renovaties (IER) aan te leveren, wordt verhoogd naar 6 jaar (in plaats van 5 jaar). Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar. Deze maatregel werd al finaal goedgekeurd op 12/12/2025.
Voor de renovatieplicht bij residentiële gebouwen wordt een genuanceerd handhavingskader uitgewerkt.
Voor wie?
Nieuwe eigenaars van energieverslindende woongebouwen (met een EPC-label E of F) worden verplicht om binnen de 6 jaar na aankoop (of andere overdracht (open definitie) ) of na vestigen van erfpacht of opstalrecht, de woning grondig energetisch te renoveren tot minimaal EPC-label D. Dit moet bewezen worden met een nieuw EPC.
De renovatieplicht geldt:
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, zoals een aankoop, schenking, …
bij het vestigen van een opstalrecht of het vestigen van een erfpacht
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een residentiële bestemming, dan geldt de renovatieverplichting voor residentiële gebouwen. Het maakt niet uit wat de latere plannen zijn met de woning of appartement.
per akte. Koopt u nu een woning, dan moet u binnen de 6 jaar een bepaald EPC-label halen. Als u deze woning verkoopt binnen deze termijn, moet de nieuwe koper binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
voor een wooneenheid, niet voor een volledig appartementsgebouw, en niet voor collectieve onderdelen (bv. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen).
Voor collectieve woongebouwen. Ook studentenhuizen en kamerwoningen met gemeenschappelijke voorzieningen vallen onder de renovatieverplichting voor residentiële gebouwen. Gemeenschappelijke voorzieningen zijn bijvoorbeeld een gedeelde keuken of badkamer.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verleden werd op 1 februari 2024 dan moet voor 1 februari 2030 aan de verplichting voldaan zijn. (Opgelet: de renovatieverplichting is voor zowel de lopende als de nieuwe overdrachten verhoogd van 5 jaar naar 6 jaar..)
Langetermijnpad na 2024?
```

### flemish-residential-renovation-obligation p-0839ea832fcea1d7cb933ae0 (cited by lk-388e2baf-ac41-4b8d-bd31-200a54d19de3, lk-969239e1-8e6c-4c6d-b8e3-3c53999f33ae)

```text
Aangekondigde wijzigingen van de renovatieplicht
In het Vlaamse regeerakkoord 2024-2029 zijn wijzigingen van de renovatieplicht aangekondigd. De renovatieplicht wordt beperkt tot op het huidige niveau van label D. Het verdere verstrengingspad (dat gepland was vanaf 2028, zie hieronder) wordt afgeschaft.
Langetermijnpad
Label D is een eerste tussenstap.
Stel dat u in 2023 een woning koopt met label F. U bent verplicht om deze te renoveren tot label D binnen de vijf jaar (2028). Als u de woning (met label D) opnieuw verkoopt in 2030, dan zal de nieuwe eigenaar opnieuw moeten renoveren, nu tot minstens label C of beter. Renoveer dus bij voorkeur nu al tot label A. Zo bent u nu al klaar voor de toekomst.
Label A is het einddoel voor iedere woning of appartement tegen 2050. Het langetermijnpad werd vastgelegd met verstrengingen in 2028, 2035, 2040 en 2045.
Gepland langetermijnpad en te behalen label binnen de 6 jaar na aankoop, bij aankoop vanaf:
Stap 1/12028
voor woningen: label C
voor appartementen: label C
Stap 1/12035
voor woningen: label B
voor appartementen: label C
Stap 1/12040
voor woningen: label A
voor appartementen: label B
Stap 1/12045
voor woningen: label A
voor appartementen: label A
Schema van het langetermijnpad voor eengezinswoningen
```

### flemish-nonresidential-renovation-obligation p-a9214ca26b4ce482ab2913d6 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
Stap 1/12024
EPC NR verplicht voor alle publieke en overheidsgebouwen
Sinds 1 januari 2024 moeten alle grote niet-residentiële gebouweenheden in publieke gebouwen en overheidsgebouwen beschikken over een EPC voor niet-residentiële gebouwen.
Het huidige EPC Publiek kan dus niet langer gebruikt worden om aan de verplichtingen voor publieke gebouwen te voldoen. Voor publieke gebouwen met een bruikbare vloeroppervlakte groter dan 250m² geldt bovendien een uithangplicht.
Uitzondering voor kleine niet-residentiële publieke gebouwen: om aan de uithangplicht te voldoen, kan tot uiterlijk 1 januari 2025 een EPC Publiek gebruikt worden, op voorwaarde dat de metingen opgestart zijn voor 1 januari 2023 en dat het EPC uiterlijk op 1 februari 2024 werd ingediend. Nadien kan enkel nog een EPC kNR of een EPC NR gebruikt worden.
Stap 1/12025
EPC NR verplicht voor alle grote niet-residentiële gebouweenheid (met een vloeroppervlakte groter dan 1000 m²)
Vanaf 1 januari 2025 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m² over een EPC NR beschikken, ongeacht verkoop (of andere overdrachten) of verhuur.
Stap 1/12026
EPC NR verplicht voor alle grote niet-residentiële gebouwen
Vanaf 1 januari 2026 moet elke grote niet-residentiële gebouweenheid met een bruikbare vloeroppervlakte kleiner dan 1000 m² over een EPC NR beschikken, ongeacht verkoop (en andere overdrachten) of verhuur.
Stap 1/12028
Minimaal label E voor publieke en overheidsgebouwen
Vanaf 1 januari 2028 moeten alle grote gebouweenheden van publieke gebouwen en overheidsgebouwen (behalve voor gemeenschapsonderwijs en gesubsidieerd onderwijs) over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Stap 1/12030
Minimaal Label E voor elke grote niet-residentiële gebouweenheid
Vanaf 1 januari 2030 moet elke grote niet-residentiële gebouweenheid over een geldig EPC NR beschikken, waaruit blijkt dat minimaal een label E behaald wordt.
Om te voorkomen dat gebouwen die gesloopt worden nog een EPC moeten laten opmaken, voorziet de Vlaamse overheid in een uitzondering op de algemene EPC-verplichting (bovenstaande puntjes 2024, 2025 en 2026, 2028 en 2030). Gebouwen waarvoor een sloopvergunning werd verleend, moeten niet voldoen aan de EPC-plicht. De eigenaar (of erfpachter/opstalhouder) meldt dit uiterlijk één maand voor het EPC vernieuwd moet worden en bewijst binnen 6 jaar dat de sloopwerken werden voltooid. Let op: deze uitzondering geldt niet in geval van overdracht (bovenstaand puntje 2023). Bij elke verkoop, ruil, schenking of inbreng in een rechtspersoon blijft een EPC NR nodig.
Voorbeelden:
u verkoopt in 2024 een niet-residentieel gebouw: u zal op het moment dat het gebouw te koop wordt aangeboden een EPC NR moeten hebben en op het moment van overdracht zal het EPC NR aan de koper overhandigd moeten worden.
```

### flemish-nonresidential-renovation-obligation p-449b15b4d242690870e003f8 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
u bezit een niet-residentieel gebouw van 1800 m²: voor 1 januari 2025 moet u een EPC NR laten opmaken (algemene verplichting tot het hebben van een EPC NR). Tenzij het gebouw wordt gesloopt en er een sloopvergunning werd verleend. In dat geval moet u geen EPC NR laten opmaken.
u verkoopt in 2026 een niet-residentieel gebouw van 600 m²: uw gebouw beschikt al over een EPC NR (algemene verplichting voor het hebben van een EPC NR).
Nieuwbouweenheden
Nieuwe eenheden met een geldig EPC Bouw kunnen dat EPC Bouw gebruiken om te voldoen aan de EPC-verplichting. Merk op: een eenheid die voldoet aan de nieuwbouweisen, voldoet niet automatisch aan het minimale label voor het EPC NR. Dat laatste kan immers alleen aangetoond worden op basis van gebruiksgegevens, welke voor een nieuw gebouw niet bekend zijn.
Financiële steun
Er zijn heel wat maatregelen om financieel te steunen bij de renovatie:
Subsidies aan ondernemingen voor energiebesparende maatregelen
Subsidies aan ondernemingen voor energiebesparende maatregelenSubsidies aan ondernemingen voor energiebesparende maatregelen
Overzicht van de financiële steun voor de energetische renovatie van een niet-residentieel gebouw
Situaties waarvoor de renovatieverplichting geldt
De renovatieverplichting geldt:
voor elke niet-residentiële gebouweenheid (open definitie) die vanaf 1 januari 2022 wordt overgedragen,
bij het verlijden van authentieke aktes van een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom (zoals een aankoop, of andere overdracht (open definitie) ).
bij het vestigen van een opstalrecht of erfpacht op alle gebouweenheden met een niet-residentiële bestemming.
voor de feitelijke toestand op het moment van het verlijden van de akte of het vestigen van het opstalrecht of erfpacht. Heeft de eenheid op het moment van overdracht een niet-residentiële bestemming, dan geldt de renovatieverplichting voor niet-residentiële gebouwen. Hoe de gebouweenheid na verkoop zal worden gebruikt, of welke functie de eenheid daarna zal krijgen, speelt geen rol.
De termijn van 6 jaar start op de datum van het verlijden van de authentieke akte of op de datum van het vestigen van het opstalrecht of de erfpacht. Voorbeeld: als de akte verlijdt op 1 februari 2026 dan moet vóór 1 februari 2032 aan de renovatieverplichting voldaan zijn.
Overdrachten waarvoor de renovatieverplichting WEL/NIET geldt
Type overdracht Renovatie-
verplichting? Toelichting
Notariële akten met declaratieve werking Renovatie-
```

### flemish-nonresidential-renovation-obligation p-c2f308e27cda6bcac8716eac (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
verplichting
geldt niet Bij akten met een declaratieve werking geldt de renovatieverplichting niet
Verkoop, ruil, schenking of inbreng in een rechtspersoon
in volle eigendom
Renovatie-
verplichting
geldt wel
Bij elke notariële akte waarbij sprake is van overdracht van volle eigendom is de renovatieverplichting van toepassing.
Het maakt niet uit hoe groot het eigendomsaandeel is dat wordt overgedragen. Ook als slechts een bepaald percentage in volle eigendom wordt overgedragen, is de renovatieverplichting van toepassing.
Het maakt niet uit over welk type transactie het gaat: een schenking, ruil, verkoop, uit onverdeeldheid treden of ander type. Van zodra er overdracht is van volle eigendom via notariële authentieke akte, treedt de renovatieverplichting in werking.
Het moet gaan om volle eigendom, dus de combinatie vruchtgebruik én naakte eigendom samen. Wordt enkel het vruchtgebruik of enkel de naakte eigendom overgedragen, dan is de renovatieverplichting niet van toepassing.
Enkel voor residentiële gebouwen is een specifieke uitzondering voorzien op de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom tussen natuurlijke personen in geval van scheiding, beëindiging van samenwoning en een specifieke vorm van uit onverdeeldheid treden.
Overdracht van opstalrecht
of erfpacht aan
een derde partij
Renovatie-
verplichting
geldt wel Het Energiebesluit bepaalt in Artikel 9.3.1 §1 dat, naast het vestigen van een opstalrecht of erfpacht, ook het overdragen van een opstalrecht of erfpacht onder het toepassingsgebied van de renovatieverplichting valt.
Verlenging van opstalrecht
of erfpacht Renovatie-
```

### flemish-nonresidential-renovation-obligation p-8631ffa049d7bd30de2feea5 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
verplichting
geldt niet
Bij een verlenging van een opstalrecht of erfpacht tussen dezelfde partijen, is de renovatieverplichting niet van toepassing.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1 over het recht van opstal en erfpacht.
Inbreng of overdracht van
een bedrijfstak of algemeenheid
Renovatie-
verplichting
geldt wel
Volgens de principes die omschreven staan in Omzendbrief OMG/VEKA 2022/1, vallen deze overdrachtsvormen binnen het toepassingsgebied van de renovatieverplichting.
Erfenis Renovatie-
verplichting
geldt niet
Een erfenis valt niet onder een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom. De renovatieverplichting is dus niet van toepassing bij een erfenis.
Let wel, een erfenis zal er niet voor zorgen dat een lopende renovatieverplichting komt te vervallen. Vindt een erfenis plaats tijdens de 6-jarige looptijd van een renovatieverplichting, dan moet de erfgenaam of nieuwe eigenaar binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar moest voldoen.
Fusie of opslorping Renovatie-
verplichting
geldt niet Zowel bij fusie als bij opslorping is de renovatieverplichting niet van toepassing.
(Partiële) splitsing Renovatie-
verplichting
```

### flemish-nonresidential-renovation-obligation p-0b622a04a81e93b2c3818fe5 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
geldt niet
Bij een splitsing is de renovatieverplichting niet van toepassing.
De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen (WVV) gelijkgesteld aan een splitsing. Dus ook bij een partiële splitsing geldt de renovatieverplichting niet.
Meer daarover in de Omzendbrief OMG/VEKA 2022/1.
‘Share Deal’ Renovatie-
verplichting
geldt niet
Bij een share deal is er sprake van een overdracht of verkoop van aandelen.
Enkel het aandeelhouderschap van een vennootschap verandert. Het vastgoed van de vennootschap ondergaat geen transactie en blijft bij dezelfde rechtspersoon (namelijk de vennootschap in kwestie).
Bijzondere situaties
Wat als er slechts één niet-residentiële gebouweenheid in een gebouw verkocht wordt?
De renovatieverplichting blijft beperkt tot de onderdelen van de gebouweenheid (open definitie) die overgedragen worden.
Renovatiemaatregelen worden om praktische en bouwtechnische redenen echter eerder op gebouwniveau genomen dan op gebouweenheidsniveau. Bijvoorbeeld: het plaatsen van dakisolatie of het vervangen van een collectieve verwarmingsinstallatie.
Minimaal maatregelenpakket
Voor het minimale maatregelenpakket betekent dit dat de gebouweenheden die niet overgedragen worden en de collectieve delen (vb. gemeenschappelijke dakdelen, installaties die ook andere eenheden koelen of verwarmen) niet aan de renovatieverplichting voor niet-residentiële gebouwen moeten voldoen.
Minimaal energielabel
Voor het minimale energielabel betekent dat:
Als een individuele eenheid die deel uitmaakt van een groter gebouw overgedragen wordt, moet die niet voldoen aan het minimale energielabel C (voor kleine niet-residentiële gebouwen) maar wel minimaal energielabel D behalen binnen de 6 jaar na overdracht. Voor het minimumaandeel hernieuwbare energie van 5% (voor grote niet-residentiële gebouwen) geldt een volledige vrijstelling.
Eenheden die samen een volledig niet-residentieel gebouw vormen én in totaliteit overgedragen worden, moeten aan het minimale energielabel of het minimale aandeel hernieuwbare energie voldoen.
Wat als er ook andere dan niet-residentiële gebouweenheden (vb. industrie) voorkomen?
```

### flemish-nonresidential-renovation-obligation p-e8925d7d1da59dd9e835164c (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13, lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
Een gebouweenheid (open definitie) kan verschillende bestemmingen huisvesten.
De gebouweenheid valt onder het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen, als de gebouweenheid een niet-residentiële hoofdbestemming heeft.
Wanneer is de hoofdbestemming ‘niet-residentieel’?
Wat de hoofdbestemming is van een gebouweenheid, hangt af van de oppervlakte die de verschillende functies innemen binnen de gebouweenheid.
Als de delen van de eenheid waar een industriële activiteit plaatsvindt meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid innemen, is de hoofdbestemming van de gebouweenheid industrie en valt de gebouweenheid niet onder het toepassingsgebied van de renovatieverplichting.
In alle andere gevallen geldt dat de hoofdbestemming van de gebouweenheid gelijkgesteld wordt aan de bestemming die de grootste bruikbare vloeroppervlakte beslaat. Als er geen grootste aandeel in de bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming van de gebouweenheid niet-residentieel.
Voorbeelden
Voorbeeld van gebouweenheid met als verdeling van de bruikbare vloeroppervlakte: Moet deze gebouweenheid voldoen aan de renovatieverplichting?
25% heeft de bestemming ‘niet-residentieel’
75% heeft de bestemming ‘industrie’ Nee.
De hoofdbestemming van de gebouweenheid is ‘industrie’, want meer dan 70% van de bruikbare vloeroppervlakte van de gebouweenheid heeft een industriële bestemming.
55% heeft de bestemming ‘niet-residentieel’
45% heeft de bestemming ‘wonen’ Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële bestemming beslaat de grootste oppervlakte.
35% heeft de bestemming ‘niet-residentieel’
65% heeft de bestemming ‘industrie’
Ja.
De hoofdbestemming van de gebouweenheid is ‘niet-residentieel’, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte.
50% heeft de bestemming ‘niet-residentieel’
50% heeft de bestemming ‘wonen’ Ja.
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-883972d4fd90e42815fdae35 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
1. Algemeen
Sinds 1 januari 2022 moeten alle niet-residentiële gebouwen en eenheden binnen de vijf jaar na het verlijden van de akte voor overdracht in volle eigendom, het vestigen of overdragen van een recht van opstal of van een erfpacht, voldoen aan vier energetische renovatiemaatregelen (i.e. dakisolatie, beglazing, centrale warmte-opwekkers voor ruimteverwarming en koelinstallaties). Bijkomend moet een minimale energieprestatie behaald worden binnen de vijf jaar na het verlijden van de authentieke akte. De invulling van deze verplichting verschilt voor kleine en grote niet-residentiële gebouw(eenheden). Kleine niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen met een akte verleden vanaf 1 januari 2022 moeten daarnaast ook een energieprestatielabel C halen. Kleine niet-residentiële eenheden in gebouwen die niet in totaliteit worden overgedragen vanaf 1 januari 2023, moeten binnen vijf jaar na overdracht minimaal energieprestatielabel D behalen. Grote niet-residentiële gebouwen en eenheden die in totaliteit worden overgedragen waarbij de akte wordt verleden vanaf 1 januari 2023, moeten bijkomend voldoen aan een minimaal aandeel hernieuwbare energie van 5%.
Bijkomend treedt vanaf 1 januari 2023 de renovatieverplichting voor residentiële gebouwen in werking. De residentiële gebouwen die notarieel worden overgedragen in volle eigendom of waarop een vestiging of overdracht gebeurt van een recht van opstal of van een erfpacht, moeten binnen de vijf jaar na het verlijden van de akte minimaal energieprestatielabel D behalen.
Deze omzendbrief geeft meer duiding bij de draagwijdte van het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen. De renovatieverplichting voor residentiële gebouwen treedt vanaf 1 januari 2023 in werking. Vanaf die datum wordt Omzendbrief OMG/VEKA 2021/1 van 17 december 2021 opgeheven.
2. Toepassingsgebied
Deze omzendbrief is van toepassing op alle gebouwen en gebouweenheden die tot het toepassingsgebied van de renovatieverplichting voor residentiële en niet-residentiële gebouwen behoren.
Wat betreft de instanties behorende tot de Vlaamse overheid en instanties waarop de Vlaamse overheid controle uitoefent, kan het gaan om gebouwen of gebouweenheden van:
- De Vlaamse overheid
o Het Vlaams Parlement en autonome diensten onder toezicht van het Vlaams Parlement
o De Vlaamse Regering
o De Vlaamse administratie, zoals bepaald in artikel I.3, 2° van het Bestuursdecreet
o Provinciegouverneurs en arrondissementscommissarissen
o De Vlaamse openbare instellingen opgesomd in artikel I.3, 4° van het Bestuursdecreet
o De Vlaamse adviesorganen zoals bepaald in artikel I.3, 3° van het Bestuursdecreet
o De Vlaamse administratieve rechtscolleges
- De lokale overheden
o Gemeenten
o Districten
o Provincies
o Openbare centra voor maatschappelijk welzijn
```

### flemish-renovation-obligation-circular-omg-veka-2022-1 p-e5d0a6be45e5193416b10c54 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
o Samenwerkingsvormen
o Intergemeentelijke onderwijsverenigingen
o Welzijnsverenigingen
o Autonome verzorgingsinstellingen
o Verzelfstandigde agentschappen opgericht door een provincie of gemeente
o Polders en wateringen
o Besturen van erkende kerk- of geloofsgemeenschappen van erkende erediensten
- Andere instellingen met een publieke taak die voldoen aan al de kenmerken vermeld in artikel I.3, 6° van het Bestuursdecreet.
3. Onderwerp
In artikel 9.3.1 en artikel 9.3.4 van het Energiebesluit wordt het toepassingsgebied van de renovatieverplichtingen voor residentiële gebouwen en niet-residentiële gebouwen omschreven als “het verlijden van de authentieke akte bij een notariële overdracht in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht”. Deze Omzendbrief handelt over de draagwijdte van de begrippen ‘recht van opstal’ en ‘erfpacht’ binnen het toepassingsgebied van de renovatieverplichting voor residentiële gebouwen en niet-residentiële gebouwen. Daarnaast wordt ook meer duiding gegeven hoe omgegaan moet worden met de renovatieverplichting voor niet-residentiële gebouwen in geval van een ‘partiële splitsing’. Voor de ‘fusie’, ‘overneming’ en ‘splitsing’ wordt in het Energiedecreet al omschreven dat deze buiten het toepassingsgebied van de renovatieverplichting vallen.
3.1 Recht van opstal en erfpacht
Bij het nieuw vestigen van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid tussen verschillende partijen, valt het residentieel of niet-residentieel gebouw of de gebouweenheid binnen het toepassingsgebied van de renovatieverplichting.
Bij de overdracht van een recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid aan een derde partij, valt het residentieel of niet-residentieel gebouw of de gebouweenheid eveneens binnen het toepassingsgebied van de renovatieverplichting.
Wanneer een reeds bestaand(e) recht van opstal of erfpacht op een residentieel of niet-residentieel gebouw of gebouweenheid louter wordt verlengd tussen dezelfde partijen, valt dit gebouw niet binnen het toepassingsgebied van de renovatieverplichting. Artikel 9.3.1 en 9.3.4 van het Energiebesluit bepalen namelijk dat bij het “vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht” het gebouw binnen het toepassingsgebied van de renovatieverplichting voor niet-residentiële gebouwen valt. Een verlenging van een bestaand(e) recht van opstal of erfpacht kan hierbij niet beschouwd worden als het “vestigen” van een recht van opstal of erfpacht. Op deze wijze wordt ook vermeden dat gebouwen die geen overgang van de zakelijke rechten van de ene partij naar de andere partij doormaken, onderworpen worden aan een renovatieverplichting.
3.2 Partiële splitsing
Een splitsing wordt door het Energiedecreet uitgesloten van het toepassingsgebied van de renovatieverplichting. De ‘partiële splitsing’ wordt in het Wetboek van Vennootschappen en Verenigingen gelijkgesteld aan een splitsing. Hieruit volgt dat ook de partiële splitsing niet tot het toepassingsgebied van de renovatieverplichting behoort.
4. Inwerkingtreding
Deze omzendbrief heeft uitwerking met ingang van 1 januari 2023.
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

### flemish-energy-decree-2010 p-ee957b3fdd557d6fbe00279c (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§ 5. Als bij de controle, vermeld in artikel 13.1.4 van het Energiedecreet van 8 mei 2009, blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, vervalt het energieprestatiecertificaat bouw in kwestie. Als een nieuwe EPB-aangifte wordt ingediend, wordt ook een nieuw energieprestatiecertificaat bouw verstrekt.
```

### flemish-energy-decree-2010 p-5eb3bef47bdb76d4e93dd815 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§1. Niet-residentiële gebouwen en niet-residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus :
1° als voor dakisolatie de minimale R-waarde van 0,75 m2K/W niet gehaald wordt op de datum van het verlijden van de authentieke akte, wordt dakisolatie met een maximale U-waarde van 0,24 W/m2K geplaatst;
2° aanwezig enkel glas wordt vervangen door beglazing met een maximale U-waarde 1 W/m2K;
3° aanwezige centrale warmteopwekkers die deel uitmaken van een installatie voor ruimteverwarming die ouder dan vijftien jaar zijn op de datum van het verlijden van de authentieke akte, worden vervangen door een nieuwe warmteopwekker, tenzij kan worden aangetoond dat de installatie voor ruimteverwarming aan de minimale installatie-eisen voor renovatie, zoals beschreven in Bijlage XII van dit besluit, voldoet. Als er een aardgasnet aanwezig is in de straat, mag daarbij geen nieuwe stookolieketel geplaatst worden.
4° Koelinstallaties die ouder zijn dan vijftien jaar op de datum van het verlijden van de authentieke akte en gebruik maken van koelmiddelen op basis van ozonlaagafbrekende stoffen, zoals omschreven in titel II, hoofdstuk 1.1, artikel 1.1.2 van het VLAREM of gebruik maken van koelmiddelen met een GWP-waarde van minstens 2500, berekend volgens de methodiek vastgelegd in bijlagen I, II en IV van EU-verordening 517/2014, worden verplicht vervangen door koelinstallaties die geen gebruik maken van dergelijke koelmiddelen.
Niet-residentiële eenheden die deel uitmaken van een groter gebouw waarbij niet alle eenheden worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen alleen voor de individuele onderdelen van die eenheid aan de verplichtingen, vermeld in het eerste lid. Verschillende niet-residentiële eenheden die samen een niet-residentieel gebouw vormen en waarbij het gebouw in totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, voldoen voor alle onderdelen aan de verplichtingen, vermeld in het eerste lid.
Niet-residentiële gebouwen en niet-residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat niet-residentiële gebouwen of een energieprestatiecertificaat bij de bouw, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid. In geval het gaat over kleine niet-residentiële eenheden komt ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of een energieprestatiecertificaat residentiële gebouwen in aanmerking.
```

### flemish-energy-decree-2010 p-2163353dacfe20a89d31ad49 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§2. Naast de verplichtingen vermeld in paragraaf 1 behalen kleine niet-residentiële eenheden die samen een niet-residentieel gebouw vormen, die in totaliteit worden verkocht, geruild, geschonken of ingebracht in een rechtspersoon en waarbij de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2022, bijkomend binnen zes jaar vanaf de datum van de authentieke akte ook een energieprestatiecertificaat kleine niet-residentiële gebouwen of residentiële gebouwen met een minimaal energieprestatielabel C, afhankelijk van de bestemming van de gebouweenheid.
In afwijking van het eerste lid behaalt elke kleine niet-residentiële eenheid het volgende minimaal energieprestatielabel:
1° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2023:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label D als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
2° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2028:
a) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
3° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht plaatsvindt vanaf 1 januari 2035:
a) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label C als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
4° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2040:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label B als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is;
5° als de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of het overdragen van een opstalrecht of het vestigen of het overdragen van een erfpacht plaatsvindt vanaf 1 januari 2045:
a) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat volledig niet-residentieel is en in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarop een recht van erfpacht of opstal wordt gevestigd of overgedragen;
b) label A als de kleine niet-residentiële eenheid in een gebouw ligt dat niet in zijn totaliteit wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon of waarbij niet op alle eenheden een recht van erfpacht of opstal wordt gevestigd of overgedragen, of als het gebouw in kwestie niet volledig een niet-residentieel gebouw is.
```

### flemish-energy-decree-2010 p-981f9de02d8dd171f9b4b6a6 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
§5. In afwijking van paragraaf 1, paragraaf 2 en paragraaf 4, moet, voor een niet-residentieel gebouw of een niet-residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is waaruit blijkt dat aan alle eisen, vermeld in paragraaf 1, eerste en tweede lid, paragraaf 2, en paragraaf 4, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het niet-residentieel gebouw of de niet-residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-bdb3ba48f2d6c801703815bc (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
In afwijking van artikel 9.3.1 zijn niet-residentiële gebouwen die binnen zes jaar na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom of na de vestiging of overdracht van de erfpacht of de vestiging of overdracht van het opstalrecht worden gesloopt vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 is een niet-residentieel gebouw dat een beschermd monument is, deel uitmaakt van een stads- of dorpsgezicht of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed, vrijgesteld van de verplichtingen vermeld in artikel 9.3.1, §1 en §2.
In afwijking van artikel 9.3.1 is het vestigen of overdragen van een opstalrecht of erfpacht op het dak van een niet-residentieel gebouw vrijgesteld van de renovatieverplichting, vermeld in artikel 9.3.1.
In afwijking van artikel 9.3.1 kan de minister voorzien in een vrijstelling van de renovatieverplichting voor niet-residentiële tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn. De minister kan hierbij een onderscheid maken naargelang het type van verplaatsbare constructie.
De minister kan nadere regels vaststellen over de wijze waarop aangetoond wordt dat het niet-residentiële gebouw onder de uitzonderingen, vermeld in het eerste tot en met vierde lid valt.
```

### flemish-energy-decree-2010 p-63ce7e93b188b2bc53636011 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
Residentiële gebouwen en residentiële eenheden voldoen binnen uiterlijk zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht aan de volgende minimale energieprestatieniveaus:
1° de authentieke akte wordt verleden vanaf 1 januari 2023: label D;
2° de authentieke akte wordt verleden vanaf 1 januari 2028:
a) label C in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
3° de authentieke akte wordt verleden vanaf 1 januari 2035:
a) label B in geval van eengezinswoningen en collectieve woongebouwen;
b) label C in geval van een appartement;
4° de authentieke akte wordt verleden vanaf 1 januari 2040:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label B in geval van een appartement;
5° de authentieke akte wordt verleden vanaf 1 januari 2045:
a) label A in geval van eengezinswoningen en collectieve woongebouwen;
b) label A in geval van een appartement.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht samengevoegd wordt met een ander gebouw of andere gebouweenheid, behaalt het nieuw verkregen gebouw of gebouweenheid, met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen vermeld in dit artikel of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
In geval een gebouw of gebouweenheid dat valt onder de verplichtingen, vermeld in dit artikel, binnen de zes jaar na de datum van het verlijden van de authentieke akte bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, het vestigen of overdragen van een opstalrecht of het vestigen of overdragen van een erfpacht opgesplitst wordt in meerdere gebouwen of gebouweenheden, behalen alle gebouwen of gebouweenheden met behoud van de toepassing van artikel 9.3.4, artikel 9.3.5 en artikel 9.3.6, de vooropgestelde eisen, vermeld in dit artikel, of in geval van bestemmingswijziging, vermeld in artikel 9.3.7.
Residentiële gebouwen en residentiële eenheden beschikken binnen zes jaar vanaf de datum van de authentieke akte over een nieuw energieprestatiecertificaat residentiële gebouwen of een energieprestatiecertificaat bij de bouw dat slaat op het hele gebouw of gebouweenheid.
In afwijking van het tweede lid moet voor een residentieel gebouw of een residentiële eenheid waarvoor op het moment van het verlijden van de authentieke akte reeds een geldig energieprestatiecertificaat beschikbaar is met een label waardoor op dat moment reeds aan de verplichting, vermeld in het eerste lid, is voldaan binnen zes jaar vanaf de datum van de authentieke akte geen energieprestatiecertificaat worden opgemaakt. Die eigenaar, opstalhouder of erfpachter van het residentieel gebouw of de residentiële eenheid in kwestie mag echter de in het energieprestatiecertificaat vermelde installaties of constructies alleen wijzigen of vervangen voor zover die wijzigingen of vervangingen elk op zich minstens dezelfde prestaties leveren die in het energieprestatiecertificaat of haar bijlagen vermeld werden.
```

### flemish-energy-decree-2010 p-cd898b843bd279c5965ecddd (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
...
```

### flemish-energy-decree-2010 p-d16733db86b5d91cd6bb3562 (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
De verplichtingen zoals vermeld in artikel 9.3.1 worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Wanneer er meerdere eigenaars, opstalhouders of erfpachters zijn, rust deze verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-2df7698c0dd533daccfc6c6a (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
In afwijking van artikel 9.2.10/2 kan tot uiterlijk 1 januari 2025 voor publieke gebouwen met een bruikbare vloeroppervlakte van maximaal 500 m2 een bestaand nog geldig energieprestatiecertificaat voor publieke gebouwen gebruikt worden om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
In afwijking van het eerste lid vervalt de geldigheid van het energieprestatiecertificaat voor publieke gebouwen als er een energieprestatiecertificaat voor niet-residentiële gebouwen of een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt wordt.
Als de metingen voor de opmaak van het energieprestatiecertificaat publieke gebouwen opgestart zijn voor 1 januari 2023, mag het EPC publieke gebouwen door de energiedeskundige uiterlijk op 1 februari 2024 ingediend worden en kan de gebruiker het EPC publieke gebouwen gebruiken onder de voorwaarden, vermeld in het eerste en tweede lid, om te voldoen aan de verplichting, vermeld in artikel 9.2.10/2.
```

### flemish-energy-ministerial-decision p-8ae631de0c04b79e0bda4e77 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
Titel 7/1. Renovatieverplichting (18/11/2024 - ...)
```

### flemish-energy-ministerial-decision p-1ef7dd0038f80793a0e3108f (cited by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
Artikel 93/1. ( 18/11/2024 - ... )
Tijdelijke verplaatsbare constructies die niet op permanente wijze met de grond verankerd zijn, zijn vrijgesteld van de renovatieverplichting voor niet-residentiële en residentiële gebouwen, vermeld in respectievelijk artikel 9.3.1 en 9.3.4 van het Energiebesluit van 19 november 2019.
```

### flemish-energy-ministerial-decision p-eefd681904ae816f391b5ef3 (context by lk-4160b06e-7988-43dd-a4b5-86e905631c13)

```text
Titel 8. Opheffingsbepalingen (... - ...)
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (cited by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
- plaatsing van nieuwe dak- of zolderisolatie voor (in)direct verwarmde ruimtes met Rd ≥ 4,5 m²K/W, eventueel
samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4
Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de
bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de
asbestverwijderingswerken correct zijn gemeld toevoegen.
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst is:
- verwijdering van asbesthoudende materialen in de dakbedekking of in het onderdak4
- een overzetdak, op voorwaarde dat de oorspronkelijke dakbedekking geen asbest bevat
- afbraak en plaatsing van dakstructuren en vervanging door draagkrachtige elementen (bv. kepers), incl. de
draagvloeren voor hellende/platte daken, de houten dakconstructie, de dakplaten en de hellingslagen
- plaatsing van onderdak bij hellende daken met het oog op wind- en waterdichtheid
- plaatsing van waterdichte bedekking, bv. dakpannen, leien, roofing, riet
- preventieve en curatieve behandeling van houten dakstructuren tegen zwammen en insecten (bv. drenken,
injecteren met schimmel- en insectendodende producten)
- plaatsing van dakdoorbrekingen zoals dakramen en lichtkoepels met Ug ≤ 1,0 W/m²K3 en lichtkokers
- vervanging en plaatsing van dakgoten en afvoerpijpen. Ook de bekleding van bestaande dakgoten indien
samen met nieuwe waterdichte dakbedekking
- hellingschape of hellingsbeton bij de plaatsing van plat dak
- schouwwerken die gecombineerd zijn met werken aan draagstructuur/dakbedekking
KOMT NIET IN AANMERKING
```

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (cited by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
- dakrenovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 4,5 m²K/W5
- afwerking binnenkant van dak (bv. gipsplaten)
- natte of droge kalkbepleistering (gyproc) op muren en plafonds
- afdak boven een niet-gesloten ruimte, bijvoorbeeld boven een terras
- vervangen van een deel van de dakbedekking door zonnepanelen
- reinigen van de dakbedekking en het voorzien van een waterdichte verflaag/coating
- wegnemen en terugplaatsen van zonnepanelen
- overzetdak over asbesthoudende dakbedekking
- isolatie zoldervloer na isolatie hellend dak van dezelfde ruimte (en omgekeerd)
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- nieuw geplaatst isolatiemateriaal: oppervlakte, merk en type, lambdawaarde, Rd-waarde
- glas van dakramen en lichtkoepels: oppervlakte en Ug-waarde
Buitenmuur
KOMT IN AANMERKING
enkel werken aan buitenmuren van (in)direct verwarmde ruimtes
isolatiewerken:
- navulling bestaande spouwmuur (spouwmuurisolatie) volgens STS 71-1
- plaatsing isolatie langs binnenkant van buitenmuur, met Rd ≥ 2 m²K/W, door gecertificeerd aannemer of
aannemer begeleid door architect
```

### mvp-contractor-information-sheet p-8c948d8513502838dffde146 (cited by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
- plaatsing isolatie langs buitenkant van buitenmuur met Rd 3 ≥ m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- verwijdering van asbesthoudende gevelbekleding4
- afbraak en plaatsing van borstweringen en balustrades bij balkons
- herstelling van betonrot bij balkons
- voegen van een nieuw aangebrachte gevelsteen
- dorpels, gevelplinten en venstertabletten
- afbraak en opbouw van buitenmuren, incl. dragende en steunende elementen
instructies voor aannemers SNELSTARTKAART 5/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- naakte gemeenschappelijke muren (wachtmuren) waartegen niet gebouwd is/wordt
- bouwuitbreidingen, inclusief het afbreken en verplaatsen van een buitenmuur om de woning te vergroten
- plaatsing gevelsteen, gevelbekleding (bv. leien, pannen, plaatmateriaal, volkern, schroten…) en
gevelbepleistering (bv. siliconenhars, kurk…), indien isolatie langs buitenkant van de buitenmuur
- verwijderen oude spouwmuurisolatie bij het aanbrengen van nieuwe spouwmuurisolatie
- verbreden dakranden
KOMT NIET IN AANMERKING
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W (isolatie langs de binnenkant van
```

### mvp-contractor-information-sheet p-4ac06c04c5e6d20a8f4c55e3 (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
de buitenmuur) of 3 m²K/W (isolatie langs de buitenkant van de buitenmuur) 5
- werken aan gemeenschappelijke muren waar langs beide kanten tegen gebouwd is
- behandeling tegen optrekkend vocht door waterkerende laag of injectie muren (zie categorie
voorbereidingswerken isolatie)
- behandeling tegen kelder- en huiszwam, incl. verwijderen aangetast hout, reinigen aangetaste delen,
vervangen verwijderd hout en chemische behandeling oppervlakken (zie categorie voorbereidingswerken
isolatie)
- (isolatie)werken aan gemeenschappelijke buitenmuren van gesloten/halfopen bebouwing
- kaleien
- spuitkurk indien niet samen aangebracht met nieuwe buitenmuurisolatie
- natte of droge bepleistering op binnenkant van buitenmuur (gips-, kalk-, en leembepleistering), ook niet
wanneer de isolatie langs de binnenkant van de buitenmuur wordt geplaatst
- bevloering van balkon
- muurbekledingen (lambriseringen), coatings, waterdichte cementeringen, elektro-osmose...
- siliconenharsbepleistering of andere niet-kalkgebonden bepleistering
- uitslijpen en hervoegen van een bestaande gevel
- vloer- en wanddrainage, pompinstallaties en pompputten
- na-isolatie van al deels geïsoleerde spouwen
- afwerking van buitenmuren (gevelbekleding) bij bestaande isolatie of nieuwe spouwmuurisolatie
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
```

### mvp-contractor-information-sheet p-1a9de43adb7ae662175dc82e (cited by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
- nieuw geplaatste isolatie via spouw: merk, type, lambdawaarde en spouwbreedte, opgevulde
muuroppervlakte
- nieuw geplaatste isolatie langs binnen- of buitenkant: geïsoleerde oppervlakte, merk, type en Rd-waarde
Vloer
KOMT IN AANMERKING
isolatiewerken
- plaatsing van nieuwe vloerisolatie op volle grond of op plafond van kelder/verluchte ruimte onder een
verwarmde ruimte, met Rd ≥ 2 m²K/W
renovatiewerken, op voorwaarde dat er voldoende nieuwe isolatie geplaatst wordt/werd:
- fundering en behandeling stabiliteitsproblemen
- afbraak en opbouw van draagvloer op gelijkvloers
- aanbrengen van dekvloer (chape) op gelijkvloers
- asbestverwijdering
- wapening
KOMT NIET IN AANMERKING
- renovatie zonder plaatsing voldoende nieuwe isolatie
- een (bijkomende) isolatielaag met een Rd-waarde van minder dan 2 m²K/W5
- afwerking met vloerbekleding (tegels, parket, laminaat, vinyl…)
- werken aan vloeren van tussenverdiepingen (= binnenrenovatie)
- ondervloer (bv. bij laminaat)
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
- vloer- en wanddrainage, incl. plaatsing van pompinstallaties of pompputten.
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte
5
Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL.
instructies voor aannemers SNELSTARTKAART 6/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Ramen en deuren
KOMT IN AANMERKING
enkel ramen en deuren van (in)direct verwarmde ruimtes
vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,
garagepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn
beglazing:
- plaatsing van hoogrendementsglas, transparante kunststofplaten (polycarbonaat) en lichtkoepels met een
U(g) waarde van maximum 1 W/m²K
- beglazing van voorzetramen die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
buitenschrijnwerk
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (context by lk-539fb210-c6d8-4956-a3f0-921d3d10f745)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3cf81c80075861fa8b37649b (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 13. Aan artikel 6.4.1/1/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2020, worden de volgende wijzigingen aangebracht:
1° in het negende lid wordt tussen de woorden "opheffing ervan" en de zinsnede ", werd toegekend," de zinsnede "bij het besluit van de Vlaamse Regering van 18 september 2020" ingevoegd;
2° er wordt een tiende lid toegevoegd, dat luidt als volgt:
"De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1dec4f426eea355038b59452 (cited by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 14. In artikel 6.4.1/1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 18 september 2020 en vervangen bij het besluit van de Vlaamse Regering van 18 december 2020, worden de volgende wijzigingen aangebracht:
1° in § 1 wordt tussen het vijfde en het zesde lid een lid ingevoegd, dat luidt als volgt:
"De aanvraag van de uitbetaling van de premie wordt ingediend uiterlijk binnen twaalf maanden na het verstrijken van de termijn van vijf jaar, vermeld in het vierde lid."
2° in § 3, tweede lid, wordt een punt 4° toegevoegd dat luidt als volgt:
"4° de aanvraag van de premie voor de met betrekking tot de op de eindfactuur, vermeld in punt 2°, gedane investeringen wordt ingediend voor 1 juli 2022.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (cited by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3db2f3bea7950706818ca601 (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 16. Artikel 6.4.1/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 18 september 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/2. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering voor andere werkzaamheden dan de werkzaamheden, vermeld in artikel 6.4.1/1 en 6.4.1/1/1, met een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premieaanvraag indienen.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2c4b16bdbb1d0b19149b207 (cited by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:
"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-21339a0f505b75968765ccb6 (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 32. In artikel 12.3.7 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "artikel 6.4.1/1, eerste lid, 1°, artikel 6.4.1/1/2, artikel 6.4.1/4, artikel 6.4.1/5, § 1, 1° " vervangen door de zinsnede "artikel 6.4.1/1 en artikel 6.4.1/5".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-98d317152e7839fe62291aa9 (cited by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 33. Artikel 12.3.8 van hetzelfde besluit, opgeheven bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt opnieuw opgenomen in de volgende lezing:
"Art. 12.3.8. In afwijking van artikel 6.4.1/6, § 5 van het Energiebesluit van 19 november 2010, kunnen de premies die voor 1 januari 2023 worden aangevraagd, worden uitbetaald voor facturen die zijn gedateerd in de periode van 27 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6f5ed7b4cbfc92756f8c29b4 (context by lk-ebb0a008-8d96-4223-866c-79e67f86cb91)

```text
Art. 34. Aan titel XII, hoofdstuk III van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 10 december 2021, wordt een artikel 12.3.27 toegevoegd, dat luidt als volgt:
"Art. 12.3.27. In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen hoger is dan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 3°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, van de Vlaamse Codex Wonen van 2021, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.
In afwijking van artikel 6.4.1/1 komen beschermde afnemers van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, in aanmerking voor de tegemoetkomingen, vermeld in artikel 5.191, § 3, tweede lid, 2°, voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4°, op voorwaarde dat de eindfactuur voor de investering dateert van voor 1 juli 2022 en de aanvraag van de premie is ingediend uiterlijk op 31 december 2022.".
Hoofdstuk 3. - Wijzigingen van het Besluit Vlaamse Codex Wonen van 2021
```

### flemish-nonresidential-renovation-obligation p-9e9906b1789bf3262c1b895f (cited by lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
De hoofdbestemming is niet-residentieel, want er is geen industriële bestemming in deze gebouweenheid en de niet-residentiële en residentiële delen zijn exact even groot.
25% heeft de bestemming niet-residentieel
20% heeft de bestemming wonen
55% heeft de bestemming industrie Ja.
De hoofdbestemming is niet-residentieel, want de industriële bestemming binnen de gebouweenheid beslaat minder dan 70% van de bruikbare vloeroppervlakte (waardoor de hoofdbestemming per definitie niet industrie kan zijn) en het niet-residentiële deel binnen de gebouweenheid is groter dan het aandeel ‘wonen’.
Geldt de renovatieverplichting voor een niet-residentieel beschermd gebouw (erfgoed)?
Als het niet-residentieel gebouw een beschermd monument is, stads- of dorpsgezicht, of voorkomt op de vastgestelde inventaris van bouwkundig erfgoed gelden niet alle onderdelen van de renovatieverplichting:
het is vrijgesteld van de verplichtingen rond dakisolatie, beglazing, centrale opwekkers voor ruimteverwarming en koelinstallaties.
en zijn de kleine gebouweenheden ook vrijgesteld van het voldoen aan het minimaal energielabel.
Wat bij slopen en bij tijdelijke constructies?
Wat binnen de 6 jaar na het verwerven wordt gesloopt, moet niet voldoen aan de renovatieverplichting.
Tijdelijke verplaatsbare constructies, die minder dan 2 jaar in gebruik worden genomen, moeten niet voldoen aan de renovatieverplichting.
Wat als het gebouw binnen de 6 jaar verandert van eigenaar?
De koper, erfpachter, opstalhouder of ontvanger van de schenking moet dan binnen de resterende termijn voldoen aan de eisen waaraan de vorige eigenaar of houder van de zakelijke rechten moest voldoen.
Een erfenis valt niet onder een notariële overdracht in volle eigendom en moet dus niet standaard aan de renovatieverplichting voldoen. Echter, bij een erfenis die plaatsvindt tijdens de looptijd van de renovatieverplichting moet de erfgenaam/legataris binnen de resterende termijn voldoen aan de eisen waaraan de erflater moest voldoen.
Wetgeving
Energiedecreet artikel 11.2/2.1.
Informatieverplichting voor verkoper en notaris
Iedereen die een niet-residentieel gebouw met een slecht label (F of slechter) in volle eigendom notarieel overdraagt of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit ook vermelden dat er een renovatieverplichting op het gebouw rust.
Op die manier wordt de potentiële koper geïnformeerd over de verplichtingen die op het gebouw rusten.
```

### flemish-nonresidential-renovation-obligation p-ed14a6eac1d42ff9215f7963 (cited by lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
Als er een renovatieverplichting van toepassing is op het gebouw, moet dit ook vermeld worden in de onderhandse akte (compromis) en de authentieke akte.
Situatie als huurder
Van zodra de niet-residentiële gebouweenheid die u huurt, verkocht wordt (of een andere overdracht (open definitie) plaatsvindt), zal de nieuwe eigenaar actie moeten ondernemen om aan de verplichtingen te voldoen. De huurder zal daarbij rekening moeten houden met eventuele hinder tijdens werken aan het gebouw.
Doorgaans houden de nieuwe voorwaarden voor niet-residentiële gebouwen geen verplichtingen in voor huurders.
Bij een gebouw dat casco verhuurd wordt en waarbij de huurder bijvoorbeeld een koelinstallatie plaatst om het gebouw te koelen, zal de huurder moeten instaan voor de uitvoering van de maatregel die gericht is op de koelinstallatie.
Sancties
Het Vlaams Energie- en Klimaatagentschap start de handhavingsprocedure:
als er 6 jaar na verkoop (en andere overdrachten (open definitie) ), opstalrecht of erfpacht geen EPC aanwezig is,
of als uit het beschikbare EPC blijkt dat er niet aan de vereiste energieprestatieniveaus is voldaan.
De gevolgen voor u:
als u de renovatieverplichting niet naleeft, riskeert u een administratieve geldboete van 500 euro tot 200.000 euro.
de boete heft de verplichting niet op: het Vlaams Energie- en Klimaatagentschap legt meteen een nieuwe termijn vast waarbinnen u aan de verplichting moet voldoen.
Wetgeving
Toepassingsgebied renovatieverplichting niet-residentiële gebouwen: Energiebesluit artikel 9.3.1
Uitzonderingen: Energiebesluit artikel 9.3.2
Sancties: Energiedecreet artikel 13.4.9/1
Definities
Definitie niet-residentieel: Energiebesluit artikel 1.1.1, 72°/0/1
Definitie kleine niet-residentiële eenheid: Energiebesluit artikel 1.1.1, 60°/1
Definitie hoofdbestemming: Energiebesluit artikel 1.1.1, 47°/2/1
```

### flemish-nonresidential-renovation-obligation p-d0c55c26db7aed05cd9b23a3 (context by lk-f5315db3-619f-4536-af95-9863d78ce906)

```text
Definitie gebouweenheid: Energiedecreet artikel 1.1.3, 56°/0
Lees deze pagina in:
English
Contact
Vraag over de inhoud op deze pagina? Stel uw vraag via dit contactformulier.
Ook interessant
Renovatieverplichting voor residentiële gebouwen
Renovatieverplichting voor residentiële gebouwenRenovatieverplichting voor residentiële gebouwen
EPC van een niet-residentiële gebouweenheid (EPC NR)
EPC van een niet-residentiële gebouweenheid (EPC NR)EPC van een niet-residentiële gebouweenheid (EPC NR)
Energieprestatie-eisen voor aanbestedende overheden en entiteiten
Energieprestatie-eisen voor aanbestedende overheden en entiteitenEnergieprestatie-eisen voor aanbestedende overheden en entiteiten
Sluit definitie
```

