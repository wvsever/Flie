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
  "seconds": 14.1,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-13b1c926-bba4-4a4f-a08b-6c931c884baa

- inputSha256: `0aee6019e68a23bd65348b8d560bf78b93300af61337aa17048af7f038f61cfa`
- dependencyDigests: `{}`
- passages: royal-decree-2019-12-20/p-7f3dc1cf59eaaa7a87db41d0 (cited), royal-decree-2019-12-20/p-42026e3cd2de244e09c79c0a (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13b1c926-bba4-4a4f-a08b-6c931c884baa","kind":"reference","title":"Royal decree 20 December 2019 executing the Recovery Code: publication and legal basis","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2019-12-20","passageId":"p-7f3dc1cf59eaaa7a87db41d0","quote":"(BS: 24.12.2019 - Numac : 2019042912 )"},{"id":"e2","sourceId":"royal-decree-2019-12-20","passageId":"p-7f3dc1cf59eaaa7a87db41d0","quote":"ingevoegd bij de wet van 13 april 2019, de artikelen 2, § 2, 15, § 1, derde lid, 18, § 1, eerste lid, 26, eerste en tweede lid, 53, 55, §§ 1, 2 en 5, 57, 69 en 84, tweede lid;"},{"id":"e3","sourceId":"royal-decree-2019-12-20","passageId":"p-7f3dc1cf59eaaa7a87db41d0","quote":"Gelet op het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406"},{"id":"e4","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"actor":{"text":"Royal decree of 20 December 2019.","evidenceIds":["e1"]},"action":{"text":"Executes, among others, arts. 53, 55 §§1, 2 and 5 and 57 of the Code of amicable and forced recovery of tax and non-tax claims (inserted by the Act of 13 April 2019) and refers to the royal decree of 27 December 2007 that it amends.","evidenceIds":["e2","e3"]},"timing":[{"text":"Published in the Belgian Official Gazette on 24 December 2019.","evidenceIds":["e1"]}],"limitations":["Read from the archived FisconetPlus consolidated text of the royal decree of 20 December 2019 (art. 22 of the archived text: in force 1 January 2020; chapter 2 replaced by the royal decree of 17 December 2024, in force 1 February 2025, per the FisconetPlus note). The consolidation date of the archived copy and later amendments were not verified.","Art. 18 of the archived text repeals arts. 207 to 209 KB/WIB 92 and arts. 14 to 17 amend the royal decree of 27 December 2007 to refer to art. 53 of the Recovery Code; those passages are outside this package. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e4"],"note":"Art. 22 of the royal decree of 20 December 2019: in force on 1 January 2020. The archived consolidation shows an amendment (1 February 2025) for chapter 2 only, not for the preamble quoted here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0ce378a-fcee-42ec-80e2-80a47157d01c

- inputSha256: `8af0019b03d069c7b1e51461f3b39e2ebe115af719aebb682cb22a990091c5b9`
- dependencyDigests: `{}`
- passages: royal-decree-2019-12-20/p-481fa43f0a11ad55bb956bfc (context), royal-decree-2019-12-20/p-f5c373016690ee52151dbea2 (cited), royal-decree-2019-12-20/p-e83170d74390b5bbea6b0c5f (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0ce378a-fcee-42ec-80e2-80a47157d01c","kind":"financial","title":"Royal decree 20 December 2019 art. 6 §1: contractor's refund request for excess tax withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2019-12-20","passageId":"p-f5c373016690ee52151dbea2","quote":"De persoon op wiens schuldvordering het gestorte bedrag werd ingehouden kan, wanneer zijn achterstallige fiscale en niet-fiscale schulden volledig zijn aangezuiverd"},{"id":"e2","sourceId":"royal-decree-2019-12-20","passageId":"p-f5c373016690ee52151dbea2","quote":"een aanvraag om teruggaaf van het overschot van de gedane stortingen indienen."},{"id":"e3","sourceId":"royal-decree-2019-12-20","passageId":"p-f5c373016690ee52151dbea2","quote":"De aanvraag dient inzonderheid te vermelden de naam, het adres en in voorkomend geval het ondernemingsnummer van degene die de inhouding en de storting heeft gedaan, de datum van die storting indien bekend"},{"id":"e4","sourceId":"royal-decree-2019-12-20","passageId":"p-f5c373016690ee52151dbea2","quote":"De aanvraag om teruggaaf geschiedt door middel van een formulier"},{"id":"e5","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"actor":{"text":"Contractor on whose claim the paid amount was withheld.","evidenceIds":["e1"]},"action":{"text":"May request from the receiver a refund of the excess of the payments made, on the prescribed form, stating the withholder's identity, the payment date if known and amount, and the invoice date, number and amount excluding VAT.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Only once its tax and non-tax arrears have been fully settled.","evidenceIds":["e1"]}],"limitations":["Read from the archived FisconetPlus consolidated text of the royal decree of 20 December 2019 (art. 22 of the archived text: in force 1 January 2020; chapter 2 replaced by the royal decree of 17 December 2024, in force 1 February 2025, per the FisconetPlus note). The consolidation date of the archived copy and later amendments were not verified.","Art. 6 §2 (refund within two months of a regular request) and §3 are outside this package. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e5"],"note":"Art. 22 of the royal decree of 20 December 2019: in force on 1 January 2020. The archived consolidation shows an amendment (1 February 2025) for chapter 2 only, not for art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0fc10b2-0065-42e5-afa8-65c686772a74

- inputSha256: `ff3b63339b308da9afed52c67f0add823de21e0af536b62eadd5ac809c3dd598`
- dependencyDigests: `{}`
- passages: royal-decree-2019-12-20/p-c9ed53316e1749c472f80593 (context), royal-decree-2019-12-20/p-8e89e9c6ca7c708e2a610d93 (cited), royal-decree-2019-12-20/p-6f39d30424f9eaacd8f03d30 (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0fc10b2-0065-42e5-afa8-65c686772a74","kind":"exception","title":"Royal decree 20 December 2019 art. 12: prior good-faith offences disregarded after four clean calendar years","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2019-12-20","passageId":"p-8e89e9c6ca7c708e2a610d93","quote":"De vorige overtredingen die bedoeld zijn in punt B van artikel 11 worden niet in aanmerking genomen"},{"id":"e2","sourceId":"royal-decree-2019-12-20","passageId":"p-8e89e9c6ca7c708e2a610d93","quote":"wanneer geen enkele overtreding werd bestraft voor de laatste vier kalenderjaren die het kalenderjaar voorafgaan waarin de nieuwe overtreding moet worden bestraft."},{"id":"e3","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"actor":{"text":"Administration setting an administrative fine under the art. 11 scale for offences against the Recovery Code.","evidenceIds":["e1"]},"action":{"text":"Disregards previous offences of category B (not due to bad faith or intent to evade) when fixing the fine level.","evidenceIds":["e1"]},"conditions":[{"text":"No offence was sanctioned in the last four calendar years preceding the calendar year in which the new offence is to be sanctioned (text: 'moet worden bestraft').","evidenceIds":["e2"]}],"timing":[{"text":"Four calendar years look-back.","evidenceIds":["e2"]}],"limitations":["Read from the archived FisconetPlus consolidated text of the royal decree of 20 December 2019 (art. 22 of the archived text: in force 1 January 2020; chapter 2 replaced by the royal decree of 17 December 2024, in force 1 February 2025, per the FisconetPlus note). The consolidation date of the archived copy and later amendments were not verified.","Art. 11 scale (read outside this package: EUR 50 to EUR 1,250 for category B, EUR 1,250 for bad faith) and art. 13 (definition of a repeat offence) were read in the archived HTML but are not cited. Flie computes no fines. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e3"],"note":"Art. 22 of the royal decree of 20 December 2019: in force on 1 January 2020. The archived consolidation shows an amendment (1 February 2025) for chapter 2 only, not for art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7

- inputSha256: `19ff1cc0e7e36333756c563c0fd652d1598d55d0c4146070e6405ef41995a491`
- dependencyDigests: `{}`
- passages: royal-decree-2019-12-20/p-2ad200e11330f1427e0894f3 (context), royal-decree-2019-12-20/p-acdb6aca85fc273087f0f1d7 (cited), royal-decree-2019-12-20/p-dbdfa269947dca0a504f4077 (context), royal-decree-2019-12-20/p-527b6e3115979ecdcfa1eef4 (context), royal-decree-2019-12-20/p-f7c3a3bb004328cfc277118c (cited), royal-decree-2019-12-20/p-44a91f0fc1ef827b9c0f6dc6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7","kind":"obligation","title":"Royal decree 20 December 2019 art. 4: paying the tax withholding under art. 55 of the Recovery Code","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2019-12-20","passageId":"p-acdb6aca85fc273087f0f1d7","quote":"Het krachtens artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen ingehouden bedrag moet worden gestort bij de ontvanger"},{"id":"e2","sourceId":"royal-decree-2019-12-20","passageId":"p-acdb6aca85fc273087f0f1d7","quote":"De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door storting of overschrijving op de financiële rekening van de ontvanger"},{"id":"e3","sourceId":"royal-decree-2019-12-20","passageId":"p-acdb6aca85fc273087f0f1d7","quote":"Op het stortings- of overschrijvingsbewijs moeten achtereenvolgens het ondernemings-nummer, het bedrag en de datum van de factuur waarop de betaling van de inhouding betrekking heeft, en de naam van de in tweede lid bedoelde aannemer worden vermeld."},{"id":"e4","sourceId":"royal-decree-2019-12-20","passageId":"p-acdb6aca85fc273087f0f1d7","quote":"Gelijktijdig met de vermelde storting of overschrijving, zendt degene die de storting moet verrichten, aan de ontvanger bedoeld in het eerste lid een afschrift van de facturen waarop de betaling betrekking heeft."},{"id":"e5","sourceId":"royal-decree-2019-12-20","passageId":"p-f7c3a3bb004328cfc277118c","quote":"Dit besluit treedt in werking op 1 januari 2020."}],"actor":{"text":"Person who withheld an amount under art. 55 of the Recovery Code on a payment to a contractor.","evidenceIds":["e1"]},"action":{"text":"Pay the withheld amount to the receiver of the FOD Finance collection service in charge of amounts due under arts. 53 to 59 of the Code, only by deposit or transfer to that receiver's account, stating in order the enterprise number, the amount and date of the invoice concerned and the contractor's name, and send the receiver a copy of the invoices.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"At the same time as the payment to the contractor; invoice copies are sent simultaneously with the deposit or transfer.","evidenceIds":["e2","e4"]}],"limitations":["Read from the archived FisconetPlus consolidated text of the royal decree of 20 December 2019 (art. 22 of the archived text: in force 1 January 2020; chapter 2 replaced by the royal decree of 17 December 2024, in force 1 February 2025, per the FisconetPlus note). The consolidation date of the archived copy and later amendments were not verified.","Successor of art. 207 KB/WIB 92 as replaced by the royal decree of 27 December 2007. The 15% rate and trigger are in art. 55 of the Code, not here. Art. 5 (certificate valid twenty days) is outside this package. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e5"],"note":"Art. 22 of the royal decree of 20 December 2019: in force on 1 January 2020. The archived consolidation shows an amendment (1 February 2025) for chapter 2 only, not for art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01

- inputSha256: `aa94e990576f47df04f29e7bb3e6876a7aea31c55348dee733a7d82eab126837`
- dependencyDigests: `{}`
- passages: royal-decree-2023-04-07/p-c8dd043f66699d8e7b1f5f0b (context), royal-decree-2023-04-07/p-8499fda7633b752f7cb07012 (cited), royal-decree-2023-04-07/p-77172b15604b636b629289cf (context), royal-decree-2001-01-25/p-33cb258f1f8e074dfe7b2d65 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), royal-decree-2023-04-07/p-3e2acf8ad30d7a358b065ecc (cited), royal-decree-2023-04-07/p-b1e84b8714e043461d9307fc (context), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2023-04-07/p-6fe996fac710615354b96193 (cited), royal-decree-2023-04-07/p-070ee5fd3b249d801c1a803e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01","kind":"exception","title":"Royal decree of 25 January 2001 arts. 50quinquies and 50septies: a collective agreement in each competent joint committee may set the content and detailed rules of the basic safety training and exemptions for workers who show they acquired the knowledge otherwise, and a sectoral training body may give it but must also admit self-employed persons; employers and self-employed persons established in another EU member state are exempt from the training duty if they show comparable conditions set in that member state","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2023-04-07","passageId":"p-8499fda7633b752f7cb07012","quote":"Art. 50quinquies. De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"royal-decree-2023-04-07","passageId":"p-8499fda7633b752f7cb07012","quote":"arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen"},{"id":"e3","sourceId":"royal-decree-2023-04-07","passageId":"p-8499fda7633b752f7cb07012","quote":"De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de basisveiligheidsopleiding die zij verstrekken."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-b2a40388aa5d26d62593c74e","quote":"Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan"},{"id":"e5","sourceId":"royal-decree-2023-04-07","passageId":"p-3e2acf8ad30d7a358b065ecc","quote":"zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding"},{"id":"e6","sourceId":"royal-decree-2023-04-07","passageId":"p-3e2acf8ad30d7a358b065ecc","quote":"de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun werknemers;"},{"id":"e7","sourceId":"royal-decree-2023-04-07","passageId":"p-3e2acf8ad30d7a358b065ecc","quote":"de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"werkgever, werknemers en zelfstandigen.]1"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een"},{"id":"e11","sourceId":"royal-decree-2023-04-07","passageId":"p-6fe996fac710615354b96193","quote":"Dit besluit treedt in werking op 15 april 2023."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Joint committees competent for employers and workers active on sites; sectoral training bodies; employers and self-employed persons established in another EU member state.","evidenceIds":["e1","e6","e7"]},"action":{"text":"A collective agreement concluded in each competent joint committee may set the content and detailed rules of the basic safety training and the conditions for exempting workers who show they acquired its knowledge and skills in another way.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the joint committee has a sectoral training body, that body may be charged with organising and giving the training, and must also admit self-employed persons.","evidenceIds":["e4","e3"]}],"exceptions":[{"text":"The duties of art. 50bis §§ 1 to 3 and 50sexies do not apply to employers established in another EU member state (for their workers and when they work on site themselves) and to self-employed persons established there, who can show compliance with comparable basic-safety-training conditions set in that member state.","evidenceIds":["e5","e6","e7","e10"]},{"text":"If such foreign employers, workers or self-employed persons choose to follow training organised by the sectoral body, they are treated like Belgian employers, workers and self-employed persons under the collective agreement.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Assigned passages p-b2a40388aa5d26d62593c74e (art. 50quinquies) and p-7aa60028a47ea8f1f503c0e7 (art. 50septies).","Research package rq-5afe615c334e6fdb4e33f2b64d09e0c2 (royal-decree-2023-04-07). Assigned passages p-8499fda7633b752f7cb07012 and p-3e2acf8ad30d7a358b065ecc (same articles in the amending decree).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Royal decree of 7 April 2023 (Justel consolidated Dutch text): its art. 1 inserted arts. 50bis to 50septies; in force 15 April 2023 (art. 3). The extracted HTML replaces some characters (section sign, degree sign, accented letters) with U+FFFD, so quotes from it avoid those characters.","The PC 124 collective agreement's rules for training followed in another EU country are in lk-178dea15-bd6a-4026-bab9-f6c81a58f637 and lk-9c22cd0e-38b7-4367-9da8-55d17be233e9; how they fit with art. 50septies was not compared in detail.","For Flie: a subcontractor or posted worker from another EU state may hold foreign proof; a training record should accept 'foreign comparable training' with a document, as the company's own assessment.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e11","e12"],"note":"Arts. 50quinquies and 50septies were inserted in the royal decree of 25 January 2001 by the royal decree of 7 April 2023, art. 1, in force on 15 April 2023 (art. 3). Art. 3 gave persons already working on sites on that date until 15 April 2024 to follow the training. The archived consolidation dates from 18 April 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7

- inputSha256: `a0827d4e16387550447209aa481613f2a6ec98d3201a93edd26af85f53f8f857`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-a05a4fff5edb6230f38cdfd0 (context), royal-decree-2024-07-17/p-6103db8a5140ebf49e5a18b8 (cited), royal-decree-2024-07-17/p-f5ec7d25df20e7e7089cc217 (context), dpa-advice-2024-05-programme-act-withholding/p-86851764edbdfa73b35a76b7 (context), dpa-advice-2024-05-programme-act-withholding/p-c28070fc8a285fe5845d6974 (cited), dpa-advice-2024-05-programme-act-withholding/p-3448ccad51169ac9e0470095 (context), royal-decree-38-1967/p-598ed73ca5f65638c93131da (context), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (cited), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7","kind":"threshold","title":"RSVZ withholding database: data kept at most five years (royal decree no. 38 art. 15/1, § 2; the Report to the King adds that personal data and invoice data are included)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-6103db8a5140ebf49e5a18b8","quote":"de maximale bewaartermijn van de persoonsgegevens die in het kader van de inhoudingsplicht worden verwerkt in een gegevensbank (namelijk vijf jaar)."},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-6103db8a5140ebf49e5a18b8","quote":"Deze gegevensbank omvat niet enkel een overzicht van sociale schulden en de gegevens van de aannemers of onderaannemers, maar ook de facturatiegegevens die door het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen worden opgevraagd."},{"id":"e3","sourceId":"dpa-advice-2024-05-programme-act-withholding","passageId":"p-c28070fc8a285fe5845d6974","quote":"bepaalt dat gegevens met betrekking tot sociale schulden maximaal vijf jaar in de databank"},{"id":"e4","sourceId":"dpa-advice-2024-05-programme-act-withholding","passageId":"p-c28070fc8a285fe5845d6974","quote":"aanvrager het beginpunt van deze periode van 5 jaar aan te geven."},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-14a69a76698aa81f86c18665","quote":"Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"RSVZ/INASTI as operator of the withholding database, which according to the Report to the King holds an overview of social debts, contractor and subcontractor data and invoice data requested by RSVZ (the law text names the social debts of contractors and subcontractors and does not mention invoice data).","evidenceIds":["e2","e5"]},"action":{"text":"Keeps the data in the database for at most five years (law: 'Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank'; Report to the King: the personal data processed for the withholding duty).","evidenceIds":["e1","e5"]},"timing":[{"text":"The starting point of the five years is not stated in art. 15/1, § 2. SECONDARY (DPA advice 05/2024, not law): the Authority wrote 'Indien een periode van 5 jaar passend lijkt' (if, or while, a period of five years seems appropriate) and asked the applicant to state the starting point.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Maximum retention: five years.","evidenceIds":["e1","e5"]}],"limitations":["Explanatory report to the King; the binding period is in art. 15/1, § 2, second paragraph, of royal decree no. 38 (archived as royal-decree-38-1967), read on 9 December 2026 (see the follow-up below).","This limit concerns RSVZ's database, not how long a company must or may keep its own withholding records; Flie's retention periods need their own legal basis.","Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: art. 15/1, § 2, of royal decree no. 38 (archived as `royal-decree-38-1967`) was read now: RSVZ keeps a database of the social debts of contractors and subcontractors, may use the declaration-of-works database of art. 30bis, § 7, of the Act of 27 June 1969, and 'Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.' This confirms the five-year maximum. The article does not mention invoice data; that part of the condition comes from the report to the King only. Claims unchanged.","Follow-up 2026-12-10: DPA advice 05/2024 (`dpa-advice-2024-05-programme-act-withholding`, SECONDARY) was added (new condition). It asked for the start of the five-year period; the sentence of art. 15/1, § 2 read on 9 December 2026 ('Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank') states none, so from when the five years run stays unknown on the saved texts. This concerns RSVZ's database, not a company's records.","Fable review 2026-12-10: the condition on DPA advice 05/2024 said the five-year maximum 'was found acceptable in principle'; the advice only says 'Indien een periode van 5 jaar passend lijkt' before asking for the starting point, so the condition now quotes those words instead of stating an approval.","Since art. 142 of the Programme Act of 30 May 2026 the public listing is 'een voor het publiek toegankelijke gegevensbank' in § 4, while the five-year limit sits in § 2 for 'de gegevensbank'. The saved text does not say whether the § 4 public database is the same database and so subject to the same limit."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e6"],"note":"Art. 15/1 of royal decree no. 38, including § 2, was inserted by the Act of 22 December 2023, art. 65, in force on 1 July 2024 according to the Justel note. The change of 11 June 2026 (Act of 30 May 2026, art. 142) does not touch § 2. The date is for the law text; the Report to the King and the opinion of the Data Protection Authority are explanatory only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d62da0e5-763b-435a-9863-50f8a1043969

- inputSha256: `eb0abc35bae4e02af917801acd16998d52e079b386209a6b1a85b768502be7df`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d62da0e5-763b-435a-9863-50f8a1043969","kind":"deadline","title":"Royal decree no. 213 art. 7 § 2: without a union delegation, Saturday work needs a protocol of accession signed by the employer and at least one worker and co-signed by the regional union secretaries, who have 14 days to sign or refuse; the protocol is valid one year and renews tacitly","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens"},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest"},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken."},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken."},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comit"},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het protocol van toetreding tot de regeling is geldig voor de duur van"},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"jaar en wordt behoudens protest stilzwijgend hernieuwd."},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>"}],"actor":{"text":"PC 124 employer without a union delegation that wants to use the Saturday-work scheme of art. 7 § 2 (and, via art. 7 § 1, the 50 extra hours above 130).","evidenceIds":["e1"]},"action":{"text":"Signs a protocol of accession to the scheme together with at least one worker; the protocol must be co-signed by the regional union secretaries where present in the region.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the secretaries refuse, conciliation is sought through local consultation; failing that, the most diligent party brings the dispute before the joint committee's conciliation office.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The regional union secretaries have 14 days to sign or to state their refusal.","evidenceIds":["e3"]},{"text":"The protocol is valid for one year and is tacitly renewed unless there is a protest.","evidenceIds":["e6","e7"]},{"text":"§ 2 in its current form follows the Act of 23 April 2015 (in force 27 April 2015) for the 96-hour figure.","evidenceIds":["e8"]}],"quantities":[{"text":"14 days; one-year validity.","evidenceIds":["e3","e6","e7"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passage p-20dca576856104e5d0c74265 is art. 7. It is already cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e (art. 7 § 1: 180 hours, 20% supplement, union-delegation agreement for the first 130 hours) and lk-de12268b-a577-454e-9707-0dfe146fd270 (art. 7 § 2: 96 Saturday hours, three cases, 50% supplement, protocol and written voluntary agreement kept on site). Those claims are not repeated here; this proposition adds only the protocol deadlines, conciliation and validity.","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","The archived text renders 'één' as U+FFFD; quotes stop before it (the protocol is signed with 'minstens één arbeider' and valid for 'één jaar').","For Flie: a company setting could record the protocol date and its yearly renewal so that the office sees whether Saturday work rests on a valid protocol; Flie does not validate the protocol.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-04-27","evidenceIds":["e8"],"note":"Start of the current 96-hour wording of art. 7, § 2, of royal decree no. 213 (Act of 23 April 2015, art. 18). The protocol rules quoted here carry no later marker: art. 7 was replaced from 26 June 2008, and the 50 extra hours of § 1 date from 20 May 2010, so the protocol rules may have applied before this date. The change of 20 January 2022 concerns only § 1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c

- inputSha256: `6ddf691777252f358d604424d1df7d0b78e3306c0dfe09887fe84f4d46cbac32`
- dependencyDigests: `{}`
- passages: royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c","kind":"obligation","title":"Royal Decree No. 38 art. 15/1 § 6: contractor must withhold 15% when paying a subcontractor with self-employed social debts","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem\nverschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het\nRijksinstituut, volgens de door de Koning bepaalde regels."},{"id":"e2","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"in paragraaf 6 worden de woorden \"voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2\" vervangen door de woorden \"voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4\"."},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"actor":{"text":"A contractor (aannemer) paying all or part of the price for art. 30bis works to a subcontractor.","evidenceIds":["e1"]},"action":{"text":"Must withhold 15% of the amount owed, excluding VAT, at the time of payment and pay it to the RSVZ according to rules set by the King.","evidenceIds":["e1"]},"conditions":[{"text":"At the moment of payment, a publicly accessible database shows that the subcontractor has social debts.","evidenceIds":["e1"]},{"text":"The replaced § 4 (art. 142 of the Programme Act of 30 May 2026, in force 11 June 2026 per Justel) gives the public database evidential value for the § 6 duty; art. 142, 3° changed the database reference only in the first paragraph of § 6.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"At the time of payment.","evidenceIds":["e1"]}],"quantities":[{"text":"15% of the amount owed, excluding VAT.","evidenceIds":["e1"]}],"limitations":["Justel consolidated Dutch text (amendments published up to 1 June 2026) and the Justel copies of the Programme Act of 30 May 2026 and the royal decree of 25 November 2025 only; verify the authentic Belgisch Staatsblad publications and any amendment or implementing decree published after 1 June 2026 before relying on them.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","Confirmed 2026-12-08 against programme-act-2026 art. 142, 3°: it replaces only the words 'voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2', which occur in the first paragraph of § 6; this second paragraph still reads 'een voor het publiek toegankelijke gegevensbank'. The replaced § 4 creates one public database with evidential value 'voor de uitvoering van de in § 6 bedoelde verplichting', which covers both paragraphs of § 6 and supports reading this paragraph as the same database, but the text does not say so. The private-client exception of § 7 concerns clients and does not obviously apply here. The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e4"],"note":"Start of the current § 4 of art. 15/1 of royal decree no. 38 and of the § 6 reference to it (Act of 30 May 2026, art. 142), according to the Justel note. The contractor's duty in § 6, second paragraph, was not itself reworded. The article itself is in force since 1 July 2024 and an earlier wording applied before 11 June 2026. RSVZ guidance (not law) gives 30 October 2026 as the first day of actual withholding; no archived legal instrument sets that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a

- inputSha256: `95de9d702463d68b4727dcc7bb4d36716a76140e3ed50efdeaecaae37cd813df`
- dependencyDigests: `{}`
- passages: royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a","kind":"obligation","title":"Royal Decree No. 38 art. 15/1 § 6: client must withhold 15% when paying a contractor with self-employed social debts","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"dat hij sociale schulden heeft, is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"in paragraaf 6 worden de woorden \"voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2\" vervangen door de woorden \"voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4\"."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in "},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"}],"actor":{"text":"A client (opdrachtgever) paying all or part of the price for works within art. 30bis § 1, 1°, a) of the Law of 27 June 1969 to a contractor.","evidenceIds":["e1"]},"action":{"text":"Must withhold 15% of the amount owed, excluding VAT, at the time of payment and pay it to the RSVZ according to rules set by the King.","evidenceIds":["e3"]},"conditions":[{"text":"At the moment of payment, the public database referred to in § 4 shows that the contractor has social debts.","evidenceIds":["e2","e6","e7"]},{"text":"A contractor is listed in that database only after RSVZ's notice and fifteen calendar days without settlement or an instalment plan with its fund; the database has evidential value for the withholding duty.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Not applicable to a natural-person client who has the works carried out exclusively for private purposes.","evidenceIds":["e5"]}],"timing":[{"text":"Withholding is made at the time of payment; the King sets the period for imputing it to the social debts and the refund of any surplus.","evidenceIds":["e3","e4"]},{"text":"The reference to the § 4 database applies from 11 June 2026 according to the Justel note on art. 142 of the Programme Act of 30 May 2026.","evidenceIds":["e6","e9"]}],"quantities":[{"text":"15% of the amount owed, excluding VAT.","evidenceIds":["e3"]}],"limitations":["Justel consolidated Dutch text (amendments published up to 1 June 2026) and the Justel copies of the Programme Act of 30 May 2026 and the royal decree of 25 November 2025 only; verify the authentic Belgisch Staatsblad publications and any amendment or implementing decree published after 1 June 2026 before relying on them.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","Checked 2026-12-08: the reference to the § 4 database comes from art. 142, 3° of the Programme Act of 30 May 2026 (in force 11 June 2026 per the Justel note); the archived royal-decree-38-1967 already contains that wording. The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable. The payment rules are in royal-decree-2024-07-17. Interaction with RSZ (35%) and tax withholdings is outside this passage. Flie must not perform or claim to perform the withholding or payment without a reviewed rule and authorisation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e9"],"note":"Start of the current § 4 of art. 15/1 of royal decree no. 38 and of the § 6 reference to it (Act of 30 May 2026, art. 142), according to the Justel note. The record relies on both. The article itself is in force since 1 July 2024 and an earlier wording applied before 11 June 2026. RSVZ guidance (not law) gives 30 October 2026 as the first day of actual withholding; no archived legal instrument sets that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2927c93f-04ea-4a12-93be-570ac89d159b

- inputSha256: `2523a21cf4707aea452bb7ca4738d448a7fef7dce7cb886e5049bd0d7253ed06`
- dependencyDigests: `{}`
- passages: rsvz-withholding/p-c3fc03a5300664c21c6d5630 (context), rsvz-withholding/p-1240245f018e3618a0ddb72c (cited), rsvz-withholding/p-9bddda8c5a96cc9e748a5eaf (cited), programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context), programme-act-2026/p-74d8ff1a3571aa807755d5f4 (context), programme-act-2026/p-5769e094b53bee7945bbdfe1 (cited), programme-act-2026/p-d216b62af9b6c4206b22a63f (context), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), dlpa-withholding-self-employed-2026-10-01/p-234261845802ecc2b5a7d0f5 (context), dlpa-withholding-self-employed-2026-10-01/p-7c1d5dff22339172a4742dfb (cited), dlpa-withholding-self-employed-2026-10-01/p-abdb076a6b6c468fc4aefdd8 (context), dlpa-withholding-self-employed-2026-10-01/p-02f71e0ae418ca86e1188fe5 (context), dlpa-withholding-self-employed-2026-10-01/p-33c8a5fd6c24fb30cebeb275 (cited), dlpa-withholding-self-employed-2026-10-01/p-a1c29d4f3fec3af9eb3cc400 (context), liantis-rsvz-withholding/p-f8d825df830661651b38a6c4 (context), liantis-rsvz-withholding/p-42e1640fab4bce60885bc4d4 (cited), liantis-rsvz-withholding/p-ad29a8559e24bac338d3da2c (context), oeccbb-inasti-withholding-2026-10-26/p-b1209211899216a970c4b61c (context), oeccbb-inasti-withholding-2026-10-26/p-9225c39e4c3c859b1bd8a4c6 (cited), oeccbb-inasti-withholding-2026-10-26/p-214dd4e1e693052aadee6916 (context), oeccbb-inasti-withholding-2026-10-26/p-e033a047f270419287c36ddc (context), oeccbb-inasti-withholding-2026-10-26/p-30d77c2f99fc61e4d60d94c2 (cited), oeccbb-inasti-withholding-2026-10-26/p-2ef373184393e3bc381923fc (context), programme-act-2023-12-22/p-911c7fd057dff04ae445d016 (context), programme-act-2023-12-22/p-3d1f0c9994b16001a0e3ea78 (cited), programme-act-2023-12-22/p-cb0607041ddfbbee386cc898 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-2927c93f-04ea-4a12-93be-570ac89d159b","kind":"obligation","title":"RSVZ guidance: self-employed social-debt withholding of 15% applies from 30 October 2026","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026."},{"id":"e2","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren"},{"id":"e3","sourceId":"rsvz-withholding","passageId":"p-1240245f018e3618a0ddb72c","quote":"om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen."},{"id":"e5","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt."},{"id":"e6","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in "},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-5769e094b53bee7945bbdfe1","quote":"Publicatie: 1 juni 2026"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e10","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-7c1d5dff22339172a4742dfb","quote":"oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld en zal uiteindelijk vanaf 1 oktober 2026 in werking treden"},{"id":"e11","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-7c1d5dff22339172a4742dfb","quote":"De eerste effectieve inhoudingen op facturen kunnen worden toegepast vanaf 30 oktober 2026."},{"id":"e12","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-33c8a5fd6c24fb30cebeb275","quote":"16/09/2026"},{"id":"e13","sourceId":"liantis-rsvz-withholding","passageId":"p-42e1640fab4bce60885bc4d4","quote":"De invoering van deze maatregel was oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld naar 1 oktober 2026."},{"id":"e14","sourceId":"liantis-rsvz-withholding","passageId":"p-42e1640fab4bce60885bc4d4","quote":"vaststelling van een sociale schuld door het RSVZ vanaf 1 oktober 2026, verwittiging van de betrokken onderneming, termijn om de schuld te regelen, enz."},{"id":"e15","sourceId":"liantis-rsvz-withholding","passageId":"p-42e1640fab4bce60885bc4d4","quote":"betekent dit concreet dat de inhoudingen op facturen vanaf 30 oktober 2026 moeten worden toegepast"},{"id":"e16","sourceId":"oeccbb-inasti-withholding-2026-10-26","passageId":"p-9225c39e4c3c859b1bd8a4c6","quote":"L'arrêté fixant au 30 octobre 2026 le début des retenues n'a pu être identifié au moment de la rédaction ; la date est celle communiquée par l'INASTI."},{"id":"e17","sourceId":"oeccbb-inasti-withholding-2026-10-26","passageId":"p-30d77c2f99fc61e4d60d94c2","quote":"L'entrée en vigueur devait être fixée par le Roi, par arrêté délibéré en Conseil des ministres"},{"id":"e18","sourceId":"oeccbb-inasti-withholding-2026-10-26","passageId":"p-30d77c2f99fc61e4d60d94c2","quote":"L'article 65 de la loi-programme du 22 décembre 2023 a inséré un article 15/1"},{"id":"e19","sourceId":"oeccbb-inasti-withholding-2026-10-26","passageId":"p-30d77c2f99fc61e4d60d94c2","quote":"elle vise les paiements effectués à partir de cette date, en principe y compris pour des factures antérieures"},{"id":"e20","sourceId":"oeccbb-inasti-withholding-2026-10-26","passageId":"p-30d77c2f99fc61e4d60d94c2","quote":"l'arrêté royal du 17 juillet 2024 a complété le règlement général d'exécution de l'arrêté royal n° 38 par un chapitre IIbis"},{"id":"e21","sourceId":"programme-act-2023-12-22","passageId":"p-3d1f0c9994b16001a0e3ea78","quote":"HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen"},{"id":"e22","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e23","sourceId":"rsvz-withholding","passageId":"p-9bddda8c5a96cc9e748a5eaf","quote":"De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:\nwerken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969"},{"id":"e24","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e25","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e26","sourceId":"rsvz-withholding","passageId":"p-9bddda8c5a96cc9e748a5eaf","quote":"Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden."}],"actor":{"text":"Any principal paying a contractor, or contractor paying a subcontractor, who has works in immovable property within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (construction and cleaning sectors) carried out. The guidance's wording 'clients and contractors that have activities carried out in the construction and cleaning sectors' names the kind of works, not a sector test on the payer.","evidenceIds":["e2","e23","e24"]},"action":{"text":"Must, at the time of payment, withhold 15% of the amount owed (guidance: the invoice amount excluding VAT) to the contractor or subcontractor and pay it over to the RSVZ under the rules set by the King, if that party has social debts under the self-employed social status.","evidenceIds":["e3","e24"]},"conditions":[{"text":"The contractor or subcontractor has social debts under the self-employed status.","evidenceIds":["e3"]},{"text":"Law: a (sub)contractor is listed in the public database only after RSVZ has notified it of its social debts by registered or equivalent assured-delivery means and it has neither settled them nor agreed an instalment plan with its fund within fifteen calendar days.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Does not apply to a principal who is a natural person having the works carried out exclusively for private purposes (art. 15/1, § 7; RSVZ guidance: 'particulieren' having works carried out exclusively for private purposes).","evidenceIds":["e25","e26"]}],"timing":[{"text":"Applies from 30 October 2026 according to the guidance.","evidenceIds":["e1"]},{"text":"At the moment of payment.","evidenceIds":["e3"]},{"text":"Law (Justel notes): art. 15/1 in force 1 July 2024; § 4 as replaced by art. 142 of the Programme Act of 30 May 2026 (published 1 June 2026) in force 11 June 2026.","evidenceIds":["e7","e8","e9"]},{"text":"SECONDARY (DLPA article of 16 September 2026, not law): the RSVZ part was originally planned for 1 January 2026 and postponed; the system starts on 1 October 2026 and the first withholdings on invoices can be applied from 30 October 2026.","evidenceIds":["e10","e11","e12"]},{"text":"SECONDARY (Liantis, not law): introduction was first planned for 1 January 2026 and postponed to 1 October 2026; given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, the undertaking is warned, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026.","evidenceIds":["e13","e14","e15"]},{"text":"SECONDARY (OECCBB article of 26 October 2026, French, not law): art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023 and its entry into force was to be set by the King by a decree deliberated in the Council of Ministers; the royal decree of 17 July 2024 added the transfer and distribution rules; the author could not identify the decree setting 30 October 2026 as the start of withholdings and takes the date from RSVZ (INASTI). Because the withholding is assessed at payment, the article reads it as covering payments made from that date, in principle also for earlier invoices.","evidenceIds":["e18","e17","e20","e16","e19"]},{"text":"Law (Programme Act of 22 December 2023, the act RSVZ's release names): Title 5 chapter 1, which contains the withholding, enters into force on a date set by royal decree deliberated in the Council of Ministers and at the latest on 1 July 2024 (art. 77); it sets no date in October 2026.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"15% of the amount owed excluding VAT (guidance: of the invoice amount excluding VAT).","evidenceIds":["e3","e24"]}],"limitations":["e1 to e3, e23 and e26 are RSVZ web guidance (instruction, not legislation); the archived page's publication date is not recorded. e5 to e9, e24 and e25 are legislation: programme-act-2026 art. 142 and royal-decree-38-1967 (Justel consolidation to 1 June 2026). (e4 was removed on 2026-12-10, see the last limitation.) e10 to e12 are a DLPA law-firm article, e13 to e15 a Liantis web page (liantis-rsvz-withholding, date not recorded) and e16 to e20 an OECCBB article of 26 October 2026 in French (oeccbb-inasti-withholding-2026-10-26); all three are SECONDARY commentary, not law and not official guidance.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","Checked 2026-12-08: art. 142 of the Programme Act of 30 May 2026 replaces art. 15/1 § 4 and corrects the cross-references in §§ 5 and 6; it sets no start date, and Title 8 chapter 1 has no entry-into-force article of its own (art. 141 governs the preceding chapter). The text setting the 30 October 2026 start and any phasing (registry rsvz-withholding-start-2026-10-30) is still EXISTENCE_UNCONFIRMED; the Justel notes date art. 15/1 from 1 July 2024 and the replaced § 4 from 11 June 2026. Product dates must stay configurable.","Securex (securex-withholding-construction-cleaning-faq, FAQ last updated 19 August 2026) and DLPA (dlpa-withholding-self-employed-2026-10-01, article of 16 September 2026) are SECONDARY commentary, not law and not official guidance. Neither names a legal instrument for the 1 October or 30 October 2026 dates or for any phasing, so they cannot settle the start text (registry rsvz-withholding-start-2026-10-30), which stays EXISTENCE_UNCONFIRMED. DLPA's statement that the start was first planned for 1 January 2026 and postponed is not confirmed by any archived text: the Justel note dates art. 15/1 from 1 July 2024, and no archived text sets 1 January 2026, 1 October 2026 or 30 October 2026. DLPA's heading says 'vanaf 1 oktober 2026' while its body dates the first withholdings to 30 October 2026, matching RSVZ's page (e1); a product must not read the 1 October date as the withholding start. The history of postponement is a further reason to keep the date configurable.","Liantis and OECCBB (SECONDARY) add no legal start text. OECCBB states expressly that the decree fixing 30 October 2026 could not be identified and that the date is the one RSVZ communicated, which matches this research: the start text (registry rsvz-withholding-start-2026-10-30) stays EXISTENCE_UNCONFIRMED. OECCBB's statement that the entry into force was to be set by royal decree deliberated in the Council of Ministers cites an RSVZ annual report, not the Act; checked 2026-12-08, it matches art. 77 of the archived Programme Act of 22 December 2023 (e22), which adds 'uiterlijk op 1 juli 2024'. Liantis's sequence (debt established from 1 October 2026, warning, period to settle, withholding from 30 October 2026) is the same practical reading as the last limitation, now stated by a commentator, but it names no legal instrument and does not say whether the warning is the art. 15/1 § 4 notice. Liantis repeats DLPA's postponement from 1 January 2026, still unconfirmed by any archived legal text. OECCBB's reading that payments from 30 October 2026 for earlier invoices are covered is commentary only.","Checked 2026-12-08: news-rsvz-withholding-2026-09-28 (the news.belgium.be web page of RSVZ's release of 28 September 2026; INSTRUCTION, not law) has the same body text as rsvz-withholding-press-release-2026-09-28 (only the contact block is missing), so it adds no new fact and is not cited. Both name the Programme Act of 22 December 2023 as the act that introduced the withholding. That act (programme-act-2023-12-22, LEGISLATION) puts the withholding in Title 5 chapter 1 ('HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen') and art. 77 lets that chapter enter into force on a date set by the King after deliberation in the Council of Ministers, 'uiterlijk op 1 juli 2024' (e21, e22); this matches the Justel note dating art. 15/1 from 1 July 2024. The Act the release names therefore gives no legal basis for a start at the end of October 2026: it sets 1 July 2024 as the latest entry into force, not a later application date. Nothing archived defers application to 30 October 2026, so the start text (rsvz-withholding-start-2026-10-30) stays EXISTENCE_UNCONFIRMED and the October dates rest on RSVZ guidance only.","Possible explanation, stated in no text: the § 6 duty arises only once the public database shows a debt, and a listing needs a notice and fifteen calendar days, so the practical start depends on when RSVZ first notifies and lists debtors. Treat this as an unverified reading.","Separate withholding obligations exist for the RSZ and the FPS Finance (RSVZ guidance, rsvz-withholding p-1240245f018e3618a0ddb72c: 'Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.'); this is a cross-reference to other duties, not a condition of the RSVZ withholding. The exclusions from 'social debts' (threshold, term not expired, respected payment plan, concurrent art. 30bis/30ter and art. 55 debt) are in separate propositions (lk-06568953-81fa-433e-a50f-d0e96f0af424, lk-581d76b9-3466-41bc-acbe-1a7546151bda). The same RSVZ start statement and private-purpose exception are also carried by lk-67bbe499-47ca-4496-aae6-fbfbfd282967 (from the French INASTI page); this record keeps the Dutch RSVZ page and the statutory listing condition (art. 15/1, § 4), which that record does not carry; the dated commentary on the start date overlaps lk-e93bd9f2-6752-4fd0-bff9-e8e309675362. The two records were not merged because their conditions and timing differ."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-30","evidenceIds":["e1","e9","e8"],"note":"RSVZ's own guidance page says that the withholding applies from 30 October 2026. The law is older: art. 15/1 of royal decree no. 38 applies from 1 July 2024, and its § 4 and the changed words of § 6 from 11 June 2026. The latest of these dates is used. No archived legal text sets 30 October 2026, so that date rests on official guidance only."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4

- inputSha256: `c2e82874eae01c27d04c22e26bd1290b5c6a452d8399dab3bbff48698af3d263`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7f003f96fa06c91b4fe3b5af (context), social-penal-code-2010/p-94c773726fb1dd9089ace6a3 (cited), social-penal-code-2010/p-ac115d41304d1968188dac31 (context), social-criminal-law-amendment-act-2026-03-16/p-6adec1885760e98bef09eee3 (context), social-criminal-law-amendment-act-2026-03-16/p-efcd15cb98867f58d736e70e (cited), social-criminal-law-amendment-act-2026-03-16/p-2cd7f9297992b866c9fef022 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), social-criminal-law-amendment-act-2026-03-16/p-621b43109fb78ab91e91603b (context), social-criminal-law-amendment-act-2026-03-16/p-8e1f8f4f0c2455479839cf89 (cited), social-criminal-law-amendment-act-2026-03-16/p-7cf06b95c45c28833e9e9114 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-00f773a032c2b6193c2246fb (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-2d97319f38c895d12f3f6b4c (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-c440f3ae2b53e1013b0f8a0b (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-6a49e10e02db9d0186b9bbc5 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-cadc4fa3dfa0aa4d45863fcf (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-0bb23cd1cacfc6600a04d000 (context), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-da6e4b6519e4f893e2a7c741 (cited), social-criminal-law-amendment-act-2026-03-16-gazette-nl/p-058b79be5daa37c466aee68e (context), social-criminal-law-amendment-act-2026-03-16-gazette-fr/p-6dca19d3f9c02c42c6481a61 (context), social-criminal-law-amendment-act-2026-03-16-gazette-fr/p-b42050dde83407abf7153e9a (cited), social-criminal-law-amendment-act-2026-03-16-gazette-fr/p-5af8cbf5fe5f587f85776a44 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-book-2-introduction-act-2024-02-29/p-14a936265b358b337e8dfd43 (context), criminal-code-book-2-introduction-act-2024-02-29/p-ce2ef0664a868b7435acb04e (cited), criminal-code-book-2-introduction-act-2024-02-29/p-9bc665e10ac9ddfedf6f95ac (context), chamber-doc-56-1373-001-social-penal-code-bill/p-ac63d4f62a29795a565d8661 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-217c0c2abc24bb1c5ac28da2 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-45f710d83e218e3dd6ed5be6 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-f77abb1497df4747c36be76a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-5981529c13b260b829cf4b96 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-b32e55337e0d5bc673244098 (context), chamber-doc-56-1373-003-social-penal-code-text-adopted/p-8c9f63e75bb62e812f2cec5b (context), chamber-doc-56-1373-003-social-penal-code-text-adopted/p-5b3e9fb3204eae90b121b252 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4","kind":"prohibition","title":"Social Penal Code, article 183/1: a worker knowingly performing undeclared work (level 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"Met een sanctie [2 van niveau 3]2 wordt bestraft eenieder, die arbeid verricht in ondergeschikt verband ten"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"overstaan van een werkgever die niet voldoet aan de bepalingen van de artikelen 4 tot 6 van het koninklijk besluit"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"- deze werknemer [3 opzettelijk]3 deze arbeid uitoefent wetende dat deze niet aangegeven is;"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"- er tegen de werkgever eveneens een proces-verbaal werd opgesteld voor deze niet aangegeven"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"Het eerste lid is niet van toepassing op de werknemers die tegelijk een vervangingsuitkering ontvangen en die"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"[3 De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"(3)<W 2026-03-16/16, art. 45,2°, 073; Inwerkingtreding : 11-04-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-94c773726fb1dd9089ace6a3","quote":"(2)<W 2024-05-15/19, art. 96, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e9","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-efcd15cb98867f58d736e70e","quote":"in het eerste lid worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e10","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-efcd15cb98867f58d736e70e","quote":"\"De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel gepleegd is als direct gevolg van zijn uitbuiting.\"."},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-8e1f8f4f0c2455479839cf89","quote":"Publicatie: 1 april 2026"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-8e1f8f4f0c2455479839cf89","quote":"Inwerkingtreding : 1 september 2026"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-2d97319f38c895d12f3f6b4c","quote":"in het eerste lid worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-2d97319f38c895d12f3f6b4c","quote":"\"De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel gepleegd is als direct gevolg van zijn uitbuiting.\"."},{"id":"e16","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-6a49e10e02db9d0186b9bbc5","quote":"Inhoudstafel van 1 april 2026"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":"Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-nl","passageId":"p-da6e4b6519e4f893e2a7c741","quote":", 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16-gazette-fr","passageId":"p-b42050dde83407abf7153e9a","quote":"Art. 64. Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1"},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e21","sourceId":"criminal-code-book-2-introduction-act-2024-02-29","passageId":"p-ce2ef0664a868b7435acb04e","quote":"Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1."},{"id":"e22","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-217c0c2abc24bb1c5ac28da2","quote":"Dit artikel brengt twee wijzigingen aan in artikel 183/1 Cet article apporte deux modifications à l’article 183/1"},{"id":"e23","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-217c0c2abc24bb1c5ac28da2","quote":"over het moreel bestanddeel dat in artikel 31 van het"},{"id":"e24","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-217c0c2abc24bb1c5ac28da2","quote":"van een aanbeveling van de Adviesraad van het so-"},{"id":"e25","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-217c0c2abc24bb1c5ac28da2","quote":"heid van slachtoffers van mensenhandel te waarborgen."},{"id":"e26","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-5981529c13b260b829cf4b96","quote":"34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,"},{"id":"e27","sourceId":"chamber-doc-56-1373-003-social-penal-code-text-adopted","passageId":"p-5b3e9fb3204eae90b121b252","quote":"34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,"}],"actor":{"text":"Any person working in a subordinate relationship for an employer that does not comply with articles 4 to 6 of the royal decree on the immediate declaration of employment (Dimona).","evidenceIds":["e1","e2"]},"action":{"text":"Is punished with a level 3 sanction.","evidenceIds":["e1"]},"conditions":[{"text":"The worker intentionally performs the work knowing that it has not been declared, and an official report was also drawn up against the employer for this undeclared employment.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Not applicable to workers who at the same time receive a replacement benefit (as qualified in the article); not punished when committed by a victim of human trafficking (as qualified).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Level 3 since the Act of 15 May 2024 (in force 1 July 2024). The Act of 16 March 2026 (published 1 April 2026) changed the article in two steps. Its article 45, 2° added the trafficking-victim exemption; article 64 of that Act does not list it, and the Justel footnote gives 11 April 2026. Its article 45, 1° replaced \"wetens en willens\" by \"opzettelijk\"; article 64 lists it among the provisions that enter into force on the day the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, which Justel gives as 1 September 2026. The Official Gazette of 1 April 2026 (Dutch and French) gives the same text of articles 45 and 64: only \"45, 1°\" is listed, so the exemption of article 45, 2° follows the ordinary commencement after publication; the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, as consolidated by Justel, set that day at 1 September 2026 (articles 38 and 119, as replaced by the Act of 30 March 2026).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Parliamentary documents of the Act of 16 March 2026 (Chamber dossier 56-1373; not law) show the two-step commencement was there from the start: the bill as tabled and the text adopted by the committee list \"45, 1°\" only. The explanatory memorandum says article 45 makes two changes: item 1° adapts the mental element (it refers to the comment on article 31, the replacement of \"wetens en willens\" by \"opzettelijk\" for the new Criminal Code), and item 2° adds the paragraph on victims of human trafficking on a recommendation of the advisory council on social criminal law, for their legal certainty.","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package rq-5f2b923cf8b5cbb4fcfd3d0d97cebc80 (p-94c773726fb1dd9089ace6a3).","9 December 2026, archived texts: the dates of article 45 of the Act of 16 March 2026 were checked against the Official Gazette of 1 April 2026 (article 64). Other statutory dates come from the Justel amendment footnotes as extracted and were not checked against the Belgian Official Gazette.","9 December 2026, archived texts: the Official Gazette of 1 April 2026 was read in Dutch and French and agrees with Justel's copy of the Act. The two dates are not a discrepancy. The saved Act of 16 March 2026 (social-criminal-law-amendment-act-2026-03-16), arts. 45 and 64, gives the trafficking-victim exemption the ordinary commencement (11 April 2026 in the Justel footnote) and ties the word \"opzettelijk\" to the entry into force of the new Criminal Code (1 September 2026 according to Justel). The consolidated Code marks both changes with the single footnote (3) dated 11 April 2026, which is right only for the exemption; until 1 September 2026 the first paragraph read \"wetens en willens\". Flie relevance: Flie must not suggest that a worker's check-in proves a Dimona declaration exists.","9 December 2026, later saved texts: the bill with its explanatory memorandum and the text adopted by the committee (chamber-doc-56-1373-001 and -003; parliamentary documents, not law) were read for articles 45 and 64. They confirm that only item 1° of article 45 was meant to wait for the new Criminal Code. The memorandum also records that the wording of the exemption was changed after the Council of State's opinion to follow article 264 of the new Criminal Code (a victim of human trafficking, as a direct result of their exploitation); that passage was read but is not quoted here.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11","e20","e21","e8","e7"],"note":"Art. 183/1 of the Social Penal Code has its present wording since 1 September 2026: the word 'opzettelijk' (art. 45, 1°, of the Act of 16 March 2026) starts when the Acts introducing Books I and II of the Criminal Code start (art. 64), and those Acts start on 1 September 2026 (arts. 38 and 119). Older parts: the article since 1 May 2016, level 3 since 1 July 2024, the exemption for trafficking victims since 11 April 2026. An earlier wording applied before 1 September 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5

- inputSha256: `8ef92d41fc261c6bd1af54cec324dbacaac9cd8c27fd065c4730b03a52ddfc0b`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (cited), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (cited), social-security-act-1969/p-b6ff24808159ae86777dbf21 (cited), social-security-act-1969/p-8899f3390ee9a107ba7d658a (cited), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-d256381376ae461ceb970f84 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5","kind":"definition","title":"Art. 30bis definitions: works, principal, contractor and subcontractor for chain liability and declaration of works","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"a) de werkzaamheden die zijn vermeld in artikel 20, "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"toegevoegde waarde en de levering van stortklaar beton"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"b) bovendien, voor de toepassing van de "},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"met uitzondering van de volgende werkzaamheden :"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-a964831a4a1f524fc32f8353","quote":"33) landschapsverzorging;]11"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-1cb965b4c927929995ec5798","quote":"Art. 30bis TOEKOMSTIG RECHT."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-b6ff24808159ae86777dbf21","quote":"opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-8899f3390ee9a107ba7d658a","quote":"onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook"},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"Principals, contractors and subcontractors of works covered by art. 30bis of the Act of 27 June 1969.","evidenceIds":["e5","e6","e8"]},"action":{"text":"Works are the activities listed in art. 20, § 2, of VAT royal decree no. 1 and the delivery of ready-mixed concrete (PC 124), excluding a list of agricultural, forestry and landscaping activities; for §§ 7 to 9 they also include other works requiring a prior notice under the Welfare Act of 4 August 1996.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},"conditions":[{"text":"Principal: anyone who orders works to be carried out for a price. Contractor: anyone who undertakes to carry out works for a principal for a price, and every subcontractor towards later subcontractors.","evidenceIds":["e5","e6","e7"]},{"text":"Subcontractor: anyone who undertakes, directly or indirectly and at any stage, to carry out for a price all or part of the work entrusted to the contractor, or to make workers available for it.","evidenceIds":["e8"]},{"text":"The future-law version of art. 30bis repeats these definitions.","evidenceIds":["e11","e12","e13"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The list of works in art. 20, § 2, of VAT royal decree no. 1 (archived as vat-royal-decree-1-1992) and the PC 124 royal decree of 4 March 1975 (archived as joint-committee-pc124-royal-decree-1975) were read on 9 December 2026 (see the follow-up below); whether a given field-service job is covered must be checked against them.","Follow-up 2026-12-09: VAT royal decree no. 1 is archived as `vat-royal-decree-1-1992` (consolidated) and the royal decree of 4 March 1975 as `joint-committee-pc124-royal-decree-1975` (Justel, text updated to 21 August 2014); both were read now. Art. 20, § 2, covers all work on immovable property within the meaning of art. 19, § 2, of the VAT Code and, where not such work, listed operations that combine delivery and attachment to a building (among them components of central heating or air-conditioning, sanitary and electrical installations, bell, fire and burglar alarms and house telephones, kitchen and bathroom fittings and external shutters) and the delivery and fitting of wall and floor coverings, among others. Art. 1 of the 1975 decree lists, among the works of the construction joint committee, 'de betonbereiding in daartoe speciaal uitgeruste centrales en/of de levering van beton aan de verbruikers' (inserted with effect from 16 March 2001), which is the ready-mixed concrete delivery the Act refers to; that it is the 'twenty-eighth dash' of the fourth paragraph was not counted with certainty. This confirms the action. Art. 19, § 2, of the VAT Code itself was not read. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e14"],"note":"Art. 30bis, § 1, of the Act of 27 June 1969: ready-mixed concrete and the list of excluded farming, forestry and landscaping activities carry marker 11 (Act of 21 December 2018, art. 45), in force 1 April 2019. The other definitions are older (1 January 2008; the prior-notice works 1 January 2014). An earlier wording applied before 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-c0e7023b-c66d-43d7-90de-1431aba539ee

- inputSha256: `40e40e3d02f04d043cda1caf780e09895098b6379c8322748446634a2c4d0f7f`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), regulation-987-2009-consolidated-2018-01-01/p-b93fd83e93895bed1a9c6843 (context), regulation-987-2009-consolidated-2018-01-01/p-0b02ff427c2d6dc39768c825 (cited), regulation-987-2009-consolidated-2018-01-01/p-9124c6b9bb36647270697171 (context), regulation-987-2009-consolidated-2018-01-01/p-b88cb44ccd58ff269ed13e40 (context), regulation-987-2009-consolidated-2018-01-01/p-36c34636f9d88308efa9443d (cited), regulation-987-2009-consolidated-2018-01-01/p-ce93b4a0d284cbe75a4ed617 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), regulation-987-2009-consolidated-2018-01-01/p-182e1c2f1a07efb083a884b0 (context), regulation-987-2009-consolidated-2018-01-01/p-ee02e58278a42acc91998141 (cited), regulation-987-2009-consolidated-2018-01-01/p-5606086ae0ccc0940db497e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0e7023b-c66d-43d7-90de-1431aba539ee","kind":"exception","title":"No art. 30bis withholding on payments to a non-established employer without Belgian social debts whose workers all hold a valid posting certificate (art. 30bis, § 4)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"gevestigde werkgever is, die geen sociale schulden in Belgi"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs"},{"id":"e4","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-0b02ff427c2d6dc39768c825","quote":"Op verzoek van de betrokkene of de werkgever verstrekt het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van een bepaling van titel II van de basisverordening van toepassing is, een verklaring dat die wetgeving van toepassing is en vermeldt het eventueel tot welke datum en onder welke voorwaarden."},{"id":"e5","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-36c34636f9d88308efa9443d","quote":"zijn voor de organen van de andere lidstaten bindend zolang de documenten of bewijsstukken niet door de lidstaat waar zij zijn afgegeven, zijn ingetrokken of ongeldig verklaard."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"},{"id":"e7","sourceId":"regulation-987-2009-consolidated-2018-01-01","passageId":"p-ee02e58278a42acc91998141","quote":"treedt in werking op 1 mei 2010."}],"actor":{"text":"A principal or contractor paying a contractor that is an employer not established in Belgium.","evidenceIds":["e1"]},"action":{"text":"Does not apply the § 4 withholdings to the payment owed to that contractor.","evidenceIds":["e2"]},"conditions":[{"text":"The contractor has no social debts in Belgium and all its workers hold a valid posting certificate. The future-law version repeats this.","evidenceIds":["e1","e2","e3"]},{"text":"Interpretive note, not a prerequisite stated in art. 30bis, § 4: Art. 30bis does not define a 'geldig detacheringsbewijs' or refer to EU law. Within the EU, Regulation 987/2009 provides a statement by the competent institution, on request of the person or the employer, that its legislation applies, with its end date and conditions where appropriate (art. 19(2)), and such documents bind the institutions of other Member States until the issuing State withdraws them or declares them invalid (art. 5(1)). Reading the Belgian term as that statement is an interpretation, not a text.","evidenceIds":["e2","e4","e5"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Follow-up 2026-12-10: the stale limitation 'not verified' is replaced by the EU texts now archived: Regulation 987/2009, consolidated to 1 January 2018, arts. 19(2) and 5(1) (legislation, directly applicable). They settle what the EU attestation of applicable legislation is and its binding effect; they do not settle that art. 30bis, § 4 means that attestation, which stays an interpretation (no RSZ instruction was read).","What counts as a valid posting certificate: the Act does not say. Regulation 987/2009 arts. 5(1) and 19(2) are now quoted from the EUR-Lex consolidation of 1 January 2018 (regulation-987-2009-consolidated-2018-01-01; EUR-Lex consolidations are information only, the Official Journal text is authentic), which is the wording that applies until 2 November 2028; the consolidation of 1 November 2026 (regulation-987-2009-consolidated-2026-11-01) prints the amendments of Regulation (EU) 2026/2359, which apply only from 2 November 2028 (lk-14e72688-266a-47f4-b127-7fffcce29fb2). The name 'A1' is not in the regulation's text. Certificates under bilateral social-security agreements with non-EU States, and whether RSZ accepts a pending A1 request, were not read.","Application to payments to a non-established subcontractor rests on the definition of 'aannemer' in § 1, 3° (each subcontractor is a contractor towards the following ones), not on explicit wording: the text reads 'Wanneer de aannemer een niet in België gevestigde werkgever is' and § 4 pays both an 'aannemer' (first paragraph) and an 'onderaannemer' (second paragraph). The exemption covers only 'de inhoudingen, bedoeld in deze paragraaf' (the § 4 withholdings); it does not by its terms exempt the tax withholding (art. 55 of the Recovery Code) or the RSVZ withholding (art. 15/1 of royal decree no. 38)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-01","evidenceIds":["e6","e7"],"note":"Latest start among the quoted texts. The exemption itself is in art. 30bis, § 4, of the Act of 27 June 1969, which Justel shows as replaced from 1 January 2008, with no later amendment mark in § 4. Regulation 987/2009, which the record quotes only to explain the posting certificate, entered into force on 1 May 2010 (art. 97); the archived consolidation shows no amendment mark in the quoted arts. 5(1) and 19(2). The exemption may therefore have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-43826326-b270-4e54-a22a-4af35ab12520

- inputSha256: `f190ba3a4a6ac6b0d0c26cef2f89c82444b2a182832e662acd501b48ad88fc2b`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-1ff764d49b8bd4664402c844 (context), subcontracting-act-2024-05-15/p-4ee3ee9cb436da1745fa55c1 (cited), subcontracting-act-2024-05-15/p-a98a1dacbdc691482eaab98d (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-d9e00b7aa8a31f8129089fe7 (context), wage-protection-act-1965/p-fb9c11f47c62cace6f69b970 (cited), wage-protection-act-1965/p-f60d41fe83b190fc6ddd74eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43826326-b270-4e54-a22a-4af35ab12520","kind":"obligation","title":"Wage Protection Act art. 35/15 § 3: restricted, logged consultation of the removals wage-debt database","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt."},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor priv"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-4ee3ee9cb436da1745fa55c1","quote":"worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard."},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-fb9c11f47c62cace6f69b970","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"Company consulting the wage-debt database (a party that has, or considers having, removals done by a contractor, or that may be jointly liable through an indirect subcontractor).","evidenceIds":["e1"]},"action":{"text":"May consult only for the stated purposes, is controller for each consultation and must be able to justify it under data protection law; its connection data are logged.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"A natural person having removals done exclusively for private purposes cannot consult.","evidenceIds":["e4"]}],"timing":[{"text":"Entry into force: art. 161 of the Act of 15 May 2024, which inserts art. 35/15 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/15 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Connection data kept five years from entry; listed identification data kept at most five years from entry.","evidenceIds":["e3","e5"]}],"limitations":["Parallels art. 12, § 4 of the Act of 27 June 1969 for social-debt databases (art. 202). Usage policy and royal decree conditions not found in the archive (see the follow-up of 10 December 2026).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition reviewed by Fable against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/15 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: the usage policy and the royal decree setting the conditions of consultation, if one exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e10","e6"],"note":"Art. 35/15 of the Wage Protection Act of 12 April 1965 was inserted by art. 161 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-668e97c0-3392-4ded-8b0e-18cb31295646

- inputSha256: `4cc204272408b336e8b10530d9aedb426ba0e87658365e6f38a70644240a8f31`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-4ee3ee9cb436da1745fa55c1 (context), subcontracting-act-2024-05-15/p-a98a1dacbdc691482eaab98d (cited), subcontracting-act-2024-05-15/p-dc9193a8cf6c5a3f37123e4d (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-d9e00b7aa8a31f8129089fe7 (context), wage-protection-act-1965/p-fb9c11f47c62cace6f69b970 (cited), wage-protection-act-1965/p-f60d41fe83b190fc6ddd74eb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-668e97c0-3392-4ded-8b0e-18cb31295646","kind":"deadline","title":"Wage Protection Act art. 35/15 § 7: removal from the wage-debt database after proof of wage payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk v"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd."},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-a98a1dacbdc691482eaab98d","quote":"Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-fb9c11f47c62cace6f69b970","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"Social inspectors of FPS Employment, at the request of a listed company.","evidenceIds":["e4"]},"action":{"text":"Delete the company's identification data from the wage-debt database once proof of payment of the wage owed is supplied.","evidenceIds":["e1","e4"]},"timing":[{"text":"Proof within 10 days of listing and before the 20th of the current month: deletion on the first day of the following month.","evidenceIds":["e1","e2"]},{"text":"Later proof: deletion on the first day of the second month after the month of delivery.","evidenceIds":["e3"]},{"text":"Entry into force: art. 161 of the Act of 15 May 2024, which inserts art. 35/15 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/15 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e5","e6","e7","e8","e9"]}],"quantities":[{"text":"10 days; the 20th of the month.","evidenceIds":["e1"]}],"limitations":["The phrase 'uiterlijk v[oor] de twintigste van de lopende maand' is quoted truncated before an encoding-damaged character. Request procedure is set by royal decree (not found in the archive; see the follow-up of 10 December 2026).","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, reviewed against the saved texts (see the review record) but not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/15 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: the royal decree setting the procedure for the request for removal from the database, if one exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","Fable review 2026-12-10: a limitation named Opus as the reviewer; the earlier review record was cleared when the proposition changed, so the sentence now points to the review record. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e9","e5"],"note":"Art. 35/15 of the Wage Protection Act of 12 April 1965 was inserted by art. 161 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. The way to make the request is left to a royal decree that is not in the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8827a7f8-3633-4d43-bf57-c4f7810137f6

- inputSha256: `91b1c416d4c983d978001c3f6599df4621c6beec340e9d6bbf38bfcd3e9f6420`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-a45996409c242f3e3ff2b82b (context), subcontracting-act-2024-05-15/p-1ff764d49b8bd4664402c844 (cited), subcontracting-act-2024-05-15/p-4ee3ee9cb436da1745fa55c1 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-b529326b285dd021b230a4da (context), wage-protection-act-1965/p-712d507d44e2c32ea78a1e09 (cited), wage-protection-act-1965/p-d9e00b7aa8a31f8129089fe7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8827a7f8-3633-4d43-bf57-c4f7810137f6","kind":"definition","title":"Wage Protection Act art. 35/14: wage owed and wage-debt database (removals)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ff764d49b8bd4664402c844","quote":"de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-712d507d44e2c32ea78a1e09","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 160, 036; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"Principals, contractors and intermediate contractors in a removals subcontracting chain.","evidenceIds":["e3"]},"action":{"text":"Defines wage owed (unpaid wage within the Wage Protection Act, excluding termination indemnities) and the FPS Employment wage-debt database used to check whether removals contractors and subcontractors pay wages on time.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Entry into force: art. 160 of the Act of 15 May 2024, which inserts art. 35/14 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/14 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e4","e5","e6","e7","e8"]}],"limitations":["Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition, reviewed against the saved texts (see the review record) but not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/14 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged.","Fable review 2026-12-10: a limitation named Opus as the reviewer; the earlier review record was cleared when the proposition changed, so the sentence now points to the review record. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e8","e4"],"note":"Art. 35/14 of the Wage Protection Act of 12 April 1965 was inserted by art. 160 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef

- inputSha256: `4504bdc0df7e840e0446a7b9c04f5929a284edfc71dfe3ae15cc31cedcd1b541`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-451fd146a9729a9ca9b7dd23 (context), subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (cited), subcontracting-act-2024-05-15/p-54e582109b981e4c1ed91ad2 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (context), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (cited), wage-protection-act-1965/p-a5fba820a0b29a2be5a4385d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef","kind":"reference","title":"Wage Protection Act art. 35/6/7 (Act of 15 May 2024 art. 151): removals joint wage liability governed only by section 1/2","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-380a85876ce192ad42e6f666","quote":"In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling."},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e3","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e4","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e5","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-c52db8eeea98f7f32638b2e6","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"Parties to removals work potentially jointly liable for wages.","evidenceIds":["e1"]},"action":{"text":"By derogation from section 1 (general joint wage liability), joint liability for removals work is governed exclusively by section 1/2.","evidenceIds":["e1"]},"timing":[{"text":"Entry into force: art. 151 of the Act of 15 May 2024, which inserts art. 35/6/7 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/7 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Section 1 of chapter VI/1 (general joint liability for wages, arts. 35/1 ff.) is in the archived Wage Protection Act (wage-protection-act-1965) and its definitions were read on 9 December 2026 (see the follow-up below); the derogation means construction rules should not be transposed to removals and vice versa.","Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition reviewed by Fable against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-09: the consolidated Wage Protection Act is archived as `wage-protection-act-1965` and was read now. Art. 35/6/7 reads as quoted, in section 1/2 on joint liability for removals work, with the Justel footnote 'Ingevoegd bij W 2024-05-15/19, art. 151 ... Inwerkingtreding : 01-07-2025'. Section 1 (arts. 35/1 ff.) defines activities as works or services designated by the King after unanimous advice of the joint committees, and defines principal, contractor and subcontractor; section 1/1 is a separate regime for the direct contractor in the construction sector. This confirms the claim. The 1 July 2025 date is the consolidator's footnote; the implementing royal decree was still not read. Claims unchanged.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/7 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e6","e2"],"note":"Art. 35/6/7 of the Wage Protection Act of 12 April 1965 was inserted by art. 151 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b72da3c7-1787-403e-8da5-2afb7f553793

- inputSha256: `42d7aa1e18c0d6ebbac0d66a58d5c8a3eae6340448702fad739829b9624eed25`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-c5ea62a9a9e6f17dd3935988 (context), subcontracting-act-2024-05-15/p-451fd146a9729a9ca9b7dd23 (cited), subcontracting-act-2024-05-15/p-380a85876ce192ad42e6f666 (context), subcontracting-act-2024-05-15/p-ab1e96fbc332781c662c3cca (context), subcontracting-act-2024-05-15/p-1915bca820ae2350d3c96c62 (cited), subcontracting-act-2024-05-15/p-9a25c46745d5a60d99ad4dde (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), wage-protection-act-1965/p-86e701ad5c57d198f3e831a4 (context), wage-protection-act-1965/p-941cdaff49f9648ee7c2d504 (cited), wage-protection-act-1965/p-c52db8eeea98f7f32638b2e6 (context), social-penal-code-2010/p-a0fd7920450c2c9776a6e431 (context), social-penal-code-2010/p-cc2aaaa9cb0b0ab4a6440998 (cited), social-penal-code-2010/p-bb0677ef650701806fbc4fc4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b72da3c7-1787-403e-8da5-2afb7f553793","kind":"definition","title":"Wage Protection Act art. 35/6/6 (inserted by Act of 15 May 2024 art. 150): removals chain-liability definitions","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-451fd146a9729a9ca9b7dd23","quote":"verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de be"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1915bca820ae2350d3c96c62","quote":"De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025."},{"id":"e6","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e7","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e8","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-941cdaff49f9648ee7c2d504","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 150, 036; Inwerkingtreding : 01-07-2025>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-cc2aaaa9cb0b0ab4a6440998","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>"}],"actor":{"text":"Principals, contractors, intermediate contractors and subcontractors in the removals sector, for section 1/2 of chapter VI/1 of the Act of 12 April 1965.","evidenceIds":["e1","e2"]},"action":{"text":"Defines principal, intermediate contractor (each subcontractor relative to the next), notified employer (the employer named in the art. 49/4 Social Penal Code notice) and wage owed (unpaid wage, excluding termination indemnities).","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Entry into force: art. 150 of the Act of 15 May 2024, which inserts art. 35/6/6 of the Wage Protection Act, is one of arts. 149 to 174, which enter into force on a date set by the King and at the latest on 1 July 2025 (art. 179, first paragraph). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns these articles, and the Justel consolidation of the Wage Protection Act gives 'Inwerkingtreding : 01-07-2025' for the article. Art. 35/6/6 therefore applies from 1 July 2025, the statutory latest date.","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Scope is removals (verhuissector, defined by reference to art. 4/2 of the royal decree of 22 January 2010); this is not construction work. Relevant to Flie only by analogy or for companies that also perform removals; verify sector classification before relying on it.","Art. 179, first paragraph (passage p-1915bca820ae2350d3c96c62, now cited), brings arts. 149 to 174 into force on a date set by the King, at the latest 1 July 2025. No start decree is listed among the Act's implementing decrees on Justel as archived in December 2026 (source social-penal-code-act-2024-05-15-implementing-decrees-list, secondary), so the latest date applies and the articles are in force under the Act itself since 1 July 2025.","Archived Justel text of the Act of 15 May 2024 as saved; amendments after the archived consolidation and royal decrees made under the Wage Protection Act provisions it inserts were not verified; the entry-into-force date is settled as far as the archived texts go (see the follow-up of 10 December 2026). Research proposition reviewed by Fable against the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) was read. It names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of arts. 149 to 174, so the statutory latest date of 1 July 2025 applies, which the Justel footnote of art. 35/6/6 in the archived Wage Protection Act matches. 'Implementing decree not read' is corrected to 'no start decree listed'; a timing claim now cites art. 179, the list and the footnote. Still open: whether any royal decree implementing the inserted article exists. Such decrees would be made under the Wage Protection Act, not under the Act of 15 May 2024, so this list does not show them; Justel counts 35 implementing decrees for the Wage Protection Act, and they are not archived as a list. Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e9","e5","e10"],"note":"Art. 35/6/6 of the Wage Protection Act of 12 April 1965 was inserted by art. 150 of the Act of 15 May 2024. Art. 179 of that Act sets 1 July 2025 as the latest start, and Justel gives 1 July 2025 under the article. No archived decree sets an earlier date. Art. 49/4 of the Social Penal Code, which the definition of notified employer uses, has the same start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2019-12-20 p-7f3dc1cf59eaaa7a87db41d0 (cited by lk-13b1c926-bba4-4a4f-a08b-6c931c884baa)

```text
(BS: 24.12.2019 - Numac : 2019042912 )
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de Grondwet, artikel 108;
Gelet op het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen, ingevoegd bij de wet van 13 april 2019, de artikelen 2, § 2, 15, § 1, derde lid, 18, § 1, eerste lid, 26, eerste en tweede lid, 53, 55, §§ 1, 2 en 5, 57, 69 en 84, tweede lid;
Gelet op het koninklijk besluit van 27 augustus 1993 tot uitvoering van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het koninklijk besluit van 25 februari 2005 tot uitvoering van de artikelen 413bis tot 413sexies van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het koninklijk besluit van 7 juni 2007 tot uitvoering van de artikelen 84quinquies tot 84decies van het Wetboek van de belasting over de toegevoegde waarde;
Gelet op het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
Gelet op het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen;
Gelet op het advies van de inspecteur van Financiën, gegeven op 29 juli 2019;
Gelet op de regelgevingsimpactanalyse uitgevoerd overeenkomstig artikelen 6 en 7 van de wet van 15 december 2013 houdende diverse bepalingen inzake administratieve vereenvoudiging;
Gelet op het advies nr. 66.535/3 van de Raad van State, gegeven op 23 september 2019, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Gelet op het overleg met de gewesten, gehouden op 21 november 2019;
Gelet op het advies nr. 177/2019 van de Gegevensbeschermingsautoriteit, gegeven op 29 november 2019;
Overwegende dat het louter gaat om een uitvoeringsbesluit van bestaande wetgeving en dit besluit op zich geen enkele nieuwe budgettaire weerslag heeft, moet geen akkoord van de Minister van Begroting worden gevraagd;
Op de voordracht van de Vice-Eerste Minister en Minister van Financiën,
Hebben Wij besloten en besluiten Wij :
HOOFDSTUK 1. - Modaliteiten en voorwaarden voor de verzending en kennisgeving van de documenten
```

### royal-decree-2019-12-20 p-42026e3cd2de244e09c79c0a (context by lk-13b1c926-bba4-4a4f-a08b-6c931c884baa)

```text
Artikel 1
Behalve indien het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen er anders over beschikt, worden de documenten voorzien door het Wetboek verzonden aan hun bestemmelingen bij gewone zending onder gesloten omslag.
HOOFDSTUK 2. - Betalingen
Vervangen door art. 2 van het eerste hoofdstuk van het K.B. van 17.12.2024 (B.S.: 24.12.2024; Numac: 2024011600). Inwerktreding: 01.02.2025
Afdeling 1. - Betalingen in toepassing van artikel 15 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen
```

### royal-decree-2019-12-20 p-527b6e3115979ecdcfa1eef4 (context by lk-13b1c926-bba4-4a4f-a08b-6c931c884baa, lk-b0ce378a-fcee-42ec-80e2-80a47157d01c, lk-b0fc10b2-0065-42e5-afa8-65c686772a74, lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7)

```text
Artikel 21
Afdeling 1 van hoofdstuk II van het ministerieel besluit van 17 juli 1970 tot uitvoering van het Wetboek van de met de Inkomstenbelastingen gelijkgestelde belastingen wordt opgeheven.
HOOFDSTUK 8. - Slotbepalingen
```

### royal-decree-2019-12-20 p-f7c3a3bb004328cfc277118c (cited by lk-13b1c926-bba4-4a4f-a08b-6c931c884baa, lk-b0ce378a-fcee-42ec-80e2-80a47157d01c, lk-b0fc10b2-0065-42e5-afa8-65c686772a74, lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7)

```text
Artikel 22
Dit besluit treedt in werking op 1 januari 2020.
```

### royal-decree-2019-12-20 p-44a91f0fc1ef827b9c0f6dc6 (context by lk-13b1c926-bba4-4a4f-a08b-6c931c884baa, lk-b0ce378a-fcee-42ec-80e2-80a47157d01c, lk-b0fc10b2-0065-42e5-afa8-65c686772a74, lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7)

```text
Artikel 23
De minister bevoegd voor Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 20 december 2019.
FILIP
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
A. DE CROO
```

### royal-decree-2019-12-20 p-481fa43f0a11ad55bb956bfc (context by lk-b0ce378a-fcee-42ec-80e2-80a47157d01c)

```text
Artikel 6
```

### royal-decree-2019-12-20 p-f5c373016690ee52151dbea2 (cited by lk-b0ce378a-fcee-42ec-80e2-80a47157d01c)

```text
§ 1. De persoon op wiens schuldvordering het gestorte bedrag werd ingehouden kan, wanneer zijn achterstallige fiscale en niet-fiscale schulden volledig zijn aangezuiverd, bij de in artikel 4, eerste lid bedoelde ontvanger een aanvraag om teruggaaf van het overschot van de gedane stortingen indienen.
De aanvraag dient inzonderheid te vermelden de naam, het adres en in voorkomend geval het ondernemingsnummer van degene die de inhouding en de storting heeft gedaan, de datum van die storting indien bekend, het bedrag van deze storting, alsmede de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de storting betrekking had.
De aanvraag om teruggaaf geschiedt door middel van een formulier waarvan het model wordt vastgesteld door de leidinggevende ambtenaar van de administratie van de Federale Overheidsdienst Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen.
```

### royal-decree-2019-12-20 p-e83170d74390b5bbea6b0c5f (context by lk-b0ce378a-fcee-42ec-80e2-80a47157d01c)

```text
§ 2. Het in § 1 bedoelde overschot wordt ten spoedigste en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag om teruggaaf, door de ontvanger aan de aanvrager overgemaakt.
```

### royal-decree-2019-12-20 p-c9ed53316e1749c472f80593 (context by lk-b0fc10b2-0065-42e5-afa8-65c686772a74)

```text
125,00 euros
250,00 euros
625,00 euros 1.250,00 euros 50,00 euro
125,00 euro
250,00 euro
625,00 euro
1.250,00 euro
C. Infraction due à la mauvaise foi ou à l'intention d'éluder le paiement des créances fiscales et non fiscales : C. Overtreding toe te schrijven aan kwade trouw of aan het opzet de betaling van de fiscale en niet-fiscale schuldvorderingen te ontduiken:
1.250,00 euros 1.250,00 euro
```

### royal-decree-2019-12-20 p-8e89e9c6ca7c708e2a610d93 (cited by lk-b0fc10b2-0065-42e5-afa8-65c686772a74)

```text
Artikel 12
De vorige overtredingen die bedoeld zijn in punt B van artikel 11 worden niet in aanmerking genomen voor de vaststelling van het toe te passen bedrag van de geldboeten wanneer geen enkele overtreding werd bestraft voor de laatste vier kalenderjaren die het kalenderjaar voorafgaan waarin de nieuwe overtreding moet worden bestraft.
```

### royal-decree-2019-12-20 p-6f39d30424f9eaacd8f03d30 (context by lk-b0fc10b2-0065-42e5-afa8-65c686772a74)

```text
Artikel 13
Voor de vaststelling van het krachtens artikel 11 toe te passen bedrag van de geldboeten, is een tweede of volgende overtreding aanwezig wanneer op het ogenblik waarop een nieuwe overtreding wordt begaan, aan de overtreder kennis is gegeven van de geldboete die de vorige overtreding heeft bestraft.".
HOOFDSTUK 6. - Wijziging van het koninklijk besluit van 27 december 2007 tot uitvoering van de artikelen 400, 403, 404 en 406 van het Wetboek van de inkomstenbelastingen 1992 en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2019-12-20 p-2ad200e11330f1427e0894f3 (context by lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7)

```text
Artikel 3/19
Wanneer de rechten van de Schatkist in gevaar zijn, kan worden beslist door de bevoegde ambtenaar van de administratie van de FOD Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen dat de bedragen ingeschreven op de Provisierekening btw van een belastingplichtige er niet langer ingeschreven worden voor het bedrag van de fiscale en niet-fiscale schulden waarvoor deze belastingplichtige hoofdschuldenaar of medeschuldenaar is, met het oog op het toewijzen van deze bedragen tot de betaling van deze schulden.
HOOFDSTUK 3. - Hoofdelijke aansprakelijkheid voor de fiscale en niet-fiscale schulden van een aannemer of onderaannemer
```

### royal-decree-2019-12-20 p-acdb6aca85fc273087f0f1d7 (cited by lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7)

```text
Artikel 4
Het krachtens artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen ingehouden bedrag moet worden gestort bij de ontvanger van de dienst van de administratie van de Federale Overheidsdienst Financiën belast met de inning en de invordering van fiscale en niet-fiscale schuldvorderingen, belast met de inning van de bedragen verschuldigd met toepassing van de artikelen 53 tot 59 van hetzelfde Wetboek.
De betaling van het ingehouden bedrag moet worden verricht op hetzelfde tijdstip als de betaling aan de aannemer en uitsluitend door storting of overschrijving op de financiële rekening van de ontvanger bedoeld in het eerste lid.
Op het stortings- of overschrijvingsbewijs moeten achtereenvolgens het ondernemings-nummer, het bedrag en de datum van de factuur waarop de betaling van de inhouding betrekking heeft, en de naam van de in tweede lid bedoelde aannemer worden vermeld.
Gelijktijdig met de vermelde storting of overschrijving, zendt degene die de storting moet verrichten, aan de ontvanger bedoeld in het eerste lid een afschrift van de facturen waarop de betaling betrekking heeft.
```

### royal-decree-2019-12-20 p-dbdfa269947dca0a504f4077 (context by lk-c72a7d90-6745-4c83-a9c3-2003abb2a8d7)

```text
Artikel 5
Het attest bedoeld in artikel 55, § 5, tweede lid van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen is geldig gedurende twintig dagen volgend op de uitreiking ervan door de bevoegde ontvanger.
```

### royal-decree-2023-04-07 p-c8dd043f66699d8e7b1f5f0b (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50quater. De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren die een kwaliteitsborgingssysteem toepassen.
```

### royal-decree-2023-04-07 p-8499fda7633b752f7cb07012 (cited by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50quinquies. De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt in elk paritair comit� dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de bouwplaats, waardoor zij vallen onder het ressort van dat paritair comit�.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, � 2, kan de in het eerste lid bedoelde collectieve arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comit�s beschikken over een sectorale vormingsinstelling, kan deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de basisveiligheidsopleiding die zij verstrekken.
```

### royal-decree-2023-04-07 p-77172b15604b636b629289cf (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50sexies. Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, � 1, derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, � 2 zijn eveneens van toepassing op de zelfstandigen.
```

### royal-decree-2001-01-25 p-33cb258f1f8e074dfe7b2d65 (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50quater. [1 De aannemers zorgen ervoor dat de basisveiligheidsopleiding wordt gevolgd bij organisatoren
die een kwaliteitsborgingssysteem toepassen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (cited by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2023-04-07 p-3e2acf8ad30d7a358b065ecc (cited by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50septies. De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, � 1 tot � 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1� de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun werknemers;
2� de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een beroepsactiviteit op de bouwplaats uitoefenen;
3� de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk, een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische werkgever, werknemers en zelfstandigen."
```

### royal-decree-2023-04-07 p-b1e84b8714e043461d9307fc (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 2. - In bijlage I, deel A, afdeling III Niet limitatieve lijst van de preventieregels en -maatregelen bedoeld in afdeling I, eerste lid, 3�, a., bij hetzelfde besluit worden de volgende wijzigingen aangebracht:
1� In punt 7� worden de woorden "evenals de algemene regels betreffende het verspreiden van informatie, instructies en bevelen aan deze personen" vervangen door de woorden "evenals de algemene regels betreffende de verbale en non-verbale communicatie op de bouwplaats en de algemene regels inzake het toezicht op de tenuitvoerlegging ervan, inzonderheid, met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan deze personen, zodat deze te allen tijde begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze personen om zich door middel van geschikte communicatiemiddelen verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze personen zich in een meertalige omgeving bevinden."
2� In punt 8� worden de woorden "evenals deze betreffende de informatie van de werknemers en het verspreiden van de instructies die voor hen bestemd zijn" vervangen door de woorden "evenals algemene regels betreffende de verbale en non-verbale communicatie op de bouwplaats, inzonderheid met het oog op:
a) het verspreiden van informatie, instructies en bevelen aan de werknemers, zodat deze te allen tijde begrepen worden en daadwerkelijk kunnen worden toegepast;
b) de mogelijkheid voor deze werknemers om zich door middel van geschikte communicatiemiddelen verstaanbaar te maken;
c) het maken van praktische afspraken over de communicatie en verstaanbaarheid, wanneer deze werknemers zich in een meertalige omgeving bevinden."
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### royal-decree-2023-04-07 p-6fe996fac710615354b96193 (cited by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 3. - Dit besluit treedt in werking op 15 april 2023.
Zonder afbreuk te doen aan de toepassing van de bepaling van artikel 50bis, � 2 van het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen, dienen de personen die op 15 april 2023 reeds werkzaam zijn op tijdelijke of mobiele bouwplaatsen de basisveiligheidsopleiding te hebben gevolgd uiterlijk op 15 april 2024.
```

### royal-decree-2023-04-07 p-070ee5fd3b249d801c1a803e (context by lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01)

```text
Art. 4. - De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### royal-decree-2024-07-17 p-a05a4fff5edb6230f38cdfd0 (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel uitvoering te geven aan artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen (hierna: "koninklijk besluit nr. 38").
```

### royal-decree-2024-07-17 p-6103db8a5140ebf49e5a18b8 (cited by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
Artikel 15/1 voert een inhoudingsplicht in voor opdrachtgevers en aannemers in de bouw- en de schoonmaaksector. Bij de betaling van facturen dienen zij 15% van het verschuldigde factuurbedrag in te houden en dit bedrag door te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut.
Daartoe wordt de invoering voorzien van een nieuw hoofdstuk IIbis in het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen (hierna : "ARS"), getiteld "Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude". Dit nieuwe hoofdstuk IIbis schrijft de modaliteiten voor met betrekking tot de overschrijving van het bedrag dat moet worden ingehouden in navolging van de inhoudingsplicht, bepaalt de nadere regels met betrekking tot de toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het ingehouden bedrag en bepaalt de modaliteiten van teruggave van de gestorte bedragen aan de aannemer of onderaannemer wanneer het ingehouden bedrag het bedrag van de sociale schulden overschrijdt (nieuwe artikelen 53bis/1 tot 53bis/4 van het ARS).
Daarnaast wordt tevens een verwerkingsverantwoordelijke (het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen) aangeduid voor een aantal verwerkingen van persoonsgegevens met toepassing van diverse bepalingen van het koninklijk besluit nr. 38, met name de artikelen 15/1 (inhoudingsplicht), 17bis, § § 1ter, 1quater en 1quinquies (administratieve geldboetes), 23bis/1, 23bis/2 en 23bis/3 (register van werkend vennoten en helpers). Daartoe wordt een artikel 53bis/4 ingevoegd in het ARS.
Gelet op het legaliteitsbeginsel worden alle essentiële modaliteiten van de gegevensverwerking bij of krachtens de wet geregeld.
Wat de opmerking van de Raad van State in zijn advies 76.165/1 van 17 mei 2024 betreft omtrent de maximale bewaartermijn, bepaalt artikel 15/1, § 2, tweede lid, van het koninklijk besluit nr. 38 de maximale bewaartermijn van de persoonsgegevens die in het kader van de inhoudingsplicht worden verwerkt in een gegevensbank (namelijk vijf jaar). Deze gegevensbank omvat niet enkel een overzicht van sociale schulden en de gegevens van de aannemers of onderaannemers, maar ook de facturatiegegevens die door het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen worden opgevraagd. De verwerking van deze gegevens is onontbeerlijk voor de implementatie en de handhaving van de inhoudingsplicht voor zelfstandigen en beperkt tot wat noodzakelijk is voor de doeleinden waarvoor zij worden verwerkt.
Wat de opmerking van de Raad van State betreft omtrent het ontbrekende advies van de Gegevenbeschermingsautoriteit, wijs ik er op dat de bepalingen betreffende het register van de werkende vennoten en de helpers en de inhoudingsplicht uit de programmawet 22 december 2023 reeds het voorwerp vormden van het advies van de Gegevensbeschermingsautoriteit nr. 05/2024 van 19 januari 2024. Hoewel dit advies niet binnen de wettelijke termijnen werd verstrekt, werd het advies toch in grote lijnen gerespecteerd. Daarom werd geen nieuw advies gevraagd van de Gegevensbeschermingsautoriteit naar aanleiding van dit koninklijk besluit dat uitvoering geeft aan artikel 15/1 van het koninklijk besluit nr. 38, en louter nadere bepalingen en modaliteiten voorziet met betrekking tot de inhoudingsplicht. Bovendien blijkt uit de uitgevoerde gegevensbeschermingseffectbeoordeling dat er geen verhoogd residueel risico voor de verwerking van persoonsgegevens bestaat dat niet kan worden beperkt door maatregelen die volgens de beschikbare technologie en uitvoeringskosten redelijk zijn.
Het besluit werd voor het overige aangepast aan de bemerkingen geformuleerd door de Raad van State in zijn advies 76.165/1 van 17 mei 2024.
Ik heb de eer te zijn,
Sire,
Van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaar,
De Minister van Zelfstandigen,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### royal-decree-2024-07-17 p-f5ec7d25df20e7e7089cc217 (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2024/07/17/2024203814/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### dpa-advice-2024-05-programme-act-withholding p-86851764edbdfa73b35a76b7 (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
aangezien het voorontwerp het RSVZ de mogelijkheid voorbehoudt om administratieve boeten
op te leggen aan opdrachtgevers die niet voldoen aan hun inhoudingsplicht. De Autoriteit
begrijpt dat een dergelijke implementatie noodzakelijkerwijs de verwerking van
persoonsgegevens met zich meebrengt, in ieder geval wanneer de opdrachtgever een
natuurlijke persoon is. In het voorontwerp wordt echter niet gespecificeerd welke
persoonsgegevens in deze context zouden worden verwerkt. Bijgevolg merkt de Autoriteit op
dat het voorontwerp moet worden aangepast zodat de categorieën gegevens
betreffende de opdrachtgevers worden vermeld.
e. De bewaartermijn van de gegevens
Wat betreft het eerste luik
37. De Autoriteit begrijpt dat het voorontwerp voorziet in een wijziging van het WER zodat de in
```

### dpa-advice-2024-05-programme-act-withholding p-c28070fc8a285fe5845d6974 (cited by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
artikel III.18 vastgestelde bewaartermijn van 30 jaar wordt verlengd. §4° van het WER is ook
van toepassing op de gegevens van werkende vennoten/helpers. Hierbij heeft de Autoriteit
geen opmerkingen. De Autoriteit wil echter de aandacht van de aanvrager vestigen op het feit
dat in een wetstekst ook moet worden bepaald hoe lang de gegevens van de werkende
vennoten /helpers worden bewaard wanneer deze door het RSVZ worden verwerkt met het
oog op het onderzoeken en vervolgen van strafbare feiten in verband met statuutfraude. Voor
zover deze bewaartermijn niet reeds in een andere bestaande wetstekst is
vastgesteld, verzoekt de Autoriteit de aanvrager de bewaartermijn te specificeren voor
de persoonsgegevens van werkende vennoten/helpers wanneer het RSVZ deze
verwerkt ten behoeve van onderzoek / vervolging van strafbare feiten in verband
met statuutfraude.
Advies 05/2024 - 14/27
Wat het tweede luik betreft
38. Artikel 66 van het voorontwerp tot invoeging van een nieuw artikel 15/1 in het KB nr. 38
bepaalt dat gegevens met betrekking tot sociale schulden maximaal vijf jaar in de databank
worden bewaard. Indien een periode van 5 jaar passend lijkt, verzoekt de Autoriteit de
aanvrager het beginpunt van deze periode van 5 jaar aan te geven.
39. De Autoriteit merkt op dat in het voorontwerp is bepaald dat een opdrachtgever die zijn
inhoudingsplicht niet is nagekomen, een administratieve geldboete wordt opgelegd indien de
inbreuk door een bevoegde ambtenaar van het RSVZ wordt vastgesteld 18. De
```

### dpa-advice-2024-05-programme-act-withholding p-3448ccad51169ac9e0470095 (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
tenuitvoerlegging van deze sanctie impliceert dus dat het RSVZ de persoonsgegevens van de
opdrachtgever (wanneer deze een natuurlijke persoon is) verwerkt met het oog op de
vaststelling van de inbreuk en het opleggen van de boete. Het voorontwerp bepaalt geen
bewaartermijn van de gegevens betreffende de opdrachtgevers. Voor zover deze
bewaartermijn niet reeds in een andere bestaande wetstekst is vastgesteld,
verzoekt de Autoriteit de aanvrager de bewaartermijn te specificeren voor de
persoonsgegevens van de opdrachtgevers wanneer het RSVZ deze verwerkt ten
behoeve van onderzoek / vervolging van strafbare feiten in verband met
statuutfraude.
f. de ontvangers of categorieën ontvangers aan wie de gegevens worden
meegedeeld en de omstandigheden waarin ze zullen worden meegedeeld
Wat betreft het eerste luik
40. Volgens het voorontwerp krijgt het grote publiek toegang tot de volgende gegevens door
Public Search te raadplegen: de namen en voornamen van de werkende vennoten/helpers
alsook hun status als werkende vennoten/helpers. 19 De Autoriteit twijfelt aan de noodzaak en
evenredigheid van deze publicatiemaatregel.
41. De voorbereidende werkzaamheden rechtvaardigen deze brede toegang als volgt: «het is
bovendien ook belangrijk dat elke burger kan weten of een persoon verbonden is aan een
vennootschap en, omgekeerd, een overzicht heeft van de actieve vennoten van een
18
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55
euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het
moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2
nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd
afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat
zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het
Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot
maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren,
na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies
uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of
het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen
vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der
zelfstandigen.
```

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (cited by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7)

```text
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen,
Pagina 13 van 38 Copyright Belgisch S taatsblad 09-06-2026
beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit
artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte
van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28
december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare
gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel
te vatten.
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7, lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7, lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7, lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-83e47a15-41ec-4d33-92b6-3e3ff30298a7, lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-d62da0e5-763b-435a-9863-50f8a1043969; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-d62da0e5-763b-435a-9863-50f8a1043969)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-d62da0e5-763b-435a-9863-50f8a1043969)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### programme-act-2026 p-6d3df61857b34ccc5971cbf7 (context by lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 141. Dit hoofdstuk treedt in werking op 1 juli 2026.
TITEL 8. - Zelfstandigen
HOOFDSTUK 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2026 p-dc87e38539ba4a87762e31f5 (cited by lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 142. In artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt vervangen als volgt:
" § 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het vorige lid.";
2° in paragraaf 5 worden de woorden "de in § 4 bedoelde verplichting" vervangen door de woorden "de in § 6 bedoelde verplichting" en worden de woorden "de gegevens bedoeld in paragraaf 2" vervangen door de woorden "de gegevens bedoeld in paragraaf 4";
3° in paragraaf 6 worden de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2" vervangen door de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4".
```

### programme-act-2026 p-68630e150f3dac5bd771768c (context by lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a, lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 143. In artikel 17ter van hetzelfde koninklijk besluit, laatst gewijzigd bij de programmawet van 22 december 2023, wordt tussen het vierde en het vijfde lid een lid ingevoegd, luidende:
"Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt, meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid, artikel 17bis, § 1bis of artikel 17bis, § 1ter.".
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c, lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a)

```text
§ 4. [2. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer
of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met
een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending
waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving
de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de
sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het
publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als
schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het
vorige lid ]2.
```

### rsvz-withholding p-c3fc03a5300664c21c6d5630 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Inhoudingsplicht in het sociaal statuut van de zelfstandigen
```

### rsvz-withholding p-1240245f018e3618a0ddb72c (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Inhoudingsplicht vanaf 30 oktober 2026
De inhoudingsplicht in het sociaal statuut van de zelfstandigen zal van toepassing zijn vanaf 30 oktober 2026.
De inhoudingsplicht is een verplichting voor de opdrachtgevers en aannemers die activiteiten (laten) uitvoeren in de bouw- en schoonmaaksectoren om - op het ogenblik van de betaling - 15% van het factuurbedrag (exclusief btw) van de aannemer of onderaannemer waarop ze een beroep doen, in te houden als blijkt dat die laatste sociale schulden heeft in het kader van het sociaal statuut van de zelfstandigen.
Opgelet! Er bestaat ook een inhoudingsplicht voor de RSZ en de FOD Financiën.
```

### rsvz-withholding p-9bddda8c5a96cc9e748a5eaf (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Wat is de inhoudingsplicht?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt voor alle opdrachtgevers, aannemers en onderaannemers die:
werken in onroerende staat (laten) uitvoeren zoals bedoeld in artikel 30bis, §1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) en;
waarvan de medecontractant sociale schulden heeft in het sociaal statuut van de zelfstandigen.
Opgelet! De inhoudingsplicht geldt niet voor particulieren die werken laten uitvoeren uitsluitend voor privédoeleinden.
```

### programme-act-2026 p-74d8ff1a3571aa807755d5f4 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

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
Dossiernummer : 2026053001
Naar boven
Naar boven
```

### programme-act-2026 p-5769e094b53bee7945bbdfe1 (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Titel
2026003986
30 MEI 2026. - Programmawet
Bron: Kanselarij van de Eerste Minister
Publicatie: 1 juni 2026
Nummer: 2026003986
bladzijde: 29687
Dossiernummer: 2026-05-30/01
Inwerkingtreding : 1 juni 2026
Erratum :Publicatie van 19 juni 2026, nummer 2026201633, bladzijde 32763 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1981001048 1991003014 1996012650 2000022052 2008202687 2011009491 1927030201 2018040362 2006022888 1969062710 2010A09589 2002021488 1967072702 2004021170 2025005578 2003012302
3 uitvoeringbesluiten
```

### programme-act-2026 p-d216b62af9b6c4206b22a63f (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Inhoudstafel
TITEL 1. - Algemene bepaling
```

### dlpa-withholding-self-employed-2026-10-01 p-234261845802ecc2b5a7d0f5 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
bedragen verschuldigd in de hoedanigheid van ‘hoofdelijke aansprakelijke’;
de jaarlijkse forfaitaire bijdrage (evenals de aanhorigheden die de vennootschap verschuldigd is).
Uitzonderingen op de inhoudingsplicht
De inhoudingsplicht voor sociale bijdrageschulden in het sociaal statuut van zelfstandigen is niet van toepassing in een aantal gevallen:
de opdrachtgever is een particulier;
de betalingstermijn voor de sociale bijdragen is nog niet verstreken;
er werd een afbetalingsplan afgesloten dat correct wordt nageleefd;
de betrokken bedragen worden betwist voor de rechtbank;
er zijn eveneens RSZ-schulden of fiscale schulden vastgesteld, in welk geval de hierboven vermelde percentages van toepassing zijn.
Bedrag van de inhouding
Als er wordt vastgesteld dat een (onder)aannemer een sociale bijdrageschuld heeft boven een bepaalde drempel (voor 2026 vastgesteld op 2.647,00 EUR), dan wordt 15% van het factuurbedrag, excl. btw, ingehouden en doorgestort aan het RSVZ.
Heeft de (onder)aannemer daarnaast ook schulden bij de RSZ of de fiscus, dan gelden afwijkende percentages. Onderstaand overzicht geeft de toepasselijke regels weer:
Opgelet: een onderneming zal niet als schuldenaar van sociale bijdrageschulden (RSVZ) in het sociaal statuut van zelfstandigen worden aangeduid als de onderneming al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ én als schuldenaar van fiscale schulden bij de FOD Financiën.
De totale inhouding op de factuur (alle stelsels samen) kan aldus nooit meer bedragen dan 50% van het factuurbedrag (excl. BTW).
Controle van de inhoudingsplicht
Voorafgaand aan de betaling van een factuur, dient te worden nagegaan of er een inhouding op de factuur van de (onder)aannemer moet worden uitgevoerd.
Dat kan via de webapplicatie www.checkinhoudingsplicht.be door het ondernemingsnummer of de identificatiegegevens van de (buitenlandse) (onder)aannemer in te voeren.
De (onder)aannemer wordt vervolgens aangeduid met een groene dan wel een rode status.
Een groene status betekent dat er geen inhouding vereist is. Bij een rode status berekent de webapplicatie automatisch het toepasselijke percentage en worden het rekeningnummer en de mededeling voor de doorstorting meegedeeld.
Opgelet: het is steeds belangrijk eerst de inhouding door te storten en pas nadien het saldo van de factuur te betalen aan de (onder)aannemer. Wanneer geen inhouding vereist is, kan een controleattest worden gedownload en als bewijs worden bewaard, op voorwaarde dat de factuur wordt betaald vóór het verstrijken van de geldigheidsduur ervan.
```

### dlpa-withholding-self-employed-2026-10-01 p-7c1d5dff22339172a4742dfb (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Sancties bij niet-naleving van de inhoudingsplicht
Wie de inhoudingsplicht niet naleeft, riskeert een administratieve geldboete gelijk aan 15% van het factuurbedrag, met een wettelijk plafond (voor 2026 vastgesteld op 10.578,23 EUR). Bij herhaalde niet-naleving wordt deze geldboete verdubbeld, ditmaal zonder wettelijk plafond. Behoort de opdrachtgever zelf tot de bouw- of schoonmaaksector en blijft de opgelegde boete onbetaald, dan kan hij op zijn beurt met een rode status op de webapplicatie worden geconfronteerd.
Daarnaast kan een opdrachtgever die de inhoudingsplicht niet toepast, mee verantwoordelijk worden gesteld voor de schulden van de betrokken (onder)aannemer.
Inwerkingtreding
De invoering van de nieuwe inhoudingsplicht voor sociale bijdrageschulden bij het RSVZ was oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld en zal uiteindelijk vanaf 1 oktober 2026 in werking treden: vanaf die datum wordt het systeem operationeel en verstuurt het RSVZ de eerste aanmaningsbrieven. De eerste effectieve inhoudingen op facturen kunnen worden toegepast vanaf 30 oktober 2026.
Professionele opdrachtgevers en aannemers doen er goed aan zich tijdig voor te bereiden op de nieuwe bepalingen, aangezien deze een aangepaste werkwijze en bijkomende controlemaatregelen zullen vereisen ten aanzien van hun (onder)aannemers.
Wil je weten welke concrete gevolgen dit heeft voor jouw onderneming? Neem contact op met ons team.
DELEN:
Contactpersonen
Matthias Dhaene
Marjoline Muylle
Schrijf u hier in op onze nieuwsbrief
```

### dlpa-withholding-self-employed-2026-10-01 p-abdb076a6b6c468fc4aefdd8 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Recent nieuws
```

### dlpa-withholding-self-employed-2026-10-01 p-02f71e0ae418ca86e1188fe5 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Ondernemingsstrafrecht
Ondernemingsstructuur en oprichting
Overname van aandelen of handelszaken
Vereffening
Aanneming, bouw en projectontwikkeling
(Handels)huur
Mede-eigendom en appartementsrecht
Milieu
Overheidsopdrachten en PPS
Ruimtelijke ordening
Vastgoedcontracten en -transacties
Verzekerings-en aansprakelijkheidsrecht
Agentuur, concessie en franchise
Commerciële contracten en conflicten
E-commerce
IT en software
Koop, huur en leasing
Verzekeringscontracten
Arbeidsrecht
Internationale tewerkstelling en detachering
```

### dlpa-withholding-self-employed-2026-10-01 p-33c8a5fd6c24fb30cebeb275 (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Sociaal overleg, collectief ontslag en herstructurering
Sociale inspectie
Socialezekerheidsrecht
Uitzendarbeid
Welzijn op het werk en arbeidsongevallen
Werken met zelfstandigen / outsourcing
Overheidsopdrachten en PPS
Consumentenbescherming
Intellectuele eigendom en bedrijfsgeheimen
IT en software
Mededingingsrecht
Oneerlijke concurrentie en marktpraktijken
Privacy en GDPR
Arbitrage
Bemiddeling
Collectief procederen
Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht Ga naar overzicht
16/09/2026
```

### dlpa-withholding-self-employed-2026-10-01 p-a1c29d4f3fec3af9eb3cc400 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Uit­brei­ding inhou­dings­plicht naar soci­aal sta­tuut van zelf­stan­di­gen van­af 1 okto­ber 2026
Terug
Expertise:
HR
Vanaf 1 oktober 2026 wordt de inhoudingsplicht in de bouw- en schoonmaaksector uitgebreid met een nieuwe categorie van schulden: de onbetaalde sociale bijdragen van zelfstandige (onder)aannemers. Deze uitbreiding naar het sociaal statuut van zelfstandigen komt bovenop de bestaande inhoudingsplicht voor fiscale en sociale schulden bij de RSZ, en heeft gevolgen voor elke onderneming die facturen betaalt aan (onder)aannemers in deze sectoren. Dit artikel geeft een overzicht van de belangrijkste aandachtspunten.
Kernpunten
Vanaf 1 oktober 2026 moet ook worden nagegaan of een (onder)aannemer sociale bijdragen als zelfstandige verschuldigd is.
Is dat het geval, dan wordt 15% van het factuurbedrag ingehouden en doorgestort aan het RSVZ.
De controle gebeurt via de webapplicatie www.checkinhoudingsplicht.be.
Het RSVZ staat in voor het toezicht op de naleving van de inhoudingsplicht: bij niet-naleving kan een geldboete worden opgelegd, en kan de opdrachtgever mee verantwoordelijk worden gesteld voor de schulden van de (onder)aannemer.
Wat houdt de inhoudingsplicht in?
De inhoudingsplicht bestaat al langer voor fiscale en sociale schulden bij de RSZ. Vanaf 1 oktober 2026 komt hier een derde categorie bij: onbetaalde sociale bijdragen van zelfstandige (onder)aannemers. Het principe is eenvoudig: wie een factuur betaalt aan een aannemer of onderaannemer uit de bouw- of schoonmaaksector, moet vooraf nagaan of die laatste schulden heeft. Is dat het geval, dan wordt het factuurbedrag niet volledig uitbetaald. Een deel ervan wordt ingehouden en rechtstreeks doorgestort aan de bevoegde overheidsinstantie; het overige deel wordt aan de (onder)aannemer betaald.
Toepassingsgebied
Deze verplichting geldt zowel voor de opdrachtgever die een aannemer betaalt, als voor de aannemer die op zijn beurt een (onder)aannemer betaalt. Onder 'opdrachtgever' wordt begrepen: iedereen die de opdracht geeft om, tegen betaling van een prijs, werken te laten uitvoeren.
De inhoudingsplicht geldt voor elke professionele opdrachtgever die werken laat uitvoeren door een aannemer of (onder)aannemer uit de bouw- of schoonmaaksector, ongeacht of de opdrachtgever zelf tot een van deze sectoren behoort. Opgelet: de inhoudingsplicht geldt niet voor particuliere opdrachtgevers die onroerende werken laten uitvoeren uitsluitend voor privédoeleinden.
‘Sociale schulden’ binnen het sociaal statuut van zelfstandigen
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van zelfstandigen:
de opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden);
administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO;
administratieve geldboeten voor laattijdige en fictieve aansluiting;
```

### liantis-rsvz-withholding p-f8d825df830661651b38a6c4 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Meest gezocht
hervorming vennootschapsrecht
Klantenadviseur
mobiliteitsbudget
ondernemingsnummer aanvragen
zaak starten
My Liantis
Kruimelpad
/
Inhoudingsplicht voor sociale schulden bij het RSVZ: wat houdt dit in?
```

### liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4 (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Inhoudingsplicht voor sociale schulden bij het RSVZ: wat houdt dit in?
Er geldt een nieuwe inhoudingsplicht in de bouw- en schoonmaaksector. Ze is van toepassing op professionele opdrachtgevers die onroerende werkzaamheden laten uitvoeren door aannemers of onderaannemers die actief zijn in deze sectoren en sociale schulden hebben in het sociaal statuut der zelfstandigen.
De invoering van deze maatregel was oorspronkelijk gepland op 1 januari 2026, maar werd uitgesteld naar 1 oktober 2026. Rekening houdend met de verschillende stappen van het mechanisme (vaststelling van een sociale schuld door het RSVZ vanaf 1 oktober 2026, verwittiging van de betrokken onderneming, termijn om de schuld te regelen, enz.), betekent dit concreet dat de inhoudingen op facturen vanaf 30 oktober 2026 moeten worden toegepast.
De inhoudingsplicht bij schulden in het sociaal statuut der zelfstandigen komt bovenop de al bestaande inhoudingen voor RSZ en fiscale schulden. Ze maakt deel uit van de strijd tegen sociale fraude en bouwt onder meer voort op het register van werkende vennoten en helpers, dat op 1 juli 2024 werd ingevoerd.
```

### liantis-rsvz-withholding p-ad29a8559e24bac338d3da2c (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Wie valt onder deze verplichting?
De inhoudingsplicht geldt voor elke professionele opdrachtgever - ook buiten de betrokken sectoren - die onroerende werkzaamheden laat uitvoeren door een aannemer of onderaannemer uit de bouw- of schoonmaaksector.
Een opdrachtgever kan dus bijvoorbeeld zijn:
een bakker (buiten de betrokken sectoren) die de renovatie van zijn atelier toevertrouwt aan een bouwbedrijf;
een ondernemer in de bouwsector (betrokken sector) die een tegelzetter als onderaannemer inschakelt.
Vooraleer een factuur voor werkzaamheden in de betrokken sectoren wordt betaald, moet de opdrachtgever via de publieke applicatie ‘Check Inhoudingsplicht’ nagaan of de aannemer of onderaannemer in het rood staat, wat betekent dat hij sociale schulden heeft boven een bepaald bedrag (in 2026: boven 2.647 euro). In dat geval is de opdrachtgever verplicht een inhouding toe te passen op het factuurbedrag.
Een beveiligde webservice, billRetainment, laat professionals toe om de eventuele schulden van meerdere ondernemingen tegelijk te raadplegen en de inhoudingen automatisch te verwerken.
```

### oeccbb-inasti-withholding-2026-10-26 p-b1209211899216a970c4b61c (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
8. Conclusion opérationnelle sur la retenue INASTI dans la construction et le nettoyage
Le praticien retiendra que l'article 15/1 de l'arrêté royal n° 38 instaure une obligation de retenue distincte, propre au statut social des indépendants, qui emprunte son champ d'application à la retenue sur facture et s'articule avec elle. La qualification des travaux et l'identification des donneurs d'ordre soumis à l'obligation se font avec les outils de l'article 30bis ; ce qui change, ce sont les dettes visées, le seuil indexé, la règle de coordination avec l'ONSS et le SPF Finances, et une sanction dont la base exacte reste à confirmer.
En pratique, la consultation du service en ligne intervient au jour du paiement, non au seul enregistrement de la facture, et la référence de consultation fait preuve pour le volet social. Côté entrepreneur indépendant, le courrier d'avertissement de l'INASTI annonce le risque de désignation ; celle-ci dépend aussi du seuil, de l'exigibilité et du déploiement progressif, et la régularisation ou un plan d'apurement respecté y mettent fin à la mise à jour suivante.
Trois points restent à suivre : la phase ultérieure annoncée par l'INASTI, qui étendra les dettes visées aux amendes d'affiliation tardive ou fictive et aux frais ; la publication annuelle des montants indexés ; et la base exacte de l'amende, à confirmer sur le texte consolidé de l'article 15/1.
Vous repartirez avec une lecture ordonnée de l'article 15/1 de l'arrêté royal n° 38 : son articulation avec le champ de l'article 30bis, la liste des dettes que l'INASTI prend en compte et celles qu'il écarte, la portée exacte des statuts vert, gris et rouge, et la règle de coordination qui empêche la retenue INASTI de s'ajouter à une double désignation ONSS et fiscale. Votre pratique s'en trouvera renforcée : lecture des procédures de paiement de vos clients donneurs d'ordre, calcul de la retenue sur la bonne base, anticipation du risque d'amende et de désignation en cascade, et conseil à l'entrepreneur indépendant dès la réception du courrier d'avertissement.
```

### oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6 (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Références
1 Art. 15/1 de l'arrêté royal n° 38 du 27 juillet 1967 organisant le statut social des travailleurs indépendants, inséré par l'art. 65 de la loi-programme du 22 décembre 2023 (MB 29 décembre 2023).
2 INASTI, « Obligation de retenue dans le statut social des travailleurs indépendants », inasti.be (consulté le 23 octobre 2026).
3 INASTI, Rapport annuel 2023 — Législation et jurisprudence.
4 Arrêté royal du 17 juillet 2024 modifiant l'arrêté royal du 19 décembre 1967 portant règlement général en exécution de l'arrêté royal n° 38 (MB 26 juillet 2024) ; INASTI, rapport annuel Législation et jurisprudence (publié en juillet 2025).
5 INASTI, « Obligation de retenue sur factures : l'INASTI accompagne les entreprises avant l'entrée en vigueur du dispositif », communication aux entreprises (2026).
6 Comité général de gestion pour le statut social des travailleurs indépendants, avis n° 2024/03 du 11 mars 2024.
7 Art. 30bis, § 1er, 1°, a), de la loi du 27 juin 1969 révisant l'arrêté-loi du 28 décembre 1944 concernant la sécurité sociale des travailleurs.
8 INASTI, « Le champ d'application de l'obligation d'inscription à la BCE », inasti.be.
9 Sécurité sociale, « Article 30bis — Retenue sur facture : notions, consultation et paiement de la retenue sur facture », socialsecurity.be.
10 VLAIO, « Uitbreiding inhoudingsplicht uitgesteld naar 2026 », 3 juin 2024. L'arrêté fixant au 30 octobre 2026 le début des retenues n'a pu être identifié au moment de la rédaction ; la date est celle communiquée par l'INASTI.
11 Comité général de gestion pour le statut social des travailleurs indépendants, avis n° 2023/17 du 31 octobre 2023, « Mise en place d'un registre des associés actifs et aidants & d'une obligation de retenue en cas de dettes sociales ».
```

### oeccbb-inasti-withholding-2026-10-26 p-214dd4e1e693052aadee6916 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Mots clés
SocialTravailleurSPF FinancesEntreprisesIndépendantsSecteur du nettoyageConstructionImmobilierINASTIprélevements obligatoiresobligation de retenue à la source
```

### oeccbb-inasti-withholding-2026-10-26 p-e033a047f270419287c36ddc (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Obligation de retenue INASTI: l'article 15/1 de l'AR n° 38 applicable au 30 octobre 2026
Temps de lecture: 16 min |
OECCBB | Ordre des Experts-comptables et Comptables brevetés de Belgique Société Royale
Construction et nettoyage — champ d'application, dettes visées, seuil indexé, cumul avec les retenues ONSS et fiscales et sanction : grille d'analyse en neuf critères
À partir du 30 octobre 2026, le donneur d'ordre qui paie des travaux immobiliers de construction ou de nettoyage doit vérifier si son cocontractant a des dettes dans le statut social des travailleurs indépendants et, le cas échéant, retenir 15 % du montant hors TVA au profit de l'INASTI. Le mécanisme de l'article 15/1 de l'arrêté royal n° 38 emprunte son champ d'application à l'article 30bis de la loi du 27 juin 1969, mais obéit à ses propres règles quant aux dettes visées, au seuil, au cumul et à la sanction. Le présent article les ordonne en neuf critères d'analyse à l'usage du praticien qui conseille des donneurs d'ordre comme des entrepreneurs.
```

### oeccbb-inasti-withholding-2026-10-26 p-30d77c2f99fc61e4d60d94c2 (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
1. Fondement légal et calendrier de l'obligation de retenue INASTI
L'article 65 de la loi-programme du 22 décembre 2023 a inséré un article 15/1 dans le chapitre II de l'arrêté royal n° 38 du 27 juillet 1967 organisant le statut social des travailleurs indépendants1. Le paragraphe 1er de cette disposition définit les notions de travaux, de donneur d'ordre, d'entrepreneur, de sous-traitant et de dettes sociales ; les paragraphes suivants organisent notamment la retenue de 15 % du montant hors TVA, due lorsque des dettes sociales sont établies lors du paiement, et son versement au profit de l'INASTI. L'INASTI présente le dispositif comme issu des articles 65 à 78 de la loi-programme2.
L'entrée en vigueur devait être fixée par le Roi, par arrêté délibéré en Conseil des ministres, au plus tard le 1er juillet 20243. L'application effective a toutefois été différée dans l'attente du déploiement complet du registre des associés actifs et aidants, puis annoncée pour 202610. Entre-temps, l'arrêté royal du 17 juillet 2024 a complété le règlement général d'exécution de l'arrêté royal n° 38 par un chapitre IIbis, qui règle le virement du montant retenu, son attribution et sa répartition entre les caisses d'assurances sociales, ainsi que la restitution de l'excédent4. L'INASTI a annoncé l'envoi de courriers d'avertissement à partir du 1er octobre 2026, mensuellement et de préférence par l'eBox5, et communique le 30 octobre 2026 comme date de début des retenues2 ; la retenue s'appréciant lors du paiement, elle vise les paiements effectués à partir de cette date, en principe y compris pour des factures antérieures.
L'INASTI publie un seuil de dettes de 2.647 euros pour l'année de référence 2026. Le projet d'arrêté soumis au Comité général de gestion pour le statut social des indépendants l'exprimait à 558,55 euros à l'indice 142,75, soit un peu plus de 2.500 euros en 20246 ; ce document préparatoire n'est pas la base normative du montant applicable. Toujours selon l'INASTI, le plafond de l'amende atteint 10.578,23 euros pour 20262. Ces montants sont indexés chaque année : la référence est le montant publié pour l'année du paiement, non un recalcul à partir de l'indice.
Siège de la règle : art. 15/1 de l'AR n° 38, inséré par l'art. 65 de la loi-programme du 22 décembre 2023 ; modalités d'exécution : AR du 17 juillet 2024.
Avertissements à partir du 1er octobre 2026 ; retenues sur les paiements à partir du 30 octobre 2026.
Montants indexés annuellement : seuil de 2.647 euros et plafond d'amende de 10.578,23 euros pour 2026.
```

### oeccbb-inasti-withholding-2026-10-26 p-2ef373184393e3bc381923fc (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
2. Champ d'application de la retenue INASTI : travaux visés et débiteurs de l'obligation
```

### programme-act-2023-12-22 p-911c7fd057dff04ae445d016 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 63
TITEL 4. - Ontwikkelingssamenwerking
ENIG HOOFDSTUK. - Wijziging van de programmawet van 20 december 2020 - Wijziging van de vereffeningsmodaliteiten voor de Belgische deelname aan de algemene en selectieve kapitaalsverhoging van de Internationale Bank voor Wederopbouw en Ontwikkeling
```

### programme-act-2023-12-22 p-3d1f0c9994b16001a0e3ea78 (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 64
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-cb0607041ddfbbee386cc898 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 65-71
Afdeling 2. - Wijzigingen van het Wetboek van economisch recht
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-2927c93f-04ea-4a12-93be-570ac89d159b)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### social-penal-code-2010 p-7f003f96fa06c91b4fe3b5af (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
(1)<W 2016-02-29/09, art. 31, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-94c773726fb1dd9089ace6a3 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 183/1. [1 Niet-aangegeven arbeid
Met een sanctie [2 van niveau 3]2 wordt bestraft eenieder, die arbeid verricht in ondergeschikt verband ten
overstaan van een werkgever die niet voldoet aan de bepalingen van de artikelen 4 tot 6 van het koninklijk besluit
van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel
38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid
van de wettelijke pensioenstelsels, en voor zover :
- deze werknemer [3 opzettelijk]3 deze arbeid uitoefent wetende dat deze niet aangegeven is;
- er tegen de werkgever eveneens een proces-verbaal werd opgesteld voor deze niet aangegeven
tewerkstelling.
Het eerste lid is niet van toepassing op de werknemers die tegelijk een vervangingsuitkering ontvangen en die
ten gevolge van de in het eerste lid bedoelde tewerkstelling tijdelijk het recht op deze vervangingsuitkering
kunnen verliezen en om die reden een andere administratieve of strafrechtelijke sanctie kunnen oplopen.]1
[3 De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel
gepleegd is als direct gevolg van zijn uitbuiting.]3
----------
Pagina 102 van 130 Copyright Belgisch S taatsblad 10-09-2026
(1)<Ingevoegd bij W 2016-02-29/09, art. 32, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2024-05-15/19, art. 96, 068; Inwerkingtreding : 01-07-2024>
(3)<W 2026-03-16/16, art. 45,2°, 073; Inwerkingtreding : 11-04-2026>
Afdeling 2. - Het niet aangaan van een arbeidsongevallenverzekering
```

### social-penal-code-2010 p-ac115d41304d1968188dac31 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 184. Het niet aangaan van een arbeidsongevallenverzekering
Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die geen
arbeidsongevallenverzekering heeft aangegaan bij een verzekeringsonderneming met toepassing van de
Arbeidsongevallenwet van 10 april 1971.
[1 Wanneer de inbreuk [2 opzettelijk]2 is gepleegd is de sanctie van niveau 4.]1
Wanneer de inbreuk [2 opzettelijk]2 is gepleegd, kan de rechter bovendien de straffen bepaald in de artikelen
106 en 107 uitspreken.
----------
(1)<W 2024-05-15/19, art. 97, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 46, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5/1. [1 - De mededeling van de aanwijzing van een verbindingspersoon in geval van detachering
van werknemers in België]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 37, 021; Inwerkingtreding : 30-12-2016>
```

### social-criminal-law-amendment-act-2026-03-16 p-6adec1885760e98bef09eee3 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 44. Artikel 182, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met een lid, luidende:
"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.".
```

### social-criminal-law-amendment-act-2026-03-16 p-efcd15cb98867f58d736e70e (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 45. In artikel 183/1 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016 en gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° het wordt aangevuld met een lid, luidende:
"De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel gepleegd is als direct gevolg van zijn uitbuiting.".
```

### social-criminal-law-amendment-act-2026-03-16 p-2cd7f9297992b866c9fef022 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 46. In artikel 184, tweede en derde lid, van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### social-criminal-law-amendment-act-2026-03-16 p-621b43109fb78ab91e91603b (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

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
Dossiernummer : 2026031616
Naar boven
Naar boven
```

### social-criminal-law-amendment-act-2026-03-16 p-8e1f8f4f0c2455479839cf89 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Titel
2026002190
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht
Bron: Justitie
Publicatie: 1 april 2026
Nummer: 2026002190
bladzijde: 19627
Dossiernummer: 2026-03-16/16
Inwerkingtreding : 1 september 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2005009650 2010009590 2022043127 2024202750 1996012650 2010A09589
```

### social-criminal-law-amendment-act-2026-03-16 p-7cf06b95c45c28833e9e9114 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-00f773a032c2b6193c2246fb (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 44. Artikel 182, § 1, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met een lid, luidende:
"Voor de in het eerste lid bedoelde inbreuken kan de rechter bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-2d97319f38c895d12f3f6b4c (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 45. In artikel 183/1 van hetzelfde Wetboek, ingevoegd bij de wet van 29 februari 2016 en gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° het wordt aangevuld met een lid, luidende:
"De inbreuk bedoeld in het eerste lid wordt niet bestraft wanneer ze door een slachtoffer van mensenhandel gepleegd is als direct gevolg van zijn uitbuiting.".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-c440f3ae2b53e1013b0f8a0b (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 46. In artikel 184, tweede en derde lid, van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-6a49e10e02db9d0186b9bbc5 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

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
Inhoudstafel van 1 april 2026
Numac : 2026002190
2026002190
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-cadc4fa3dfa0aa4d45863fcf (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Federale Overheidsdienst Justitie
16 MAART 2026. - Wet tot wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, van het Sociaal Strafwetboek en van verscheidene bepalingen van het sociaal strafrecht (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
De Kamer van volksvertegenwoordigers heeft aangenomen en Wij bekrachtigen, hetgeen volgt :
HOOFDSTUK 1. - Algemene bepaling
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-0bb23cd1cacfc6600a04d000 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-da6e4b6519e4f893e2a7c741 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 16 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
De Minister van Justitie,
A. VERLINDEN
De Minister van Socialefraudebestrijding,
R. BEENDERS
De minister van Zelfstandigen,
E. SIMONET
Met 's Lands zegel gezegeld :
De Minister van Justitie,
A. VERLINDEN
_______
Nota
```

### social-criminal-law-amendment-act-2026-03-16-gazette-nl p-058b79be5daa37c466aee68e (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
(1) Kamer van volksvertegenwoordigers
(www.dekamer.be)
Stukken : 56-1373
Integraal Verslag : 10 maart 2026
```

### social-criminal-law-amendment-act-2026-03-16-gazette-fr p-6dca19d3f9c02c42c6481a61 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 63. Dans l'article 17, 2°, de la même loi, les mots "qu'auteur, coauteur ou complice, en Belgique ou à l'étranger, à une peine principale correctionnelle ou criminelle, même assortie d'un sursis, consistant en un emprisonnement, une amende, une peine de travail, une surveillance électronique ou une probation autonome" sont remplacés par les mots "qu'auteur ou participant à une peine principale visée à l'article 36 du Code pénal, même assortie d'un sursis, consistant en une peine d'emprisonnement, une amende, une peine de travail, une peine de surveillance électronique ou une peine de probation".
CHAPITRE 9. - Entrée en vigueur
```

### social-criminal-law-amendment-act-2026-03-16-gazette-fr p-b42050dde83407abf7153e9a (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 64. Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi entrent en vigueur le jour de l'entrée en vigueur de la loi du 29 février 2024 introduisant le livre Ier du Code pénal et de la loi du 29 février 2024 introduisant le livre II du Code pénal.
Promulguons la présente loi, ordonnons qu'elle soit revêtue du sceau de l'Etat et publiée par le Moniteur belge.
Donné à Bruxelles, le 16 mars 2026.
PHILIPPE
Par le Roi :
Le Ministre de l'Emploi,
D. CLARINVAL
Le Ministre des Affaires sociales,
F. VANDENBROUCKE
La Ministre de la Justice,
A. VERLINDEN
Le Ministre de la Lutte contre la fraude sociale,
R. BEENDERS
La Ministre des Indépendants,
E. SIMONET
Scellé du sceau de l'Etat :
La Ministre de la Justice,
A. VERLINDEN
_______
Note
```

### social-criminal-law-amendment-act-2026-03-16-gazette-fr p-5af8cbf5fe5f587f85776a44 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
(1) Chambre des représentants
(www.lachambre.be)
Documents : 56-1373
Compte rendu intégral : 10 mars 2026
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-book-2-introduction-act-2024-02-29 p-14a936265b358b337e8dfd43 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 118.
<Opgeheven bij W 2026-03-16/08, art. 126, 006; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 5. - Inwerkingtredingsbepaling
```

### criminal-code-book-2-introduction-act-2024-02-29 p-ce2ef0664a868b7435acb04e (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 119.Deze wet treedt in werking [1 op 1 september 2026]1.
----------
(1)<W 2026-03-30/01, art. 253, 004; Inwerkingtreding : 03-04-2026>
```

### criminal-code-book-2-introduction-act-2024-02-29 p-9bc665e10ac9ddfedf6f95ac (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3518 (2023-2024) Integraal verslag: 22 februari 2024
```

### chamber-doc-56-1373-001-social-penal-code-bill p-ac63d4f62a29795a565d8661 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 44 Art. 44
Dit artikel vult artikel 182, § 1, van het Sociaal Cet article complète l’article 182, § 1er, du Code
Strafwetboek aan met een lid dat de rechter toestaat pénal social par l’alinéa qui permet au juge de pou-
de in de artikelen 106 en 107 voorziene bijkomende voir prononcer les peines accessoires prévues aux
straffen op te leggen wanneer hij kennis moet nemen articles 106 et 107 quand il a à connaître d’infractions
van in dat artikel bedoelde inbreuken die betrekking visées à cet article qui sont des infractions relatives à
hebben op de voorafgaande melding van werknemers la déclaration préalable pour les travailleurs salariés
die strafbaar zijn met een sanctie van niveau 4 en die punissables d’une sanction de niveau 4 et qui peuvent
sociale dumping kunnen uitmaken. constituer du dumping social.
Het gaat om een aanbeveling die is gedaan zowel Il s’agit d’une recommandation émise aussi bien par
door de Nationale Arbeidsraad in zijn advies nr. 2.394 le Conseil National du Travail dans son avis n° 2.394
van 19 december 2023 over het voorontwerp van wet du 19 décembre 2023 sur l’avant-projet de loi com-
tot aanvulling en wijziging van het Sociaal Strafwetboek plétant et modifiant le Code pénal social et diverses
en diverse bepalingen van sociaal strafrecht als door dispositions de droit pénal social que par le Conseil
de Adviesraad van het sociaal strafrecht in zijn ad- consultatif du droit pénal social dans son avis n° 2025/001
vies nr. 2025/001 van 29 april 2025, dat op eigen initiatief du 29 avril 2025 rendu d’initiative concernant des modi-
werd uitgebracht, betreffende de noodzakelijk door te fications nécessaires à apporter au droit pénal social à
voeren wijzigingen in het sociaal strafrecht als gevolg la suite de modifications législatives antérieures.
van eerdere wetswijzigingen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-217c0c2abc24bb1c5ac28da2 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 45 Art. 45
Dit artikel brengt twee wijzigingen aan in artikel 183/1 Cet article apporte deux modifications à l’article 183/1
van het Sociaal Strafwetboek. du Code pénal social.
Voor punt 1° kan worden verwezen naar de toelichting Pour le point 1°, on peut reprendre le commentaire
over het moreel bestanddeel dat in artikel 31 van het portant sur l’élément moral développé à l’article 31 du
wetsontwerp ontwikkeld werd. projet de loi.
In zijn punt 2° vult dit artikel 183/1 van het Sociaal En son point 2°, cet article complète l’article 183/1 du
Strafwetboek aan, dat bestraft eenieder die arbeid ver- Code pénal social qui punit toute personne qui accom-
richt in ondergeschikt verband die wetens en willens plit sciemment et volontairement un travail dans un lien
deze arbeid uitoefent wetende dat deze niet aangegeven de subordination en sachant qu’il n’est pas déclaré,
is, met een lid dat expliciet vermeldt dat dit artikel niet par un alinéa, suite à une recommandation émise par
van toepassing is op slachtoffers van mensenhan- le Conseil Consultatif du droit pénal social dans son
del, die als dusdanig worden erkend, naar aanleiding avis n° 2023/003 et dans son avis n° 2025/001 du 29 a
van een aanbeveling van de Adviesraad van het so- vril 2025 afin d’assurer la sécurité juridique des victimes
ciaal strafrecht in zijn advies nr. 2023/003 en in zijn de la traite des êtres humains.
advies nr. 2025/001 van 29 april 2025 om de rechtszeker-
heid van slachtoffers van mensenhandel te waarborgen.
De versie van het ontwerp van het ingevoegde lid in La version du projet d’alinéa inséré dans l’ar-
```

### chamber-doc-56-1373-001-social-penal-code-bill p-45f710d83e218e3dd6ed5be6 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
artikel 183/1 van het Sociaal Strafwetboek die voor advies ticle 183/1 du Code pénal social soumise pour avis au
aan de Raad van State werd voorgelegd, preciseerde Conseil d’État précisait explicitement que l’article 183/1
uitdrukkelijk dat artikel 183/1 niet van toepassing is op n’est pas applicable aux victimes de la traite des êtres
de als zodanig erkende slachtoffers van mensenhandel. humains reconnues comme telles.
Echter, in zijn advies nr. 78.472/16 van 24 decem- Cependant, dans son avis n° 78.472/16 du 24 dé-
ber 2025 (punt 28) formuleert de Raad van State de cembre 2025 (point 28), le Conseil d’État émet les
volgende overwegingen: “Het strafrechtelijk legaliteits- considérations suivantes: “Le principe de légalité en
beginsel vereist onder meer dat een strafbepaling wordt matière pénale exige notamment qu’une disposition
geformuleerd in bewoordingen op grond waarvan een- pénale soit formulée en des termes permettant à cha-
ieder, op het ogenblik waarop hij een gedrag aanneemt, cun, au moment où il adopte un comportement, de
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
42 DOC 56 1373/001
kan uitmaken of dat gedrag al dan niet strafbaar is. Het déterminer si ce comportement est ou non punissable.
vereist dat de wetgever in voldoende nauwkeurige, Il impose que le législateur définisse, en des termes
duidelijke en rechtszekerheid biedende bewoordingen suffisamment précis, clairs et offrant une sécurité juri-
bepaalt welke feiten strafbaar worden gesteld, zodat, dique, les faits qui sont incriminés, de manière à ce
enerzijds, diegene die een gedrag aanneemt, vooraf op que, d’une part, celui qui adopte un comportement
afdoende wijze kan inschatten wat het strafrechtelijke puisse apprécier à l’avance de manière adéquate la
gevolg van dat gedrag zal zijn en, anderzijds, aan de conséquence pénale de ce comportement et, d’autre
rechter geen al te grote beoordelingsbevoegdheid wordt part, qu’aucun pouvoir d’appréciation excessif ne soit
```

### chamber-doc-56-1373-001-social-penal-code-bill p-f77abb1497df4747c36be76a (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 63 Art. 63
In artikel 17, 2°, van dezelfde wet worden de woorden Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
“als dader, mededader of medeplichtige, in België of in het coauteur ou complice, en Belgique ou à l’étranger, à une
buitenland, tot een correctionele of criminele hoofdstraf, peine principale correctionnelle ou criminelle, même
zelfs met uitstel, bestaande uit een gevangenisstraf, een assortie d’un sursis, consistant en un emprisonnement,
geldboete, een werkstraf, een elektronisch toezicht of une amende, une peine de travail, une surveillance élec-
een autonome probatie” vervangen door de woorden “als tronique ou une probation autonome” sont remplacés par
dader of deelnemer, in België of in het buitenland, tot een les mots “qu’auteur ou participant à une peine principale
in artikel 36 van het Strafwetboek bedoelde hoofdstraf, visée à l’article 36 du Code pénal, même assortie d’un
zelfs met uitstel, bestaande uit een gevangenisstraf, een sursis, consistant en une peine d’emprisonnement, une
geldboete, een werkstraf, een straf onder elektronisch amende, une peine de travail, une peine de surveillance
toezicht of een probatiestraf”. électronique ou une peine de probation”.
HOOFDSTUK 9 CHAPITRE 9
Inwerkingtreding Entrée en vigueur
```

### chamber-doc-56-1373-001-social-penal-code-bill p-5981529c13b260b829cf4b96 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 64 Art. 64
De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, ,14, 16, 17, 18, Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18,
19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,
55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi
werking op de dag waarop de wet van 29 februari 2024 tot entrent en vigueur le jour de l’entrée en vigueur de la loi
invoering van boek I van het Strafwetboek en de wet du 29 février 2024 introduisant le livre Ier du Code pénal
van 29 februari 2024 tot invoering van boek II van het et de la loi du 29 février 2024 introduisant le livre II du
Strafwetboek in werking treedt. Code pénal.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 107
Gegeven te Brussel, 14 februari 2026. Donné à Bruxelles, le 14 février 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi:
De minister van Werk, Le ministre de l’Emploi,
David Clarinval David Clarinval
De minister van Sociale Zaken, Le ministre des Affaires sociales,
Frank Vandenbroucke Frank Vandenbroucke
De minister van Justitie, La ministre de la Justice,
Annelies Verlinden Annelies Verlinden
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b32e55337e0d5bc673244098 (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
De minister van Socialefraudebestrijding, Le ministre de la Lutte contre la fraude sociale,
Rob Beenders Rob Beenders
De minister van Zelfstandigen, La ministre des Indépendants,
Eléonore Simonet Eléonore Simonet
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
108 DOC 56 1373/001
COÖRDINATIE VAN DE ARTIKELEN
Basistekst Tekst aangepast aan het wetsontwerp
Hoofdstuk 2 – Wijziging van de wet van 5 maart 1952 betreffende de opdécimes op de
strafrechtelijke geldboeten
```

### chamber-doc-56-1373-003-social-penal-code-text-adopted p-8c9f63e75bb62e812f2cec5b (context by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 63 Art. 63
In artikel 17, 2°, van dezelfde wet worden de woorden Dans l’article 17, 2°, de la même loi, les mots “qu’auteur,
“als dader, mededader of medeplichtige, in België of in het coauteur ou complice, en Belgique ou à l’étranger, à une
buitenland, tot een correctionele of criminele hoofdstraf, peine principale correctionnelle ou criminelle, même
zelfs met uitstel, bestaande uit een gevangenisstraf, een assortie d’un sursis, consistant en un emprisonnement,
geldboete, een werkstraf, een elektronisch toezicht of une amende, une peine de travail, une surveillance élec-
een autonome probatie” vervangen door de woorden “als tronique ou une probation autonome” sont remplacés par
dader of deelnemer, in België of in het buitenland, tot een les mots “qu’auteur ou participant à une peine principale
in artikel 36 van het Strafwetboek bedoelde hoofdstraf, visée à l’article 36 du Code pénal, même assortie d’un
zelfs met uitstel, bestaande uit een gevangenisstraf, een sursis, consistant en une peine d’emprisonnement, une
geldboete, een werkstraf, een straf onder elektronisch amende, une peine de travail, une peine de surveillance
toezicht of een probatiestraf”. électronique ou une peine de probation”.
HOOFDSTUK 9 CHAPITRE 9
Inwerkingtreding Entrée en vigueur
```

### chamber-doc-56-1373-003-social-penal-code-text-adopted p-5b3e9fb3204eae90b121b252 (cited by lk-79fc0b3b-7e19-42d7-a796-c2e83bf202f4)

```text
Art. 64 Art. 64
De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, ,14, 16, 17, 18, Les articles 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18,
19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54,
55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in 55, 56, 57, 58, 59, 61, 62, 63 et 64 de la présente loi
werking op de dag waarop de wet van 29 februari 2024 tot entrent en vigueur le jour de l’entrée en vigueur de la loi
invoering van boek I van het Strafwetboek en de wet du 29 février 2024 introduisant le livre Ier du Code pénal
van 29 februari 2024 tot invoering van boek II van het et de la loi du 29 février 2024 introduisant le livre II du
Strafwetboek in werking treedt. Code pénal.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
Centrale drukkerij - Imprimerie centrale
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee; excerpt; retrieve the complete passage with source.passages)

```text
[... 3434 characters before]
 aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### social-security-act-1969 p-b6ff24808159ae86777dbf21 (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5)

```text
17) teelt van andere meerjarige gewassen;
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
```

### social-security-act-1969 p-8899f3390ee9a107ba7d658a (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (cited by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee; excerpt; retrieve the complete passage with source.passages)

```text
[... 3881 characters before]
g sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-6c89c928-accb-4fef-8f1e-c7f42facb0a5, lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### regulation-987-2009-consolidated-2018-01-01 p-b93fd83e93895bed1a9c6843 (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 18
Procedure voor de toepassing van artikel 16 van de basisverordening
Een verzoek van de werkgever of de betrokkene om een uitzondering op de artikelen 11 tot en met 15 van de basisverordening wordt, indien mogelijk vooraf, ingediend bij de bevoegde autoriteit of het orgaan dat is aangewezen door de autoriteit van de lidstaat waarvan de werknemer of de betrokkene toepassing van de wetgeving wenst.
```

### regulation-987-2009-consolidated-2018-01-01 p-0b02ff427c2d6dc39768c825 (cited by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 19
Verstrekking van informatie aan betrokkenen en werkgevers
1. Het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van titel II van de basisverordening van toepassing wordt, informeert de betrokkene en eventueel zijn werkgever over de in die wetgeving neergelegde verplichtingen. Het verleent hun de nodige hulp bij het vervullen van de op grond van die wetgeving verplichte formaliteiten.
2. Op verzoek van de betrokkene of de werkgever verstrekt het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van een bepaling van titel II van de basisverordening van toepassing is, een verklaring dat die wetgeving van toepassing is en vermeldt het eventueel tot welke datum en onder welke voorwaarden.
```

### regulation-987-2009-consolidated-2018-01-01 p-9124c6b9bb36647270697171 (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 20
Samenwerking tussen organen
1. De betrokken organen verstrekken het bevoegde orgaan van de lidstaat waarvan de wetgeving op grond van titel II van de basisverordening van toepassing is, de nodige gegevens voor de vaststelling van de datum waarop deze wetgeving van toepassing wordt, alsook de premies en bijdragen die de betrokkene en zijn werkgevers ingevolge die wetgeving verschuldigd zijn.
2. Het bevoegde orgaan van de lidstaat waarvan de wetgeving op een persoon van toepassing wordt op grond van titel II van de basisverordening, stelt het orgaan dat is aangewezen door de bevoegde autoriteit van de lidstaat waarvan de wetgeving het laatst op die persoon van toepassing was, in kennis van de datum waarop de toepassing van de wetgeving ingaat.
```

### regulation-987-2009-consolidated-2018-01-01 p-b88cb44ccd58ff269ed13e40 (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 4
Vorm en wijze van uitwisseling van gegevens
1. De Administratieve Commissie stelt de structuur, de inhoud en de opmaak van de documenten en de gestructureerde elektronische documenten vast, alsmede gedetailleerde instructies voor de wijze waarop deze worden uitgewisseld.
2. De gegevensuitwisseling tussen de organen of verbindingsorganen geschiedt langs elektronische weg, hetzij direct, hetzij indirect via de toegangspunten, in een gemeenschappelijke beveiligde omgeving die borg staat voor de vertrouwelijkheid en de bescherming van de uitgewisselde gegevens.
3. In hun communicatie met de betrokkenen maken de bevoegde organen gebruik van de per geval passende regelingen en geven zij daarbij zo veel mogelijk de voorkeur aan elektronische media. De Administratieve Commissie stelt de praktische regelingen vast voor het langs elektronische weg toezenden van informatie, documenten of beslissingen aan de betrokkene.
```

### regulation-987-2009-consolidated-2018-01-01 p-36c34636f9d88308efa9443d (cited by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 5
Juridische waarde van in een andere lidstaat afgegeven documenten en bewijsstukken
1. De door het orgaan van een lidstaat voor de toepassing van de basisverordening en de toepassingsverordening afgegeven documenten over iemands situatie en de bewijsstukken op grond waarvan de documenten zijn afgegeven, zijn voor de organen van de andere lidstaten bindend zolang de documenten of bewijsstukken niet door de lidstaat waar zij zijn afgegeven, zijn ingetrokken of ongeldig verklaard.
2. Bij twijfel omtrent de geldigheid van het document of de juistheid van de feiten die aan de vermeldingen daarin ten grondslag liggen, verzoekt het orgaan van de lidstaat dat het document ontvangt, het orgaan van afgifte om opheldering en eventueel om intrekking van het document. Het orgaan van afgifte heroverweegt de gronden voor de afgifte van het document en, indien noodzakelijk, de intrekking van het document.
3. Overeenkomstig lid 2, wordt, bij twijfel omtrent de geldigheid van het document of ondersteunend bewijs of de juistheid van de feiten die aan de vermeldingen daarin ten grondslag liggen, voor zover dit mogelijk is, de noodzakelijke verificatie van deze informatie of dit document op verzoek van het bevoegde orgaan uitgevoerd door het orgaan van de woon- of verblijfplaats.
4. Worden de betrokken organen het niet eens, dan kan door de bevoegde autoriteiten de zaak aan de Administratieve Commissie worden voorgelegd, zulks op zijn vroegst één maand na de datum waarop het orgaan dat het document heeft ontvangen zijn verzoek heeft ingediend. De Administratieve Commissie tracht binnen zes maanden na de datum waarop de zaak aan haar is voorgelegd, een voor beide zijden aanvaardbare oplossing te vinden.
```

### regulation-987-2009-consolidated-2018-01-01 p-ce93b4a0d284cbe75a4ed617 (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 6
Voorlopige toepassing van een wetgeving en voorlopige betaling van uitkeringen
1. Tenzij in de toepassingsverordening anders is bepaald, wordt in geval van een meningsverschil tussen de organen of autoriteiten van twee of meer lidstaten inzake de vaststelling van de toepasselijke wetgeving, op de betrokkene voorlopig de wetgeving van een van deze lidstaten toegepast, waarbij de rangorde als volgt wordt bepaald:
a) de wetgeving van de lidstaat waar de betrokkene feitelijk zijn werkzaamheden in loondienst of anders dan in loondienst verricht, indien de werkzaamheden in slechts één lidstaat worden uitgeoefend;
▼M2
b) de wetgeving van de lidstaat van de woonplaats, indien de betrokkene al dan niet in loondienst werkzaamheden in twee of meer lidstaten verricht en een deel van zijn werkzaamheden in de lidstaat van woonplaats verricht of indien hij noch in loondienst noch anders dan in loondienst werkzaam is;
c) in alle andere gevallen, de wetgeving van de lidstaat waar het eerst om toepassing van de wetgeving is verzocht, indien de betrokkene in twee of meer lidstaten werkzaamheden verricht.
▼B
2. Indien tussen de organen of autoriteiten van twee of meer lidstaten een meningsverschil bestaat over de vaststelling van het orgaan dat de uitkeringen of verstrekkingen moet verlenen, ontvangt de betrokkene die aanspraak op prestaties zou kunnen maken indien dit geschil niet bestond, voorlopige prestaties als bepaald in de wetgeving die door het orgaan van de woonplaats wordt toegepast of, indien de betrokkene niet op het grondgebied van een van de betrokken lidstaten woont, prestaties op grond van de wetgeving die wordt toegepast door het orgaan waarbij de aanvraag het eerst is ingediend.
3. Worden de betrokken organen of autoriteiten het niet eens, dan kan door de bevoegde autoriteiten de zaak aan de Administratieve Commissie worden voorgelegd, zulks op zijn vroegst één maand na de datum waarop het meningsverschil als bedoeld in lid 1 en lid 2 is ontstaan. De Administratieve Commissie tracht binnen zes maanden na de datum waarop de zaak aan haar is voorgelegd, een voor beide zijden aanvaardbare oplossing te vinden.
4. Indien is komen vast te staan dat de toepasselijke wetgeving niet die van de lidstaat is waar voorlopige aansluiting heeft plaatsgevonden, of dat het orgaan dat voorlopige uitkeringen heeft verleend, niet het bevoegde orgaan was, wordt het als bevoegd aangemerkte orgaan geacht retroactief bevoegd te zijn geweest alsof er geen meningsverschil heeft bestaan uiterlijk vanaf de datum van voorlopige aansluiting of van de eerste voorlopige betaling van de uitkeringen.
5. Zo nodig wordt de financiële situatie van de betrokkene met betrekking tot de premies en uitkeringen die voorlopig worden betaald, door het als bevoegd aangemerkte orgaan en het orgaan dat voorlopig uitkeringen heeft verstrekt dan wel voorlopig premies heeft ontvangen, geregeld, waar zulks passend is, overeenkomstig titel IV, hoofdstuk III, van de toepassingsverordening.
Door een orgaan overeenkomstig lid 2 voorlopig gedane verstrekkingen worden vergoed door het overeenkomstig de bepalingen van titel IV van de toepassingsverordening bevoegde orgaan.
```

### regulation-987-2009-consolidated-2018-01-01 p-182e1c2f1a07efb083a884b0 (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 96
Intrekking
1. Verordening (EEG) nr. 574/72 wordt met ingang van 1 mei 2010 ingetrokken.
Verordening (EEG) nr. 574/72 blijft evenwel van kracht en behoudt haar rechtsgevolgen voor de toepassing van:
a) Verordening (EG) nr. 859/2003 van de Raad van 14 mei 2003 tot uitbreiding van de bepalingen van Verordening (EEG) nr. 1408/71 en Verordening (EEG) nr. 574/72 tot onderdanen van derde landen die enkel door hun nationaliteit nog niet onder deze bepalingen vallen ( 2 ), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
b) Verordening (EEG) nr. 1661/85 van de Raad van 13 juni 1985 tot vaststelling van de technische aanpassingen van de communautaire regelingen op het gebied van de sociale zekerheid van migrerende werknemers met betrekking tot Groenland ( 3 ), zulks zolang die verordening niet wordt ingetrokken of gewijzigd;
c) de Overeenkomst betreffende de Europese Economische Ruimte ( 4 ), de Overeenkomst tussen de Europese Gemeenschap en haar lidstaten, enerzijds, en de Zwitserse Bondsstaat, anderzijds, over het vrije verkeer van personen ( 5 ), alsmede andere overeenkomsten die een verwijzing bevatten naar Verordening (EEG) nr. 574/72, zulks zolang deze overeenkomsten niet worden gewijzigd als gevolg van deze verordening.
2. Verwijzingen naar Verordening (EEG) nr. 574/72 in Richtlijn 98/49/EG van de Raad van 29 juni 1998 betreffende de bescherming van de rechten op aanvullend pensioen van werknemers en zelfstandigen die zich binnen de Gemeenschap verplaatsen ( 6 ), en meer in het algemeen in alle andere handelingen van de Gemeenschap, moeten worden gelezen als verwijzingen naar de toepassingsverordening.
```

### regulation-987-2009-consolidated-2018-01-01 p-ee02e58278a42acc91998141 (cited by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
Artikel 97
Bekendmaking en inwerkingtreding
Deze verordening wordt bekendgemaakt in het Publicatieblad van de Europese Unie en treedt in werking op 1 mei 2010.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE 1
Van kracht gebleven toepassingsbepalingen van bilaterale overeenkomsten, en nieuwe bilaterale uitvoeringsovereenkomsten
(bedoeld in artikel 8, lid 1, en artikel 9, lid 2, van de toepassingsverordening)
BELGIË — DENEMARKEN
Briefwisseling van 8 mei 2006 en 21 juni 2006 betreffende de overeenkomst inzake de vergoeding van het werkelijke bedrag van de prestatie die is verleend aan de gezinsleden van een in België verzekerde persoon die al dan niet in loondienst werkzaam is, in het geval dat het gezinslid in Denemarken verblijft, en aan in België verzekerde, maar in Denemarken verblijvende gepensioneerden en/of hun gezinsleden
BELGIË — DUITSLAND
Akkoord van 29 januari 1969 betreffende de inning en terugvordering van socialezekerheidsbijdragen
▼M6 —————
▼B
BELGIË — SPANJE
Overeenkomst van 25 mei 1999 over de vergoeding van de uitgaven voor verstrekkingen die verleend zijn overeenkomstig de Verordeningen (EEG) nr. 1408/71 en (EEG) nr. 574/72
BELGIË — FRANKRIJK
a) Akkoord van 4 juli 1984 inzake de geneeskundige controles van in het ene land verblijvende en in het andere land tewerkgestelde grensarbeiders
b) Overeenkomst van 14 mei 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
c) Akkoord van 3 oktober 1977 ter uitvoering van artikel 92 van Verordening (EEG) nr. 1408/71 (inning van socialezekerheidspremies)
d) Overeenkomst van 29 juni 1979 betreffende de wederkerige verzaking aan de terugbetaling grond van artikel 70, lid 3, van Verordening (EEG) nr. 1408/71 (kosten van werkloosheidsuitkeringen)
```

### regulation-987-2009-consolidated-2018-01-01 p-5606086ae0ccc0940db497e3 (context by lk-c0e7023b-c66d-43d7-90de-1431aba539ee)

```text
e) Administratieve overeenkomst van 6 maart 1979 betreffende de toepassingsmodaliteiten van het Aanhangsel van 12 oktober 1978 bij de Overeenkomst tussen België en Frankrijk betreffende de maatschappelijke zekerheid in haar bepalingen van toepassing op de zelfstandigen
f) Briefwisseling van 21 november 1994 en van 8 februari 1995 betreffende de modaliteiten van de vereffening van wederzijdse vorderingen uit hoofde van de artikelen 93, 94, 95 en 96 van Verordening (EEG) nr. 574/72
BELGIË — ITALIË
a) Akkoord van 12 januari 1974 ter toepassing van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
b) Akkoord van 31 oktober 1979 ter toepassing van artikel 18, lid 9, van Verordening (EEG) nr. 574/72
c) Briefwisseling van 10 december 1991 en 10 februari 1992 betreffende de terugbetaling van wederzijdse schuldvorderingen op grond van artikel 93 van Verordening (EEG) nr. 574/72
d) Overeenkomst van 21 november 2003 betreffende de modaliteiten voor de vereffening van wederzijdse vorderingen uit hoofde van de artikelen 94 en 95 van Verordening (EEG) nr. 574/72 van de Raad
BELGIË — LUXEMBURG
a) Akkoord van 28 januari 1961 inzake de inning van socialezekerheidspremies
b) Overeenkomst van 16 april 1976 betreffende het afzien van vergoeding van de kosten van administratieve en medische controle, gesloten op grond van artikel 105, lid 2, van Verordening (EEG) nr. 574/72
BELGIË — NEDERLAND
▼M1 —————
▼B
b) Akkoord van 13 maart 2006 inzake de verzekering voor geneeskundige verzorging
c) Akkoord van 12 augustus 1982 inzake ziekengeld, moederschaps- en invaliditeitsverzekering
BELGIË — VERENIGD KONINKRIJK
a) Briefwisseling van 4 mei en 14 juni 1976 betreffende artikel 105, lid 2, van Verordening (EEG) nr. 574/72 (afzien van vergoeding voor de kosten van administratieve en medische controle)
b) Briefwisseling van 18 januari en 14 maart 1977 betreffende artikel 36, lid 3, van Verordening (EEG) nr. 1408/71 (regeling betreffende de vergoeding of het afzien van vergoeding van de uitgaven voor verstrekkingen verleend in toepassing van titel III, hoofdstuk I, van Verordening (EEG) nr. 1408/71), gewijzigd bij briefwisseling van 4 mei en 23 juli 1982 (regeling betreffende de vergoeding van kosten ingevolge artikel 22, lid 1, onder a), van Verordening (EEG) nr. 1408/71)
BULGARIJE — TSJECHIË
```

### subcontracting-act-2024-05-15 p-1ff764d49b8bd4664402c844 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 160. In afdeling 3, ingevoegd bij artikel 159, wordt een artikel 35/14 ingevoegd, luidende:
"Art. 35/14. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;
7° de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben.".
```

### subcontracting-act-2024-05-15 p-4ee3ee9cb436da1745fa55c1 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 161. In afdeling 3, ingevoegd bij artikel 159, wordt een artikel 35/15 ingevoegd, luidende:
"Art. 35/15. § 1. Er wordt door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg een databank loonschulden opgericht bij de Algemene Directie Toezicht op de sociale wetten.
§ 2. De databank loonschulden vermeldt:
- de identificatiegegevens van de ondernemingen die werkzaamheden in de verhuissector uitvoeren, en waarvoor één of meerdere recente inbreuken i.v.m. de niet-betaling van het verschuldigd loon tijdens een onderzoek, in hoofde van deze ondernemingen, vastgesteld werden door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten door middel van een in artikel 64 van het Sociaal Strafwetboek bedoeld proces-verbaal tot vaststelling van inbreuken, en
- in voorkomend geval, in geval van beroep tegen een rechterlijke beslissing waarbij de onderneming wordt veroordeeld of tegen een beslissing waarbij aan de onderneming een administratieve geldboete wordt opgelegd, naar aanleiding van het in het eerste streepje bedoelde proces-verbaal, het bestaan van een dergelijk beroep.
De in het eerste lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling.
De registratie van de in de eerste alinea bedoelde gegevens heeft enerzijds tot doel een correcte toepassing van de hoofdelijke aansprakelijkheid en van de in artikel 35/6/8 bedoelde inhoudingen op facturen mogelijk te maken, en anderzijds de in paragraaf 3 van dit artikel bedoelde raadpleging mogelijk te maken.
§ 3. De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren, of die als gevolg van de tussenkomst van een onderaannemer voor het uitvoeren van de bovenvermelde werkzaamheden en die niet hun rechtstreekse aannemer is, hoofdelijk aansprakelijk kunnen worden gesteld in de zin van het artikel 35/6/8. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de databank loonschulden, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van deze werkzaamheden of die als onrechtstreekse onderaannemer tussenkomt met het oog op het uitvoeren van dezelfde werkzaamheden, niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van het artikel 35/6/8.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze databank loonschulden.
Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze databank loonschulden is onderworpen aan de naleving van het beleid inzake het gebruik van de databank loonschulden.
Voor bewijsdoeleinden krijgt de onderneming die de databank loonschulden raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.
§ 4. De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels.
Onder voorbehoud van de door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten overeenkomstig paragraaf 7 uitgevoerde schrapping en voor de doeleinden bedoeld in paragraaf 3, worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard.
§ 5. De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten.
§ 6. De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als aannemer in de zin van deze wet, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd.
```

### subcontracting-act-2024-05-15 p-a98a1dacbdc691482eaab98d (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646)

```text
De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als rechtstreekse of onrechtstreekse onderaannemer, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze werkzaamheden, evenals, in voorkomend geval, van elke andere onderaannemer die eventueel vóór haar tussenkomt in de keten van onderaanneming om dezelfde werkzaamheden uit te voeren.
De identificatiegegevens van de contractanten die moeten vermeld worden in de lijst bedoeld in het eerste en tweede lid, zijn de volgende:
- als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;
- als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres.
De in het eerste en tweede lid bedoelde onderneming laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd.
§ 7. Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping, in de in dit artikel bedoelde databank loonschulden, van de identificatiegegevens die op deze onderneming betrekking hebben, onder de volgende hypotheses en volgens de volgende voorwaarden:
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk vóór de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon na de in het eerste streepje vermelde termijn of na de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd.
De Koning bepaalt de wijze waarop het in het eerste lid bedoelde verzoek wordt gedaan.
Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op sociale wetten over tot de verbetering in de in dit artikel bedoelde databank loonschulden van de identificatiegegevens die op deze onderneming betrekking hebben, volgens de voorwaarden en onder de modaliteiten bepaald door de Koning.
§ 8. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van het beheer van de databank loonschulden. Het beheer van de databank loonschulden omvat het verzamelen, registreren, verspreiden, corrigeren, archiveren en wissen van de gegevens.".
Afdeling 6. - Wijzigingen van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen
```

### subcontracting-act-2024-05-15 p-ab1e96fbc332781c662c3cca (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 178. In het voornoemde hoofdstuk 5/3, wordt een artikel 184/1/5 ingevoegd, luidende:
"Art. 184/1/5. De organisatie van de onderaanneming buiten het kader van overheidsopdrachten
§ 1. Met een sanctie van niveau 4 wordt bestraft, de onderaannemer, zijn aangestelde of zijn lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, het geheel van de uitvoering van de overeenkomst die hij gesloten heeft met zijn eigen medecontractant, in onderaanneming heeft gegeven aan een andere onderaannemer, of alleen de coördinatie van de uitvoering van deze overeenkomst heeft behouden.
§ 2. Met een sanctie van niveau 4 wordt bestraft de onderaannemer van het derde niveau, elke onderaannemer in de onderaannemingsketen na de onderaannemer van het derde niveau, hun aangestelde of hun lasthebber, die, in strijd met de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, in strijd met het verbod op onderaanneming op een bijkomend niveau, de werkzaamheden in de verhuissector, uitgevoerd in opdracht van de opdrachtgever, in onderaanneming hebben gegeven, buiten de door de Koning toegestane situaties.".
Afdeling 8. - Slotbepalingen
```

### subcontracting-act-2024-05-15 p-1915bca820ae2350d3c96c62 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 179. De artikelen 149 tot 174 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 juli 2025.
De artikelen 175 tot 177 van dit hoofdstuk treden in werking één maand na de bekendmaking in het Belgisch Staatsblad.
De afdelingen 2, 3 en 4, en artikel 178 van dit hoofdstuk treden in werking op een door de Koning bepaalde datum, die echter niet later mag zijn dan 1 januari 2025.
HOOFDSTUK 12. - Verhuisactiviteiten
Afdeling 1. - Aanwezigheidsregistratie voor verhuisactiviteiten
Onderafdeling 1. - Definities
```

### subcontracting-act-2024-05-15 p-9a25c46745d5a60d99ad4dde (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 180. Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1° "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 181 van dit hoofdstuk;
2° "verhuisactiviteiten": de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard en die onderworpen zijn aan een verklaring in toepassing van artikel 30quinquies, § 8, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
3° "arbeidsplaats": de plaats waar de verhuisactiviteiten aanvangen en de plaats waar de verhuisactiviteiten eindigen;
4° "registratiesysteem": elektronisch aanwezigheidsregistratiesysteem;
5° "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6° "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde verhuisactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe tewerkgestelden ter beschikking te stellen;
7° "opdrachtgever": eenieder die opdracht geeft om tegen een prijs verhuisactiviteiten uit te voeren of laten uit te voeren.".
Onderafdeling 2. - Toepassingsgebied
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6, lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### wage-protection-act-1965 p-d9e00b7aa8a31f8129089fe7 (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646, lk-8827a7f8-3633-4d43-bf57-c4f7810137f6; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/15. [1 § 1. Er wordt door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg een databank loonschulden opgericht bij de Algemene Directie Toezicht op de sociale wetten.
§ 2. De databank loonschulden vermeldt:
- de identificatiegegevens van de ondernemingen die werkzaamheden in de verhuissector uitvoeren, en waarvoor één of meerdere recente inbreuken i.v.m. de niet-betaling van het verschuldigd loon tijdens een onderzoek, in hoofde van deze ondernemingen, vastgesteld werden door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten door middel van een in artikel 64 van het Sociaal Strafwetboek bedoeld proces-verbaal tot vaststelling van inbreuken, en
- in voorkomend geval, in geval van beroep tegen een rechterlijke beslissing waarbij de onderneming wordt veroordeeld of tegen een beslissing waarbij aan de onderneming een administratieve geldboete wordt opgelegd, naar aanleiding van het in het eerste streepje bedoelde proces-verbaal, het bestaan van een dergelijk beroep.
De in het eerste lid bedoelde identificatiegegevens zijn de volgende:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn ondernemingsnummer;
- wanneer het gaat om een buitenlandse onderneming die niet is geregistreerd in de Kruispuntbank van ondernemingen, het identificatienummer van het land van oorsprong of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres.
De Koning bepaalt wat moet verstaan worden onder recente inbreuk in de zin van deze paragraaf zonder dat een dergelijke inbreuk evenwel betrekking kan hebben op feiten die voorafgaan aan de datum van inwerkingtreding van deze afdeling.
De registratie van de in de eerste alinea bedoelde gegevens heeft enerzijds tot doel een correcte toepassing van de hoofdelijke aansprakelijkheid en van de in artikel 35/6/8 bedoelde inhoudingen op facturen mogelijk te maken, en anderzijds de in paragraaf 3 van dit artikel bedoelde raadpleging mogelijk te maken.
§ 3. De databank loonschulden kan enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die door een aannemer werkzaamheden in de verhuissector doen uitvoeren of overwegen deze te doen uitvoeren, of die als gevolg van de tussenkomst van een onderaannemer voor het uitvoeren van de bovenvermelde werkzaamheden en die niet hun rechtstreekse aannemer is, hoofdelijk aansprakelijk kunnen worden gesteld in de zin van het artikel 35/6/8. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de databank loonschulden, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van deze werkzaamheden of die als onrechtstreekse onderaannemer tussenkomt met het oog op het uitvoeren van dezelfde werkzaamheden, niet voldoet aan de in België toepasselijke loonvoorwaarden, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van het artikel 35/6/8.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze databank loonschulden.
Elke onderneming die de databank loonschulden raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de databank loonschulden raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze databank loonschulden is onderworpen aan de naleving van het beleid inzake het gebruik van de databank loonschulden.
Voor bewijsdoeleinden krijgt de onderneming die de databank loonschulden raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de databank loonschulden en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kan de databank loonschulden niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden in de verhuissector uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.
§ 4. De in paragraaf 2 bedoelde identificatiegegevens worden in de databank loonschulden ingevoerd door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten volgens de door de Koning bepaalde nadere regels.
Onder voorbehoud van de door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten overeenkomstig paragraaf 7 uitgevoerde schrapping en voor de doeleinden bedoeld in paragraaf 3, worden de in dezelfde paragraaf 2 bedoelde identificatiegegevens gedurende een maximale periode van vijf jaar, te rekenen vanaf hun invoering, in de databank loonschulden bewaard.
§ 5. De onderneming waarvan de identificatiegegevens voorkomen in de in paragraaf 2 bedoelde databank loonschulden, wordt daarvan schriftelijk op de hoogte gebracht door de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten.
§ 6. De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als aannemer in de zin van deze wet, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever voor wie deze werkzaamheden worden uitgevoerd.
De onderneming waarvan de in paragraaf 2 bedoelde identificatiegegevens in de databank loonschulden werden ingevoerd en die, als rechtstreekse of onrechtstreekse onderaannemer, werkzaamheden in de verhuissector uitvoert, brengt haar werknemers op de hoogte van deze invoer en deelt hen onverwijld, schriftelijk of op elektronische wijze, een lijst mee met de identificatiegegevens van de opdrachtgever en de aannemer die betrokken zijn bij de uitvoering van deze we
[... 179 more characters]
```

### wage-protection-act-1965 p-fb9c11f47c62cace6f69b970 (cited by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646)

```text
De identificatiegegevens van de contractanten die moeten vermeld worden in de lijst bedoeld in het eerste en tweede lid, zijn de volgende:
- als genoemde contractanten rechtspersonen zijn, hun benaming en het adres van hun maatschappelijke zetel;
- als genoemde contractanten natuurlijke personen zijn, hun naam en voornaam en hun fysiek adres.
De in het eerste en tweede lid bedoelde onderneming laat haar werknemers een ontvangstbewijs ondertekenen waarin de mededeling van de in die leden bedoelde lijst wordt bevestigd.
§ 7. Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping, in de in dit artikel bedoelde databank loonschulden, van de identificatiegegevens die op deze onderneming betrekking hebben, onder de volgende hypotheses en volgens de volgende voorwaarden:
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon binnen een termijn van 10 dagen na de invoering van de identificatiegegevens in de databank loonschulden maar uiterlijk vóór de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd;
- voornoemde onderneming bezorgt aan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten het bewijs van betaling van het verschuldigd loon na de in het eerste streepje vermelde termijn of na de twintigste van de lopende maand. In dat geval gaan de sociaal inspecteurs van de Algemene Directie Toezicht op de sociale wetten over tot de schrapping van de identificatiegegevens in de databank loonschulden op de eerste dag van de tweede maand die volgt op die waarin voornoemd betalingsbewijs door de onderneming bezorgd werd.
De Koning bepaalt de wijze waarop het in het eerste lid bedoelde verzoek wordt gedaan.
Op verzoek van een in paragraaf 2 bedoelde onderneming gaan de sociaal inspecteurs van de Algemene Directie Toezicht op sociale wetten over tot de verbetering in de in dit artikel bedoelde databank loonschulden van de identificatiegegevens die op deze onderneming betrekking hebben, volgens de voorwaarden en onder de modaliteiten bepaald door de Koning.
§ 8. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking van het beheer van de databank loonschulden. Het beheer van de databank loonschulden omvat het verzamelen, registreren, verspreiden, corrigeren, archiveren en wissen van de gegevens.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 161, 036; Inwerkingtreding : 01-07-2025>
HOOFDSTUK VII. - Toezicht
```

### wage-protection-act-1965 p-f60d41fe83b190fc6ddd74eb (context by lk-43826326-b270-4e54-a22a-4af35ab12520, lk-668e97c0-3392-4ded-8b0e-18cb31295646)

```text
Art. 36. De werkgevers, met uitzondering van de door artikel 1, tweede lid, 2°, bedoelde personen, moeten zich schikken naar de bepalingen van de besluiten genomen ter uitvoering van (het koninklijk besluit nr 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten). <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
De Koning kan het geheel of een deel van de bepalingen van (het voormelde koninklijk besluit nr 5 van 23 oktober 1978) en van de uitvoeringsbesluiten ervan toepasselijk maken op de door artikel 1, tweede lid, 2°, bedoelde personen. <W 1998-02-13/32, art. 59, 009; Inwerkingtreding : 01-03-1998>
```

### subcontracting-act-2024-05-15 p-dc9193a8cf6c5a3f37123e4d (context by lk-668e97c0-3392-4ded-8b0e-18cb31295646)

```text
Art. 162. In hoofdstuk II van titel IV van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen wordt een afdeling 10 ingevoegd met als opschrift "Betaling van sommen en informatieverstrekking bedoeld in artikel 35/6/8 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers".
```

### subcontracting-act-2024-05-15 p-a45996409c242f3e3ff2b82b (context by lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 159. In hoofdstuk VI/1 van dezelfde wet wordt een afdeling 3 ingevoegd, luidende:
"Afdeling 3. Databank voor de controle op loonschulden.".
```

### wage-protection-act-1965 p-b529326b285dd021b230a4da (context by lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 35/13.[1 Kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in recht optreden ter verdediging van de rechten van de in België illegaal verblijvende onderdaan van een derde land die er tewerkgesteld is of was :
1° de representatieve werknemers- en werkgeversorganisaties, bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot de regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot de regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
4° het [2 interfederaal Centrum voor gelijke kansen en bestrijding van discriminatie en racisme]2 , alsook elke andere door de Koning bepaalde instelling van openbaar nut en vereniging bedoeld door of krachtens artikel 8, eerste lid, 4°, van de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen.
Het optreden van de organisaties, instellingen van openbaar nut en verenigingen laat het recht van de illegaal verblijvende onderdaan van een derde land, bedoeld in het eerste lid, onverkort om zelf op te treden, zich bij een vordering aan te sluiten of in het geding tussen te komen.
De organisaties, instellingen van openbaar nut en verenigingen, bedoeld in het eerste lid, mogen optreden zonder een vorm van machtiging van de illegaal verblijvende onderdaan van een derde land.]1
----------
(1)<Ingevoegd bij W 2013-02-11/13, art. 27, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2013-08-17/43, art. 10, 024; Inwerkingtreding : 15-03-2014>
```

### wage-protection-act-1965 p-712d507d44e2c32ea78a1e09 (cited by lk-8827a7f8-3633-4d43-bf57-c4f7810137f6)

```text
Art. 35/14. [1 Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° verschuldigd loon: het loon in de zin van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers dat aan de werknemer verschuldigd is, maar dat nog niet betaald werd, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft als gevolg van de verbreking van zijn arbeidsovereenkomst;
7° de databank loonschulden: de databank opgericht bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg om opdrachtgevers, aannemers en intermediaire aannemers in een keten van onderaanneming in staat te stellen om na te gaan of de aannemers en onderaannemers op wie ze een beroep doen voor de uitvoering van werkzaamheden in de verhuissector, hun verplichting naleven om aan hun werknemers tijdig het loon te betalen waarop deze recht hebben.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 160, 036; Inwerkingtreding : 01-07-2025>
```

### subcontracting-act-2024-05-15 p-451fd146a9729a9ca9b7dd23 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 150. In afdeling 1/2, ingevoegd bij art. 149, wordt een artikel 35/6/6 ingevoegd, luidende:
"Art. 35/6/6. § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.".
```

### subcontracting-act-2024-05-15 p-380a85876ce192ad42e6f666 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 151. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/7 ingevoegd, luidende:
"Art. 35/6/7. In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.".
```

### subcontracting-act-2024-05-15 p-54e582109b981e4c1ed91ad2 (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef; excerpt; retrieve the complete passage with source.passages)

```text
Art. 152. In afdeling 1/2, ingevoegd bij artikel 149, wordt een artikel 35/6/8 ingevoegd, luidende:
"Art. 35/6/8. § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terug
[... 2179 more characters]
```

### wage-protection-act-1965 p-941cdaff49f9648ee7c2d504 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 35/6/6. [1 § 1. Voor de toepassing van deze afdeling wordt verstaan onder:
1° werkzaamheden in de verhuissector: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard;
2° opdrachtgever: eenieder die aan een aannemer de opdracht geeft tot het uitvoeren of doen uitvoeren van werkzaamheden tegen betaling;
3° aannemer: eenieder die zich rechtstreeks t.o.v. een opdrachtgever verbindt om tegen betaling werkzaamheden uit te voeren of te doen uitvoeren ten behoeve van deze opdrachtgever;
4° intermediaire aannemer: elke onderaannemer ten opzichte van de onmiddellijk na hem volgende onderaannemer;
5° onderaannemer: eenieder die zich rechtstreeks, in welk stadium dan ook, ten opzichte van, naar gelang van het geval, de aannemer of de intermediaire aannemer verbindt om tegen betaling werkzaamheden die aan voornoemde aannemer of intermediaire aannemer toevertrouwd zijn, uit te voeren of te doen uitvoeren;
6° gemelde werkgever: de werkgever aannemer of de werkgever onderaannemer waarop de schriftelijke kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek betrekking heeft;
7° verschuldigd loon: het loon dat verschuldigd is aan de werknemer maar dat nog niet werd betaald, noch door zijn werkgever, noch door degene die gehouden is om het te betalen voor rekening van deze werkgever, met uitzondering van de vergoedingen waarop de werknemer recht heeft ingevolge de beëindiging van zijn arbeidsovereenkomst.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 150, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-c52db8eeea98f7f32638b2e6 (cited by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef, lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 35/6/7. [1 In afwijking van afdeling 1 wordt de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector uitsluitend geregeld door deze afdeling.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 151, 036; Inwerkingtreding : 01-07-2025>
```

### wage-protection-act-1965 p-a5fba820a0b29a2be5a4385d (context by lk-b0f85255-cef9-4ca8-a3d1-3c61e7faf5ef; excerpt; retrieve the complete passage with source.passages)

```text
Art. 35/6/8. [1 § 1. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of een onderaannemer waarvan de identificatiegegevens, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15 is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of een onderaannemer en dat overeenstemt met alle arbeidsprestaties die door deze werknemer ten behoeve van die hoofdelijk aansprakelijke persoon uitgevoerd werden sinds het begin van de voormelde werkzaamheden.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, vóór het begin van uitvoering van die werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever eveneens verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en dit ten belope van:
- 65 procent van het factuurbedrag als er ten aanzien van de onderaannemer geen verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, of
- 50 procent van het factuurbedrag als er ten aanzien van de onderaannemer wel een verplichting tot inhouding bestaat voor sociale schulden in de zin van artikel 30quinquies van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De opdrachtgever moet de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers bedoeld in artikel 27 van de wet van 26 juni 2002 betreffende de sluiting van de ondernemingen.
De Koning bepaalt de wijze waarop de in het derde lid bedoelde bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van dit verschuldigd loon overschrijden.
Het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers brengt de in het tweede lid bedoelde aannemer onverwijld op de hoogte van de uitbetaling van de bedragen aan de werknemer(s) van deze aannemer.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan de nadere regels vaststellen met betrekking tot deze doorstorting.
Als de opdrachtgever bedragen heeft doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, maar de aannemer geheel of gedeeltelijk het aan zijn werknemers verschuldigde loon heeft uitbetaald voordat het Fonds aan die werknemers de in het vorige lid bedoelde sommen heeft uitbetaald, betaalt het Fonds aan de opdrachtgever een bedrag terug ten belope van het door de aannemer aan zijn werknemers betaalde loonbedrag. De Koning kan nadere modaliteiten vaststellen met betrekking tot deze terugbetaling.
§ 2. De opdrachtgever die, voor werkzaamheden in de verhuissector, rechtstreeks of onrechtstreeks een beroep doet op een aannemer of onderaannemer waarvan de identificatiegegevens na het begin van de uitvoering door deze aannemer of onderaannemer van de voormelde werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is hoofdelijk aansprakelijk voor de betaling van het loon dat verschuldigd is aan de werknemer tewerkgesteld door deze aannemer of onderaannemer, en dat overeenstemt met de arbeidsprestaties die door deze werknemer ten behoeve van deze hoofdelijk aansprakelijke persoon uitgevoerd werden sinds de datum van kennisgeving bedoeld in artikel 49/4 van het Sociaal Strafwetboek.
In het geval bedoeld in het vorige lid waarbij de identificatiegegevens van de aannemer die rechtstreeks met de opdrachtgever een overeenkomst heeft gesloten, na het begin van uitvoering van de betrokken werkzaamheden zijn ingevoerd in de databank bedoeld in artikel 35/15, is de opdrachtgever verplicht om de bedragen in te houden van bestaande onbetaalde facturen en toekomstige van zijn rechtstreekse aannemer te ontvangen facturen, die betrekking hebben op de werken of diensten die werden uitgevoerd na het begin van uitvoering van die werkzaamheden en de ingehouden bedragen doorstorten aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, zoals voorzien in § 1.
In geval de opdrachtgever bedragen doorstort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, betaalt dit Fonds aan de betrokken werknemers de sommen uit die hun verschuldigd zijn. De Koning kan nadere regels vaststellen met betrekking tot deze doorstorting.
De Koning bepaalt de wijze waarop de overeenkomstig het tweede lid ingehouden bedragen worden doorgestort aan het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers.
De Koning bepaalt binnen welke termijn de overeenkomstig het tweede lid ingehouden bedragen worden aangerekend op het aan de betrokken werknemers verschuldigd loonbedrag, alsook de termijn en de nadere regels van terugbetaling van het eventuele saldo aan de opdrachtgever in de mate dat de stortingen het bedrag van 
[... 2394 more characters]
```

### subcontracting-act-2024-05-15 p-c5ea62a9a9e6f17dd3935988 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 149. In hoofdstuk VI/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt tussen afdeling 1/1 en afdeling 2 een afdeling 1/2 ingevoegd, luidende: "Afdeling 1/2. Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector.".
```

### wage-protection-act-1965 p-86e701ad5c57d198f3e831a4 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 35/6/5. [1 De volgende organisaties kunnen in de rechtsgeschillen waartoe de toepassing van deze afdeling aanleiding kan geven, in rechte optreden ter verdediging van de rechten van de werknemers, met toestemming van deze laatsten :
1° de representatieve werknemers- en werkgeversorganisaties, bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
2° de representatieve vakorganisaties bedoeld in de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° de representatieve vakorganisaties in het aangewezen orgaan van vakbondsoverleg voor de administraties, diensten of instellingen waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel niet van toepassing is;
Het optreden van deze organisaties doet geen afbreuk aan het recht van de werknemers om zelf op te treden, zich bij de vordering aan te sluiten of in het geding tussen te komen.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 17, 027; Inwerkingtreding : 30-12-2016>
Afdeling 1/2. [1 - Bijzondere regeling die uitsluitend betrekking heeft op de hoofdelijke aansprakelijkheid in geval van werkzaamheden in de verhuissector]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 149, 036; Inwerkingtreding : 01-07-2025>
```

### social-penal-code-2010 p-a0fd7920450c2c9776a6e431 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 49/4. [1 De schriftelijke kennisgeving van de invoering van de identificatiegegevens van een onderneming in
de databank bedoeld in artikel 35/15 van de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers
De sociaal inspecteurs brengen de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van de wet van
12 april 1965 betreffende de bescherming van het loon der werknemers schriftelijk ervan op de hoogte dat,
naargelang van het geval, de identificatiegegevens van hun aannemer of van de onderaannemer die na hem
volgt, ingevoerd werden in de databank bedoeld in artikel 35/15 van de wet van 12 april 1965 betreffende de
bescherming van het loon der werknemers.
Deze kennisgeving vermeldt:
1° de identificatiegegevens van de aannemer werkgever of van de onderaannemer werkgever, zoals
vastgesteld in artikel 35/15 van de wet van 12 april 1965 betreffende de bescherming van het loon der
werknemers;
2° de datum waarop voormelde identificatiegegevens ingevoerd werden in de databank bedoeld in het artikel
35/15 van de voormelde wet van 12 april 1965;
3° de identiteit en het adres van de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van de
voormelde wet van 12 april 1965, die de ontvangers zijn van deze kennisgeving;
4° de plaats(en) waar, naar gelang van het geval, de werkzaamheden in de verhuissector in de zin van artikel
35/6/6, § 1, 1°, van de wet van 12 april 1965, uitgevoerd worden door de werknemers van, naar gelang van het
geval, de aannemer werkgever of de onderaannemer werkgever ten behoeve van de hoofdelijk aansprakelijke
personen bedoeld in artikel 35/6/8 van dezelfde wet van 12 april 1965.
```

### social-penal-code-2010 p-cc2aaaa9cb0b0ab4a6440998 (cited by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Een afschrift van de in het tweede lid bedoelde kennisgeving wordt overgemaakt aan de aannemer of de
onderaannemer waarop deze kennisgeving betrekking heeft.
De Koning kan aan de in het tweede lid opgenomen lijst andere vermeldingen toevoegen.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de
verwerking van de gegevens bedoeld in paragraaf 2 en de gegevens die krachtens paragraaf 4 worden
toegevoegd.
De in het tweede lid bedoelde gegevens en deze toegevoegd krachtens het vierde lid worden door de Federale
Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg bewaard zolang de identificatiegegevens van de
werkgever aannemer of de werkgever onderaannemer, bedoeld in artikel 35/15 van de wet van 12 april 1965
betreffende de bescherming van het loon der werknemers, in de databank bedoeld in datzelfde artikel 35/15 zijn
opgenomen, zonder dat deze bewaring evenwel langer kan duren dan vijf jaar te rekenen vanaf de verzending
van de kennisgeving aan de hoofdelijk aansprakelijke personen bedoeld in artikel 35/6/8 van dezelfde wet van 12
april 1965.]1
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 166, 068; Inwerkingtreding : 01-07-2025>
Afdeling 4. - Hoedanigheid van officier van gerechtelijke politie
```

### social-penal-code-2010 p-bb0677ef650701806fbc4fc4 (context by lk-b72da3c7-1787-403e-8da5-2afb7f553793)

```text
Art. 50. Aanwijzing
De door de Koning aangewezen sociaal inspecteurs worden bekleed met de hoedanigheid van officier van
gerechtelijke politie, hulpofficier van de procureur des Konings en van de arbeidsauditeur.
De Koning bepaalt de voorwaarden betreffende de ervaring en de opleiding van deze sociaal inspecteurs.
```

