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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532

- inputSha256: `0af21deb640cab77ee1c094fd1928daf4580e76684bd50d9652707adf9010721`
- dependencyDigests: `{}`
- passages: late-payment-act-2002/p-459f016c239e29f1ee5d590b (context), late-payment-act-2002/p-3a0ba7790339a75b17d2c9fd (cited), late-payment-act-2002/p-175a7fcdf75b80abb337fa7e (cited), late-payment-act-2002/p-53ed2f28727a4e02fc03e096 (context), late-payment-act-2002/p-148f58227d739272327ee82c (cited), late-payment-act-2002/p-a3d6c5b09a9a1194818be622 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532","kind":"deadline","title":"Late Payment Act 2002, art. 4 § 2 and art. 3: where a public authority is the debtor, payment without an agreed date is due within 30 calendar days of receipt of the invoice; a longer term up to 60 calendar days only when objectively justified, and the public procurement rules on verification and payment take precedence","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"dient elke betaling tot vergoeding van een handelstransactie tussen ondernemingen en overheidsinstanties, waarbij de schuldenaar een overheidsinstantie is, te gebeuren binnen een termijn van dertig kalenderdagen te rekenen vanaf de dag volgend op die :"},{"id":"e2","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"In afwijking van het eerste lid kunnen partijen een langere betalingstermijn overeenkomen, voor zover dit objectief wordt gerechtvaardigd door de bijzondere aard of door bepaalde elementen van de overeenkomst; deze tussen partijen overeengekomen betalingstermijn mag niet meer dan zestig kalenderdagen bedragen."},{"id":"e3","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"bedraagt de betalingstermijn 60 kalenderdagen voor gezondheidsorganisaties die erkend worden door de in de artikelen 128, 130, 135 en 138 van de Grondwet bedoelde overheden."},{"id":"e4","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"maakt de termijn voor deze verificatie integraal deel uit van de betalingstermijn bedoeld in het eerste of tweede lid."},{"id":"e5","sourceId":"late-payment-act-2002","passageId":"p-148f58227d739272327ee82c","quote":"onder voorbehoud van de regelgeving inzake overheidsopdrachten en concessies op het vlak van de verificatie- en betalingsregels zoals vervat in de algemene uitvoeringsregels"},{"id":"e6","sourceId":"late-payment-act-2002","passageId":"p-148f58227d739272327ee82c","quote":"(3)<W 2016-06-17/19, art. 173, 006; Inwerkingtreding : 30-06-2017>"},{"id":"e7","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"van de ontvangst door de schuldenaar van de factuur of een gelijkwaardig verzoek tot betaling, of"},{"id":"e8","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"van de ontvangst van de goederen of diensten, indien de datum van ontvangst van de factuur of het gelijkwaardig verzoek tot betaling niet vaststaat of indien de schuldenaar de factuur of het gelijkwaardig verzoek tot betaling eerder ontvangt dan"},{"id":"e9","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"In geen geval mag de ontvangstdatum van de factuur bij contractuele overeenkomst tussen schuldenaar en schuldeiser worden vastgelegd."},{"id":"e10","sourceId":"late-payment-act-2002","passageId":"p-175a7fcdf75b80abb337fa7e","quote":"(3)<W 2021-08-14/12, art. 2, 010; Inwerkingtreding : 01-02-2022>"}],"actor":{"text":"Public authorities that are debtors in commercial transactions with undertakings.","evidenceIds":["e1"]},"action":{"text":"Pay within 30 calendar days from the day after receipt of the invoice (or of the goods or services where the invoice receipt date is uncertain or earlier), unless another date or term is validly agreed.","evidenceIds":["e1","e7","e8"]},"conditions":[{"text":"A longer term may be agreed only where objectively justified by the particular nature or features of the contract, and never above 60 calendar days.","evidenceIds":["e2"]},{"text":"A verification or acceptance procedure is part of the payment term.","evidenceIds":["e4"]},{"text":"The invoice receipt date may never be fixed by contract between debtor and creditor.","evidenceIds":["e9"]}],"exceptions":[{"text":"Health organisations recognised by the federated authorities have a fixed 60-day term.","evidenceIds":["e3"]},{"text":"The Act applies to these transactions subject to the public procurement and concessions rules on verification and payment in the general implementing rules (reservation added with effect from 30 June 2017).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-fe31747271d1c4bf5e489803b38244fc.","Source: Act of 2 August 2002 on combating late payment in commercial transactions (late-payment-act-2002), Justel consolidated Dutch text with updates to 1 June 2022. The passages have no version ID; amendments after that date and force on 8 December 2026 were not verified against the Belgian Official Gazette.","The extracted text replaces the degree sign and some accented letters with a replacement character; quotes are cut to avoid them.","The general implementing rules for public works (royal decree of 14 January 2013, art. 95: 30-day payment term from 1 January 2025) are recorded in REG-019a5498 and were not re-read here; how their verification period combines with this Act's term was not established.","For Flie: a due date for a public client should come from the contract and the public procurement rules the company enters, not from this Act alone.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-01","evidenceIds":["e10"],"note":"Latest start among the quoted parts of the Act of 2 August 2002 on late payment in commercial transactions: the paragraph on the verification procedure stands in its wording from 1 February 2022 (Act of 14 August 2021, art. 2). The transitional rule of the 2021 Act for existing contracts is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-62b4f653-8713-48a5-b5ff-103346576427

- inputSha256: `c0e33d57512603a6e0454fffbf015ddd09b5a2412803f3246b6d8779aae3ba46`
- dependencyDigests: `{}`
- passages: late-payment-act-2002/p-5a4dea06820a583a0eb35e10 (context), late-payment-act-2002/p-53ed2f28727a4e02fc03e096 (cited), late-payment-act-2002/p-148f58227d739272327ee82c (cited), late-payment-act-2002/p-459f016c239e29f1ee5d590b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62b4f653-8713-48a5-b5ff-103346576427","kind":"definition","title":"Late Payment Act 2002, art. 2: a commercial transaction includes the design and execution of public works and building and civil engineering works between undertakings or with public authorities; the amount due includes VAT and other charges stated on the invoice; the reference rate is the ECB main refinancing rate on 1 January or 1 July","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"\" handelstransactie \" : een transactie tussen ondernemingen of tussen ondernemingen en overheidsinstanties die leidt tot het leveren van goederen, het verrichten van diensten of het ontwerp en de uitvoering van openbare werken en bouw- en civieltechnische werken tegen vergoeding;"},{"id":"e2","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"\" onderneming \" : elke organisatie [1 , met uitsluiting van overheidsinstanties,]1 die handelt in het kader van haar zelfstandige economische of beroepsmatige activiteit, ook wanneer deze door slechts"},{"id":"e3","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"\" overheidsinstantie \" : elke aanbestedende dienst, zoals omschreven in artikel 2, lid 1, onder a), van Richtlijn 2004/17/EG en in artikel 1, lid 9, van Richtlijn 2004/18/EG, ongeacht het voorwerp of de waarde van de opdracht;"},{"id":"e4","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"\" referentie-interestvoet \" : de interestvoet die door de Europese Centrale Bank wordt toegepast voor haar meest recente basisherfinancieringstransactie en die, ingeval de betrokken transactie wordt uitgevoerd door middel van een vaste-rentetender, voor de eerste helft van het desbetreffende jaar de interestvoet is die op 1 januari van dat jaar geldt en die voor de tweede helft van het desbetreffende jaar de interestvoet is die op 1 juli van dat jaar geldt."},{"id":"e5","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"\" verschuldigd bedrag \" : de hoofdsom die binnen de contractuele of wettelijke betalingstermijn had moeten voldaan, inclusief toepasselijke belastingen, rechten, heffingen of kosten als vermeld in de factuur of in een gelijkwaardig verzoek tot betaling;"},{"id":"e6","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"een onderneming die op het ogenblik van het sluiten van een handelstransactie valt binnen de criteria vastgesteld in artikel 1:24,"},{"id":"e7","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"(1)<W 2013-11-22/12, art. 3, 004; Inwerkingtreding : 16-03-2013>"},{"id":"e8","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"(2)<W 2019-05-28/16, art. 2, 009; Inwerkingtreding : 29-04-2020>"},{"id":"e9","sourceId":"late-payment-act-2002","passageId":"p-148f58227d739272327ee82c","quote":"Deze wet is van toepassing op alle betalingen tot vergoeding van handelstransacties."},{"id":"e10","sourceId":"late-payment-act-2002","passageId":"p-53ed2f28727a4e02fc03e096","quote":"Ingeval de betrokken transactie wordt uitgevoerd door middel van een variabele-rentetender is de referentie-interestvoet de uit deze tender voortvloeiende marginale interestvoet"}],"actor":{"text":"The Late Payment Act 2002 (definitions for its application).","evidenceIds":["e9"]},"action":{"text":"Defines commercial transaction, undertaking, public authority, reference interest rate, amount due and SME; the Act applies to all payments remunerating commercial transactions.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Commercial transaction: between undertakings or between undertakings and public authorities, leading to delivery of goods, services or the design and execution of public works and building and civil engineering works for remuneration.","evidenceIds":["e1"]},{"text":"Undertaking: any organisation other than a public authority acting in its independent economic or professional activity, even if carried on by one person.","evidenceIds":["e2"]},{"text":"Public authority: any contracting authority as defined in Directive 2004/17/EC art. 2(1)(a) and Directive 2004/18/EC art. 1(9), whatever the subject or value of the contract.","evidenceIds":["e3"]},{"text":"Amount due: the principal sum that should have been paid within the contractual or statutory payment period, including applicable taxes, duties, levies or charges stated in the invoice or equivalent request for payment.","evidenceIds":["e5"]},{"text":"SME (kmo): an undertaking that meets the criteria of art. 1:24 of the Code of companies and associations when the commercial transaction is concluded.","evidenceIds":["e6"]}],"timing":[{"text":"Justel marker (1) (Act of 22 November 2013, effect 16 March 2013) covers points 1, 3 and 6, the first sentence of point 4 and the words excluding public authorities in point 2; point 5 and the rest of points 2 and 4 carry no marker. Point 7 carries marker (2) (Act of 28 May 2019, effect 29 April 2020).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Reference interest rate: the ECB rate for its most recent main refinancing operation; with fixed-rate tenders, the rate in force on 1 January for the first half-year and on 1 July for the second; with variable-rate tenders, the marginal rate resulting from the tender.","evidenceIds":["e4","e10"]}],"limitations":["Research package rq-fe31747271d1c4bf5e489803b38244fc.","Source: Act of 2 August 2002 on combating late payment in commercial transactions (late-payment-act-2002), Justel consolidated Dutch text with updates to 1 June 2022. The passages have no version ID; amendments after that date and force on 8 December 2026 were not verified against the Belgian Official Gazette.","The extracted text replaces the degree sign and some accented letters with a replacement character; quotes are cut to avoid them.","The interest rate of art. 5 is already covered by lk-b6a857d7-f312-4731-8db5-c5283006f198 (via Code of Economic Law art. XIX.4); this proposition does not repeat it.","Payments by consumers are not commercial transactions under this definition; consumer debts fall under book XIX of the Code of Economic Law (see lk-b6a857d7).","For Flie: construction works for business and public clients fall within the definition, so overdue-payment follow-up for those clients can use this Act's terms; whether a client is an undertaking, a public authority or a consumer is for the company to record.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-04-29","evidenceIds":["e8"],"note":"The quoted wording of the Act of 2 August 2002 on late payment in commercial transactions is in force from 29 April 2020 (Act of 28 May 2019, art. 2). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ebff15a-9e97-40cf-922b-cd295e29cf96

- inputSha256: `68bfa66361aa64f638296ef62ba6a8adb06715809a514862009ff71ddda1a1e1`
- dependencyDigests: `{}`
- passages: late-payment-act-2002/p-a3d6c5b09a9a1194818be622 (context), late-payment-act-2002/p-9e11a9af1062a0b84ab1bab6 (cited), late-payment-act-2002/p-3fdf329e8d0269e8a3b7b0b2 (cited), late-payment-act-2002/p-1912915b20b445aedaa71c88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ebff15a-9e97-40cf-922b-cd295e29cf96","kind":"financial","title":"Late Payment Act 2002, arts. 6-7: where late-payment interest is due, a flat EUR 40 compensation for recovery costs is added by operation of law, plus reasonable compensation for higher recovery costs; clauses excluding interest are grossly unfair and clauses excluding recovery costs are presumed so","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"late-payment-act-2002","passageId":"p-9e11a9af1062a0b84ab1bab6","quote":"Als er verwijlintrest overeenkomstig de bepalingen van deze wet verschuldigd is, wordt het openstaande bedrag van rechtswege en zonder ingebrekestelling verhoogd met een forfaitaire vergoeding van 40 euro voor de invorderingskosten van de schuldeiser."},{"id":"e2","sourceId":"late-payment-act-2002","passageId":"p-9e11a9af1062a0b84ab1bab6","quote":"Bovenop dit forfaitaire bedrag heeft de schuldeiser recht op een redelijke schadeloosstelling voor alle andere invorderingskosten welke dat vaste bedrag te boven gaan en die ontstaan zijn door de laattijdige betaling, hierin begrepen de rechtsplegingvergoeding overeenkomstig de bepalingen van het Gerechtelijk Wetboek."},{"id":"e3","sourceId":"late-payment-act-2002","passageId":"p-9e11a9af1062a0b84ab1bab6","quote":"(2)<W 2021-08-14/12, art. 4, 010; Inwerkingtreding : 01-02-2022>"},{"id":"e4","sourceId":"late-payment-act-2002","passageId":"p-3fdf329e8d0269e8a3b7b0b2","quote":"Contractuele bedingen die afwijken van de bepalingen van dit hoofdstuk worden door de rechter, op verzoek van de schuldeiser, herzien indien zij, alle omstandigheden in aanmerking genomen, met inbegrip van de goede handelspraktijken en de aard van het produkt of de dienst, een kennelijke onbillijkheid jegens de schuldeiser behelzen"},{"id":"e5","sourceId":"late-payment-act-2002","passageId":"p-3fdf329e8d0269e8a3b7b0b2","quote":"Voor de toepassing van het eerste lid worden contractuele bedingen of praktijken die de betaling van interest voor betalingsachterstand uitsluiten, als kennelijk onbillijk beschouwd."},{"id":"e6","sourceId":"late-payment-act-2002","passageId":"p-3fdf329e8d0269e8a3b7b0b2","quote":"Voor de toepassing van het eerste lid worden contractuele bedingen of praktijken die een vergoeding van invorderingskosten als bedoeld in artikel 6 uitsluiten, vermoed kennelijk onbillijk te zijn."},{"id":"e7","sourceId":"late-payment-act-2002","passageId":"p-3fdf329e8d0269e8a3b7b0b2","quote":"Ieder beding dat strijdig is met de bepalingen van dit artikel wordt voor niet-geschreven gehouden."}],"actor":{"text":"Creditor undertaking whose commercial-transaction invoice is paid late and debtor owing late-payment interest under the Act.","evidenceIds":["e1"]},"action":{"text":"The outstanding amount is increased by operation of law and without formal notice by a flat EUR 40 for recovery costs; the creditor may claim reasonable compensation for further recovery costs caused by the late payment, including the procedural indemnity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only where late-payment interest is due under the Act.","evidenceIds":["e1"]}],"exceptions":[{"text":"At the creditor's request the court revises contract clauses that deviate from the chapter and are grossly unfair to the creditor; clauses excluding late-payment interest are deemed grossly unfair, clauses excluding recovery-cost compensation are presumed so, and contrary clauses are deemed unwritten.","evidenceIds":["e4","e5","e6","e7"]}],"quantities":[{"text":"EUR 40 flat; the first paragraph of art. 6 carries Justel marker (2) (Act of 14 August 2021, effect 1 February 2022).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-fe31747271d1c4bf5e489803b38244fc (context: arts. 6-7 are outside the package's passages and were read as surrounding provisions).","Source: Act of 2 August 2002 on combating late payment in commercial transactions (late-payment-act-2002), Justel consolidated Dutch text with updates to 1 June 2022. The passages have no version ID; amendments after that date and force on 8 December 2026 were not verified against the Belgian Official Gazette.","Whether the EUR 40 is due per invoice or per late payment is not stated beyond 'het openstaande bedrag'; not resolved here.","For Flie: a payment follow-up screen may show the EUR 40 and the statutory interest as sourced information for business clients; it must not add them to an invoice automatically.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-01","evidenceIds":["e3"],"note":"The quoted wording of the Act of 2 August 2002 on late payment in commercial transactions is in force from 1 February 2022 (Act of 14 August 2021, art. 4). The transitional rule of the 2021 Act for existing contracts is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d

- inputSha256: `5d5c3aeed6235c30af3be7153248b3dae1918e21caa2a228257adfe419aa2a93`
- dependencyDigests: `{}`
- passages: late-payment-act-2002/p-1e185db49cfcffcaf6568d65 (context), late-payment-act-2002/p-31e3ee6f6a317c92cd0b10cc (cited), late-payment-act-2002/p-4945a2ac136cef35fe4c677a (context), late-payment-act-2002/p-c86cfbf4b07d9e5a9e5b2f37 (context), late-payment-act-2002/p-152eba181643fa85e718e2d7 (cited), late-payment-act-2002/p-c9ce8aaea1e3e9644c701edd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d","kind":"deadline","title":"Late Payment Act 2002, art. 14: the Act applies to payments under contracts concluded, renewed or extended from 16 March 2013, and in any case to payments under contracts still running two years after 16 March 2013 (dates inserted by the Act of 22 November 2013)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"late-payment-act-2002","passageId":"p-31e3ee6f6a317c92cd0b10cc","quote":"Deze wet is van toepassing op betalingen in uitvoering van overeenkomsten gesloten, vernieuwd of verlengd [1 vanaf 16 maart 2013]1."},{"id":"e2","sourceId":"late-payment-act-2002","passageId":"p-31e3ee6f6a317c92cd0b10cc","quote":"Ze is in elk geval van toepassing op betalingen in uitvoering van lopende overeenkomsten twee jaar [1 te rekenen vanaf 16 maart 2013]1."},{"id":"e3","sourceId":"late-payment-act-2002","passageId":"p-152eba181643fa85e718e2d7","quote":"2 AUGUSTUS 2002. - Wet betreffende de bestrijding van de betalingsachterstand bij handelstransacties."},{"id":"e4","sourceId":"late-payment-act-2002","passageId":"p-152eba181643fa85e718e2d7","quote":"tekstbijwerking tot 01-06-2022"},{"id":"e5","sourceId":"late-payment-act-2002","passageId":"p-152eba181643fa85e718e2d7","quote":"Publicatie: 7 augustus 2002"},{"id":"e6","sourceId":"late-payment-act-2002","passageId":"p-31e3ee6f6a317c92cd0b10cc","quote":"(1)<W 2013-11-22/12, art. 12, 004; Inwerkingtreding : 16-03-2013>"}],"actor":{"text":"Payments under commercial contracts (scope in time of the Act).","evidenceIds":["e1"]},"action":{"text":"The Act applies to payments under contracts concluded, renewed or extended from 16 March 2013, and to payments under ongoing contracts from two years after 16 March 2013.","evidenceIds":["e1","e2"]},"timing":[{"text":"The Act was published on 7 August 2002; the archived Justel consolidation is updated to 1 June 2022.","evidenceIds":["e3","e4","e5"]},{"text":"The two dates carry Justel marker (1): Act of 22 November 2013, effect 16 March 2013.","evidenceIds":["e6"]}],"limitations":["Research package rq-fe31747271d1c4bf5e489803b38244fc.","Source: Act of 2 August 2002 on combating late payment in commercial transactions (late-payment-act-2002), Justel consolidated Dutch text with updates to 1 June 2022. The passages have no version ID; amendments after that date and force on 8 December 2026 were not verified against the Belgian Official Gazette.","Art. 14 says \"this Act\" without distinguishing versions. That the dates mean the Act as amended in 2013, with the earlier version left to older contracts, is an inference; the transitional provisions of the Act of 22 November 2013 were not read.","Art. 14 does not say how the later 2021 amendments (EUR 40 flat fee wording, 60-day cap) apply to contracts concluded before 1 February 2022; the transitional provision of the Act of 14 August 2021 was not archived or read.","Inference: for contracts made today the Act applies in full; the 2013 dates matter only for very old framework contracts.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-03-16","evidenceIds":["e6"],"note":"The quoted wording of the Act of 2 August 2002 on late payment in commercial transactions has effect from 16 March 2013 (Act of 22 November 2013, art. 12). The amending Act was published only on 10 December 2013 but has effect from that earlier date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d204e068-3004-4c49-8c0a-f7f94bdce068

- inputSha256: `b283befe1917696c8c6ec9a1579ab2624cfb9667d31204860f7c37ecd1211f65`
- dependencyDigests: `{}`
- passages: late-payment-act-2002/p-459f016c239e29f1ee5d590b (context), late-payment-act-2002/p-3a0ba7790339a75b17d2c9fd (cited), late-payment-act-2002/p-175a7fcdf75b80abb337fa7e (cited), late-payment-act-2002/p-a3d6c5b09a9a1194818be622 (context), late-payment-act-2002/p-9e11a9af1062a0b84ab1bab6 (context), late-payment-act-2002/p-3fdf329e8d0269e8a3b7b0b2 (cited), late-payment-act-2002/p-1912915b20b445aedaa71c88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d204e068-3004-4c49-8c0a-f7f94bdce068","kind":"deadline","title":"Late Payment Act 2002, art. 4 § 1 and § 3: between undertakings, without an agreed date payment is due within 30 calendar days after receipt of the invoice (or of the goods or services if receipt of the invoice is uncertain or earlier); an agreed term may not exceed 60 calendar days, acceptance or verification time counts within the term, and the invoice receipt date may not be fixed by contract","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"Indien er in de overeenkomst geen datum of termijn voor betaling is vastgesteld, dient elke betaling tot vergoeding van een handelstransactie tussen ondernemingen te gebeuren binnen een termijn van dertig kalenderdagen te rekenen vanaf de dag volgend op die :"},{"id":"e2","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"van de ontvangst door de schuldenaar van de factuur of een gelijkwaardig verzoek tot betaling, of"},{"id":"e3","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"van de ontvangst van de goederen of diensten, indien de datum van ontvangst van de factuur of het gelijkwaardig verzoek tot betaling niet vaststaat of indien de schuldenaar de factuur of het gelijkwaardig verzoek tot betaling eerder ontvangt dan [3 de goederen of diensten.]3"},{"id":"e4","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"Onverminderd artikel 7, kunnen partijen een betalingstermijn overeenkomen die niet meer dan zestig kalenderdagen mag bedragen. Een beding in een overeenkomst dat voorziet in een langere betalingstermijn wordt voor niet geschreven gehouden."},{"id":"e5","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"voor bepaalde sectoren een langere betalingstermijn dan zestig kalenderdagen toestaan."},{"id":"e6","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"Indien de wet of de overeenkomst voorziet in een procedure voor aanvaarding of controle ter verificatie van de conformiteit van de goederen of diensten met de overeenkomst, maakt de termijn voor deze verificatie integraal deel uit van de betalingstermijn bedoeld in het eerste, tweede of derde lid."},{"id":"e7","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"In geen geval mag de ontvangstdatum van de factuur bij contractuele overeenkomst tussen schuldenaar en schuldeiser worden vastgelegd. Uiterlijk op het moment van ontvangst van de goederen of prestatie van de diensten voorziet de schuldenaar de schuldeiser van alle informatie die nodig is om de factuur te kunnen uitreiken.]3"},{"id":"e8","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"kunnen partijen betalingsregelingen met betaling in termijnen overeenkomen. In dergelijke gevallen worden, indien een van de afbetalingstermijnen niet op de afgesproken datum worden voldaan, de interest en de vergoeding uitsluitend berekend over de achterstallige bedragen."},{"id":"e9","sourceId":"late-payment-act-2002","passageId":"p-3a0ba7790339a75b17d2c9fd","quote":"(1)<W 2013-11-22/12, art. 6, 004; Inwerkingtreding : 16-03-2013>"},{"id":"e10","sourceId":"late-payment-act-2002","passageId":"p-175a7fcdf75b80abb337fa7e","quote":"(3)<W 2021-08-14/12, art. 2, 010; Inwerkingtreding : 01-02-2022>"},{"id":"e11","sourceId":"late-payment-act-2002","passageId":"p-3fdf329e8d0269e8a3b7b0b2","quote":"Contractuele bedingen die afwijken van de bepalingen van dit hoofdstuk worden door de rechter, op verzoek van de schuldeiser, herzien indien zij, alle omstandigheden in aanmerking genomen, met inbegrip van de goede handelspraktijken en de aard van het produkt of de dienst, een kennelijke onbillijkheid jegens de schuldeiser behelzen"}],"actor":{"text":"Undertakings paying for a commercial transaction between undertakings (debtor), and the creditor undertaking.","evidenceIds":["e1"]},"action":{"text":"Pay within 30 calendar days from the day after receipt of the invoice or equivalent request for payment, unless the contract sets a date or term.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The term runs from receipt of the goods or services instead if the invoice receipt date is not certain or the invoice arrived before the goods or services.","evidenceIds":["e3"]},{"text":"An acceptance or verification procedure provided by law or contract is part of the payment term.","evidenceIds":["e6"]},{"text":"The invoice receipt date may never be fixed by contract; the debtor gives the creditor all information needed to issue the invoice at the latest on receipt of the goods or performance of the services.","evidenceIds":["e7"]},{"text":"Instalment arrangements may be agreed; if an instalment is late, interest and compensation are calculated only on the overdue amounts.","evidenceIds":["e8"]},{"text":"An agreed term of up to 60 calendar days applies without prejudice to art. 7: at the creditor's request, the court revises contractual clauses that depart from the chapter where, all circumstances considered, they are grossly unfair to the creditor.","evidenceIds":["e4","e11"]}],"exceptions":[{"text":"Without prejudice to art. 7, the King may, after advice of the High Council for the Self-employed and SMEs, allow terms longer than 60 calendar days for certain sectors.","evidenceIds":["e5"]}],"timing":[{"text":"Art. 4 was replaced with effect from 16 March 2013; the 60-day cap, the sector exception, the verification and invoice-information paragraphs were inserted by the Act of 14 August 2021, in force 1 February 2022 (footnote (3), extracted in the next passage).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Default 30 calendar days; an agreed term of at most 60 calendar days; a clause providing a longer term is deemed unwritten.","evidenceIds":["e1","e4"]}],"limitations":["Research package rq-fe31747271d1c4bf5e489803b38244fc.","Source: Act of 2 August 2002 on combating late payment in commercial transactions (late-payment-act-2002), Justel consolidated Dutch text with updates to 1 June 2022. The passages have no version ID; amendments after that date and force on 8 December 2026 were not verified against the Belgian Official Gazette.","The extracted text replaces the degree sign and some accented letters with a replacement character; quotes are cut to avoid them.","No royal decree allowing longer terms for a sector was located in the archive. The register note of 3 December 2026 (REG-019a5498) already summarises these terms; this proposition adds the conditions.","For public works contracts the verification and payment terms of the general implementing rules (royal decree of 14 January 2013) take precedence for public debtors (art. 3); see the separate art. 4 § 2 proposition.","For Flie: an invoice due date can default to 30 days after receipt and warn when an office user enters a term above 60 days for a business client, as information; Flie does not know the receipt date and must not assume it equals the sending date.","LR5 improvement 2026-12-11: added that an agreed term of up to 60 days remains subject to the court's review of grossly unfair clauses under art. 7 (p-3fdf329e8d0269e8a3b7b0b2).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-01","evidenceIds":["e10"],"note":"The quoted wording of the Act of 2 August 2002 on late payment in commercial transactions is in force from 1 February 2022 (Act of 14 August 2021, art. 2). The transitional rule of the 2021 Act for existing contracts is not archived. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32

- inputSha256: `3ce3b5bb1519296fecbc3c3a0de6dcad9caf714c2c79f389919ae694667e35ed`
- dependencyDigests: `{}`
- passages: limosa-rsz-instructions-belgian-client/p-6a3eb47bda410e62fa685d9e (context), limosa-rsz-instructions-belgian-client/p-c902560a335b7780f859e945 (cited), limosa-rsz-instructions-belgian-client/p-c0c8fa771e742de80797eabf (context), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), programme-act-2006-12-27/p-53f4d577d01610752fb647a8 (cited), programme-act-2006-12-27/p-e7119f362778e61cd9ccc021 (context), limosa-royal-decree-2007-03-20/p-33a20ccffeca2ab946a4ff73 (context), limosa-royal-decree-2007-03-20/p-13461db86d1b0f1c0c8a5cf2 (cited), limosa-royal-decree-2007-03-20/p-3ce913fdb589965d704d949f (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32","kind":"obligation","title":"Programme Act (I) 2006 art. 141 (consolidated, from 1 July 2013), with RSZ instructions 2026/4 as explanation: every person at whose place or for whom posted employees work, directly or through subcontracting, reports to RSZ electronically, before they start, those who cannot present the Limosa receipt","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-rsz-instructions-belgian-client","passageId":"p-c902560a335b7780f859e945","quote":"De Belgische klant moet voorafgaand aan de rechtstreekse of in onderaanneming uitgevoerde tewerkstelling van de werknemers nagaan of voor laatstgenoemden wel degelijk en melding is verricht. Dit kan aan de hand van het opvragen van het meldingbewijs L-1."},{"id":"e2","sourceId":"limosa-rsz-instructions-belgian-client","passageId":"p-c902560a335b7780f859e945","quote":"Indien dit attest niet kan voorgelegd worden, zal de Belgische klant (of zijn mandataris) de RSZ hiervan op de hoogte moeten brengen via een melding « ontbreken van het formulier L-1 »."},{"id":"e3","sourceId":"limosa-rsz-instructions-belgian-client","passageId":"p-c902560a335b7780f859e945","quote":"De Belgische klant is degene bij wie 'de \"eindgebruiker\") of voor wie (de \" opdrachtgever\") de werkzaamheden van de gedetacheerde werknemer plaatsvinden."},{"id":"e4","sourceId":"limosa-rsz-instructions-belgian-client","passageId":"p-c902560a335b7780f859e945","quote":"Deze melding \"ontbreken van formulier L-1\" kan gebeuren via de portaalsite van de sociale zekerheid onderdeel Limosa."},{"id":"e5","sourceId":"limosa-rsz-instructions-belgian-client","passageId":"p-c902560a335b7780f859e945","quote":"De melder ontvangt onmiddelijk een ontvangstbewijs."},{"id":"e6","sourceId":"limosa-rsz-instructions-belgian-client","passageId":"p-c902560a335b7780f859e945","quote":"Bij niet-naleving ervan voorziet de wet in strafrechtelijke en administratieve sancties. Het verrichten van deze melding bevrijdt de Belgische klant van zijn aansprakelijkheid inzake de meldingsplicht."},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-53f4d577d01610752fb647a8","quote":"<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-13461db86d1b0f1c0c8a5cf2","quote":"elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt."},{"id":"e13","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"n van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"Every person at whose place or for whom posted employees within the meaning of Programme Act art. 137, 2° work, directly or through subcontracting (the RSZ page calls this person the Belgian client: end user or principal, or its mandatary).","evidenceIds":["e7","e8","e3","e2"]},"action":{"text":"Reports electronically to RSZ, before the employment of these persons starts, the identity data of those posted employees who cannot present the receipt issued under art. 139, fourth paragraph (the Limosa L-1), in the manner set by the King. The RSZ page describes the practical step of first asking for the L-1 and making the report \"ontbreken van het formulier L-1\" through the social security portal; that description is guidance.","evidenceIds":["e8","e1","e2","e4"]},"conditions":[{"text":"Applies to posted employees (art. 137, 2°: working temporarily or partially in Belgium and either habitually working abroad or recruited abroad) who work at the person's place or for that person, directly or through subcontracting.","evidenceIds":["e7","e8","e14"]},{"text":"The report concerns only persons who cannot present the art. 139 receipt.","evidenceIds":["e8"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 8: a natural person is exempt when the employment of the posted employees takes place for strictly private purposes (the King's power to exempt is in art. 141, last paragraph).","evidenceIds":["e12","e10"]},{"text":"Categories of posted employees excluded by royal decree of 20 March 2007 art. 1 fall outside the scope of the Limosa chapter (see lk-64f26606-534d-467d-889d-16e7930340c6 for 1°-5°, including the eight-day installation exclusion that does not apply to construction activities, and the successors of lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b for 6°-11°).","evidenceIds":["e13"]}],"timing":[{"text":"Before the start of the employment; once the report is made, the declarant receives a receipt (the RSZ page says immediately).","evidenceIds":["e8","e9","e5"]},{"text":"Art. 141 applies in the wording in force since 1 July 2013 (Act of 11 November 2013), which removed the earlier reference to posted trainees.","evidenceIds":["e11"]}],"limitations":["Research package rq-d201bf2cf9070bbdde2ec30086fcda94. Source is an RSZ administrative instructions page (Instructies 2026/4, socialezekerheid.be), an administrative explanation and not legislation; it binds neither courts nor companies. The legal basis is the Programme Act (I) of 27 December 2006, arts. 137 et seq., and the royal decree of 20 March 2007. Effective dates of the page are not recorded.","Binding text: Programme Act (I) of 27 December 2006 art. 141 as amended by the Act of 11 November 2013 (in force 1 July 2013), read in the archived Justel consolidation (programme-act-2006-12-27); amendments after the archived consolidation date were not verified. The data to be reported are set by royal decree of 20 March 2007 art. 7 (not quoted here). The parallel duty for posted self-employed persons in risk sectors is Programme Act art. 155 (reported to RSVZ) and is not covered by this record.","The other assigned passages of this page are site navigation (DmfA and contribution menus) and yield no claim.","Overlaps with existing propositions lk-3c848726-9eb3-4028-9c32-4d22393f8743 (Programme Act art. 141) and lk-de112538-ae54-4ca6-b5eb-a4967b4fc480 (RSZ portal page); this one adds the instruction page's definition of the Belgian client, the explicit inclusion of subcontracted work, the immediate receipt and the liability release. The private-purposes exemption is in lk-9e090a82-f863-4b13-b302-12c5aa2e9160.","Extracted text contains the typos \"wel degelijk en melding\" and \"onmiddelijk\" exactly as on the page. No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w12-722d-a and -b, package lp-722d9c328411494ae8c6c6e7) found the duty rested on the RSZ page only; the record now leads with Programme Act art. 141 and keeps the page as explanation. The page's statements that making the report \"releases the Belgian client from its liability regarding the declaration duty\" and that the law provides criminal and administrative sanctions (e6) were moved out of exceptions: no binding text read for this record states such a release, and the sanction provisions (Social Penal Code) were not read, so both remain the administration's statements and their legal effect is unknown. Added as exceptions the royal decree art. 8 private-purposes exemption and the art. 1 excluded categories."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Sanction provisions for the Limosa report (Social Penal Code) and any binding basis for the release from liability that the RSZ page attributes to making the report","evidenceIds":["e6"],"note":"Not read for this record; the RSZ page's statements on sanctions and on the release from liability are the administration's description and their legal effect is unknown."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e15"],"note":"Programme Act (I) of 27 December 2006, art. 141 has applied in this wording since 1 July 2013. The exclusions the record refers to, in art. 1 of the royal decree of 20 March 2007, were last amended from 2 February 2022, so that later date is taken."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-99b7f10a-841d-49bc-8c25-5127eca62621

- inputSha256: `b3a881bf26ab44cdb025c3bf5d1ec8ecf14d5b8d98ac2a8de70de64e48934b67`
- dependencyDigests: `{}`
- passages: limosa-rsz-instructions-declaration/p-b01a8a3cdb4f439a53616c0e (context), limosa-rsz-instructions-declaration/p-c07c3d1593030d3d80ca59ca (cited), limosa-rsz-instructions-declaration/p-4e33ee074e269df14883c70d (context), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), programme-act-2006-12-27/p-aeeef0ced697c0a0d1007aa8 (cited), programme-act-2006-12-27/p-551e07b5f5dfff13ca796013 (context), limosa-royal-decree-2007-03-20/p-7fb2897352be7e2694df91f9 (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (cited), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-99b7f10a-841d-49bc-8c25-5127eca62621","kind":"obligation","title":"Programme Act (I) 2006 art. 139 (consolidated, from 1 July 2013), with RSZ instructions 2026/4 as explanation: before a posted employee works in Belgium, the employer, an appointee or its agent makes an electronic Limosa declaration to RSZ","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-rsz-instructions-declaration","passageId":"p-c07c3d1593030d3d80ca59ca","quote":"Voorafgaand aan de tewerkstelling van een werknemer op het Belgische grondgebied is de buitenlandse werkgever ertoe gehouden een melding te verrichten, bij voorkeur on-line ."},{"id":"e2","sourceId":"limosa-rsz-instructions-declaration","passageId":"p-c07c3d1593030d3d80ca59ca","quote":"De melder krijgt onmiddellijk een ontvangstbewijs (L-1 document) dat attesteert dat een formeel geldige melding werd ingediend."},{"id":"e3","sourceId":"limosa-rsz-instructions-declaration","passageId":"p-c07c3d1593030d3d80ca59ca","quote":"Dit document geldt als bewijs van de melding en moet voorafgaand aan elke tewerkstelling aan de Belgische gebruiker worden voorgelegd. De bevoegde diensten kunnen eveneens dit attest opvragen bij een controle."},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning."},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst."},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen."},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-aeeef0ced697c0a0d1007aa8","quote":"<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"n van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,"},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-d4495f87122afadeb081cf88","quote":"(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>"}],"actor":{"text":"The employer of an employee posted to Belgium (Programme Act art. 137, 2°), or an appointee or its agent (mandatary); the RSZ page names the foreign employer.","evidenceIds":["e4","e10","e1"]},"action":{"text":"Makes an electronic declaration to RSZ, drawn up under art. 140, in the manner set by the King, before the posted employee's employment in Belgium starts.","evidenceIds":["e4"]},"conditions":[{"text":"Applies to employees posted to Belgian territory: working temporarily or partially in Belgium and either habitually working abroad or recruited abroad (art. 137, 2°).","evidenceIds":["e4","e10"]},{"text":"Electronic filing is the rule; only where the declarant cannot declare electronically may the declaration be sent by fax or letter to RSZ under the modalities RSZ sets (the RSZ page's wording \"bij voorkeur on-line\" understates this).","evidenceIds":["e4","e5","e1"]}],"exceptions":[{"text":"Categories of posted employees excluded by royal decree of 20 March 2007 art. 1 fall outside the Limosa chapter (see lk-64f26606-534d-467d-889d-16e7930340c6 for 1°-5°, whose eight-day installation exclusion does not apply to construction activities, and the successors of lk-d2e06824-c770-4fa7-b0c5-45f93ca6e68b for 6°-11°).","evidenceIds":["e9"]}],"timing":[{"text":"Before the employment in Belgium starts; once declared, the declarant receives a receipt (the L-1; the RSZ page says immediately).","evidenceIds":["e4","e6","e2"]},{"text":"If the posting lasts longer than the declared duration, the declarant makes a new declaration before the declared duration ends.","evidenceIds":["e7"]},{"text":"Art. 139 applies in the wording in force since 1 July 2013 (Act of 11 November 2013).","evidenceIds":["e8"]}],"limitations":["Research package rq-7fdb42c9083b7eed58296a333b8d5aa5. Source is an RSZ administrative instructions page (Instructies 2026/4, socialezekerheid.be), an administrative explanation and not legislation; it binds neither courts nor companies. The legal basis is the Programme Act (I) of 27 December 2006, arts. 137 et seq., and the royal decree of 20 March 2007. Effective dates of the page are not recorded.","Binding text: Programme Act (I) of 27 December 2006 art. 139 as amended by the Act of 11 November 2013 (in force 1 July 2013), read in the archived Justel consolidation (programme-act-2006-12-27); amendments after the archived consolidation date were not verified. The content of the declaration (art. 140 and royal decree of 20 March 2007 art. 4) and the cancellation period are not stated here.","The other assigned passages of this page are site navigation (DmfA and contribution menus) and yield no claim.","Largely overlaps with lk-13331255-48a8-434a-a8c1-879138db2b42 (Programme Act art. 139) and lk-9d209dad-1ddd-4eb4-9aa2-0dd775f88bd8 (receipt); recorded because this instruction page states the presentation duty \"before every employment\". Exclusions under the royal decree of 20 March 2007 apply (lk-64f26606-534d-467d-889d-16e7930340c6). For Flie: an L-1 reference could be recorded per posted worker and engagement, without claiming the declaration is valid.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w12-722d-a and -b, package lp-722d9c328411494ae8c6c6e7) found the duty rested on the RSZ page only and understated the binding text; the record now leads with Programme Act art. 139 (employer, appointee or agent; electronic filing with fax or letter only if impossible; new declaration before the declared period ends if the posting is extended) and keeps only the declaration duty. The page's statements that the L-1 \"must be presented to the Belgian user before every employment\" and that the competent services may ask for it during an inspection (e3) are the administration's description: no binding text read for this record imposes the presentation duty (art. 141 obliges the client to report persons who cannot present the receipt, see lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32), so its legal force is unknown."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Binding basis, if any, for presenting the L-1 to the Belgian user before every employment and for the competent services' request for it during an inspection","evidenceIds":["e3"],"note":"No such duty is stated in Programme Act arts. 139-141 as read; the RSZ page's wording is the administration's description and its legal force is unknown."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-02-02","evidenceIds":["e11"],"note":"The current wording of article 1, 1° of the Limosa Royal Decree of 20 March 2007 has effect from 2 February 2022; the amending decree is dated 30 July 2022. This is the latest start among the texts relied on. The reporting duty in the Programme Act of 27 December 2006 is older, so an earlier wording applied before this date. Any social security web page cited is undated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-415d1600-f492-4df2-b5a2-ba776e5d3c64

- inputSha256: `ed37c3ed467da190b8f2c4427eae0c6569c3084184e44f8ff068d03325791879`
- dependencyDigests: `{}`
- passages: mvp-contractor-certificate-outer-wall-insulation/p-fec7157511f2ca759a3d25ba (context), mvp-contractor-certificate-outer-wall-insulation/p-9222545c952f7227151e35b2 (cited), mvp-contractor-certificate-outer-wall-insulation/p-263017744f54f92e05f93cdc (cited), mvp-contractor-certificate-outer-wall-insulation/p-e9e5e2becee7b8e4c9a432c6 (cited), mvp-contractor-certificate-outer-wall-insulation/p-5a8c7078833d5d8bc1947762 (cited), mvp-contractor-certificate-outer-wall-insulation/p-c1bb121e812a192479522f44 (cited), mvp-guidance-outer-wall/p-1c2c820fd42a39a1fa200122 (context), mvp-guidance-outer-wall/p-1f320fce421604eae23ac2fc (cited), mvp-guidance-outer-wall/p-1c5117e576ce8a48dba4beca (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (cited), flemish-energy-decree-2010/p-81420ea41c11bbcbad85f728 (context), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (context), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (cited), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (cited), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (context), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (context), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (cited), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (cited), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-415d1600-f492-4df2-b5a2-ba776e5d3c64","kind":"threshold","title":"Mijn VerbouwPremie outer wall insulation certificate MVP-03-010326, facade parts (official form, not law), read with the binding Energiebesluit art. 6.4.1/1, § 1, first paragraph, 3° and 4°, and the ministerial decree of 25 February 2026, art. 3, 3° and 4°, and art. 6, 3° and 4° (from 1 March 2026): new outer wall insulation placed by a contractor has an Rd value of at least 3 m²K/W on the outside and 2 m²K/W on the inside, not counting existing insulation or finishing layers; only spaces heated directly or indirectly after the works count and common walls of semi-detached or terraced buildings do not; for inside insulation the file declares either that the works were accompanied by an architect registered with the Order of Architects who exercises a control task over them, with the architect's registration number, or that at the time of the works at least the manager or an employee of the contractor held the certificate of competence of Energiebesluit art. 8.5.1, § 1, 8°, with the certification number of the contractor, manager or employee; on the form the contractor gives a certificate number starting with BIM or the architect's details (the architect then also fills in and signs the certificate) and declares that the invoices cover only heated spaces and no common walls","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden"},{"id":"e2","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een"},{"id":"e3","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-9222545c952f7227151e35b2","quote":"bestaande isolatielaag of van de afwerkingslaag telt niet mee."},{"id":"e4","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"Bij plaatsing van de isolatie aan de binnenkant van de"},{"id":"e5","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-e9e5e2becee7b8e4c9a432c6","quote":"buitenmuur, vult ook de begeleidende architect dit attest in."},{"id":"e6","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in."},{"id":"e7","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"Het nummer begint met BIM, gevolgd door een aantal cijfers."},{"id":"e8","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-5a8c7078833d5d8bc1947762","quote":"De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in."},{"id":"e9","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande"},{"id":"e10","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten"},{"id":"e11","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;"},{"id":"e12","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-263017744f54f92e05f93cdc","quote":"Rd-waarde (m²K/W) , , , ,\naantal isolatielagen\ntotale dikte (cm) cm cm cm cm\ngeïsoleerde m² m² m² m² m²"},{"id":"e13","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W."},{"id":"e14","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel\nDe Rd-waarde (open definitie) bedraagt minstens 2 m² K/W."},{"id":"e15","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010"},{"id":"e16","sourceId":"mvp-guidance-outer-wall","passageId":"p-1f320fce421604eae23ac2fc","quote":"of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd."},{"id":"e17","sourceId":"mvp-contractor-certificate-outer-wall-insulation","passageId":"p-c1bb121e812a192479522f44","quote":"o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-51982e1c55cac822aa1c2207","versionId":"1536406","versionStart":"2026-01-08","quote":"De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"8° de plaatsing van binnenmuurisolatie."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e22","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:"},{"id":"e23","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:"},{"id":"e24","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e25","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e26","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e27","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e28","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e29","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e30","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7663b6b1b853ccb496f6e27b","versionId":"1539780","versionStart":"2026-03-01","quote":"4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021"},{"id":"e31","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten"},{"id":"e32","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e33","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"The contractor who insulated the outer wall, who fills in and signs the certificate that is part of the premium file, and, where inside insulation was accompanied by an architect, that accompanying architect.","evidenceIds":["e4","e5","e8","e9","e28","e29"]},"action":{"text":"Records per layer the Rd value, number of layers, thickness and insulated m²; for inside insulation gives either a certificate-of-competence number (the form describes it as starting with BIM) or the details of the architect who accompanied the works, the architect then also signing the certificate; makes the form's declarations on existing and finishing layers, heated spaces and common walls. Under the decree (law) the certificate filled in and signed by the contractor is part of the file that together holds the listed data and declarations.","evidenceIds":["e5","e6","e7","e8","e9","e12","e28","e29"]},"conditions":[{"text":"Law: the premium categories are new insulation placed by a contractor on the outside of an outer wall with a thermal resistance Rd of the newly applied layer of at least 3 m²K/W, and insulation placed by a contractor on the inside of an outer wall with at least 2 m²K/W (Energiebesluit art. 6.4.1/1, § 1, first paragraph, 3° and 4°); the ministerial decree of 25 February 2026, art. 3, 3° and 4°, sets its rules for those points. The form and the category page state the same values.","evidenceIds":["e20","e21","e22","e23","e1","e2","e13","e14"]},{"text":"Law (ministerial decree of 25 February 2026, art. 3, 4°, f), 10), and for the housing premium art. 6, 4°, 20)): for insulation on the inside of an outer wall the application form, the certificate filled in and signed by the contractor, the invoices and other evidence together hold either a declaration that the works were accompanied by an architect registered with the Order of Architects who exercises a control task over the works, with the architect's registration number (stamnummer), or a declaration that the insulation was placed by a contractor of whom, at the time of the works, at least the manager (zaakvoerder) or an employee held a certificate of competence under Energiebesluit art. 8.5.1, § 1, 8° (placing inside wall insulation), with the certification number of the executing contractor, manager or employee. The category page (guidance) states this more briefly ('a contractor with a certificate of competence (or aspirant)', or a contractor accompanied by a registered architect whose certificate is then added); the 'aspirant' alternative is guidance only and is not in the decree, which is the default.","evidenceIds":["e28","e29","e30","e31","e19","e15","e16"]},{"text":"Form (not law): the certificate asks either the certificate-of-competence number, described as starting with BIM, or the details of the architect who accompanied the works; for inside insulation the accompanying architect also fills in the certificate and declares having accompanied the works. Reading, not stated: the BIM number is the certification number of the decree.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Law (decree art. 3, 3° and 4°, b)): the lambda values used to calculate the Rd value are determined under the ETA guidelines or appear on the CE marking and the declaration of performance of the product.","evidenceIds":["e25"]},{"text":"Under art. 8.5.1, § 2 of the Energiebesluit (law), certificates issued under the criteria of Directive (EU) 2018/2001 by a body authorised by another region or another EU member state are equivalent to the Flemish certificate of competence, whose category 8° is the placing of inside wall insulation (§ 1); the form's field describes only the BIM-prefixed number, and how such an equivalent certificate is entered on the form is not stated.","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Law (decree art. 3, 3° and 4°, a)): the Rd value of an existing insulation layer and of the finishing layer may not be counted to reach the minimum; the form has the contractor declare this.","evidenceIds":["e24","e3","e11"]},{"text":"Law (decree art. 3, 3° and 4°, e)): insulating common walls of semi-detached or terraced buildings does not qualify; the form has the contractor declare that the invoices do not relate to such walls.","evidenceIds":["e27","e10"]},{"text":"Law (decree art. 3, 3° and 4°, d)): only insulation of spaces that are heated directly or indirectly after the works qualifies; the form has the contractor declare that the invoices relate only to such spaces.","evidenceIds":["e26","e17"]}],"timing":[{"text":"The ministerial decree of 25 February 2026 is in force on 1 March 2026 (art. 9); the provisions of the ministerial decree of 26 June 2025 remain applicable to premium applications made before 1 March 2026 (art. 8). The 2025 decree is not read for this proposition.","evidenceIds":["e32","e33"]}],"quantities":[{"text":"Rd at least 2 m²K/W (inside) and 3 m²K/W (outside); Energiebesluit, form and category page agree.","evidenceIds":["e20","e21","e2","e13","e14"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-010326 ('Attest van de aannemer over buitenmuurisolatie'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The binding texts are now read and lead: Energiebesluit art. 6.4.1/1, § 1, first paragraph, 3° and 4° (flemish-energy-decree-2010, version from 1 January 2026) and the ministerial decree of 25 February 2026, arts. 3, 6, 8 and 9 (mvp-technical-ministerial-decree-2026, Codex versions from 1 March 2026). The single-desk decree of 4 February 2022, art. 3, and the ministerial decree of 26 June 2025 are not read here. The extracted form text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-outer-wall (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It states the same Rd values.","The form section on page 3 ('Buitenmuurisolatie langs de binnenkant van de buitengevel') repeats the same two Rd values. Which of the BIM certificate and the architect's details applies is given by the category page (inside insulation: a certificate of competence under art. 8.5.1, § 1, 8° of the Energy Decision, or an accompanying architect); the form's own sentence that 'also the accompanying architect' fills in the certificate for inside insulation is read with that alternative, so the architect signs only where an architect accompanied the works. Reading, not stated: the BIM number is that certificate of competence. Art. 8.5.1, §§ 1 and 2 of the Energy Decision (Energiebesluit, the Flemish Government decree of 19 November 2010; not the Energy Decree of 8 May 2009) was read in its archived version from 8 January 2026; the certificate is introduced there on a voluntary basis. The PDF extraction renders 'ti' as 'K' in several words ('isolaKefacturen'); quotes keep the extracted text.","The form's purpose line ('Waarvoor dient dit attest?') says the certificate is attached to an application 'voor kelder- of vloerisolatie' (basement or floor insulation), apparently a drafting error on this outer-wall form; the scope here is taken from the form title and its sections.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","Scope of the binding texts (read, as in lk-0f5b23f0-24a4-4c08-944e-728af591c98f): in the archived Energiebesluit version the premium rows of art. 6.4.1/1, § 1 cover applications filed up to 28 February 2026; art. 3 of the 2026 decree gives the rules for the Energiebesluit route (art. 6.4.1/2, § 2 with art. 6.4.1/1, § 1) and art. 6 the same rules for the housing premium of art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021. Which premium a given application falls under depends on the applicant and the application date and is not established here. The decree does not itself say that the accompanying architect signs the contractor's certificate; that is the form's wording.","Not triggered: outer wall insulation for which no Mijn VerbouwPremie is applied for needs no certificate; for outside insulation the decree asks no architect or certificate-of-competence declaration (art. 3, 3°, f) lists none).","LR5 improvement 2026-12-11: title, actor and action corrected so the accompanying architect signs only in the architect alternative, not for all inside insulation; the 'directly or indirectly heated spaces' declaration added with its quote; Energy Decision art. 8.5.1 § 2 equivalence of certificates from another region or member state added; the purpose-line drafting error recorded.","LR5 improvement 2026-12-15: per two LR5 initial reviews, the binding Energiebesluit art. 6.4.1/1, § 1, first paragraph, 3° and 4°, and the ministerial decree of 25 February 2026, art. 3, 3° and 4°, a), b), d), e), f), 10), art. 6, 4°, 20), and arts. 8 and 9, added as LEGISLATION evidence and now lead the record; the inside-insulation condition restated from the decree (architect exercising a control task, or the contractor's manager or an employee holding the certificate at the time of the works, with the certification number of the contractor, manager or employee); the category page's 'aspirant' marked as guidance only; the lambda rule, the timing and an IMPLEMENTS edge to lk-0f5b23f0-24a4-4c08-944e-728af591c98f added; limitation 1 no longer says the legal basis was not read."],"relationships":[{"type":"IMPLEMENTS","target":"lk-0f5b23f0-24a4-4c08-944e-728af591c98f","evidenceIds":["e28","e29"],"note":"The form is the contractor certificate that the decree of 25 February 2026, art. 3, 3° and 4°, f), requires in the file; the decree rules for outer wall insulation are held in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e32"],"note":"Entry into force of the ministerial decree of 25 February 2026, the latest start among the quoted legal texts. Applications made before 1 March 2026 stay under the earlier rules. The form MVP-03-010326 and the web page carry no start date of their own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-32c76dd9-1bb5-4aad-a715-42663af570fe

- inputSha256: `e59b4c1cc0d1e07a3e17b11df0cf760c86bad5085f26da0cc5c793466c27f6a9`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-2357d544a5344ba4f15db658 (cited), mvp-contractor-information-sheet/p-3152aadb08aa2a25ed353ea0 (context), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (context), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (context), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (context), mvp-technical-ministerial-decree-2026/p-cd8986e39e69cf8f96d9bad2 (cited), mvp-technical-ministerial-decree-2026/p-ea710ca3a7ed2eac07b4f4c3 (context), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (cited), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (context), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32c76dd9-1bb5-4aad-a715-42663af570fe","kind":"obligation","title":"Ministerial decree of 25 February 2026 (technical rules for the Energiebesluit and Codex Wonen renovation premiums, in force 1 March 2026) art. 3, 7°, c) 1)-2) and art. 6, 7°, f) 1)-2): for the asbestos-removal premium, the application form, the contractor's completed and signed certificate, the invoices and other evidence must together contain the number of the 30bis declaration of works to the National Social Security Office in which the asbestos removal was correctly declared where art. 30bis of the Act of 27 June 1969 requires such a declaration, and otherwise the date on which the asbestos removal was notified to the FPS Employment under the Code on well-being at work; the contractor information sheet (published 1 June 2026) states only the 30bis number and reminds asbestos removers of their safety and timely-notification duties","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"Bij asbestverwijdering4 moet de aannemer die het asbest verwijdert, de werken verplicht melden bij de"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"bevoegde diensten en het aangiftenummer van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"asbestverwijderingswerken correct zijn gemeld toevoegen."},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"te melden bij de bevoegde instanties."},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-2357d544a5344ba4f15db658","quote":"samen met verwijdering van asbesthoudende materialen in de dakbedekking of het onderdak 4"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"U bent onder andere verplicht om de werken tijdig"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-cd8986e39e69cf8f96d9bad2","versionId":"1539777","versionStart":"2026-03-01","quote":"c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-cd8986e39e69cf8f96d9bad2","versionId":"1539777","versionStart":"2026-03-01","quote":"1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-cd8986e39e69cf8f96d9bad2","versionId":"1539777","versionStart":"2026-03-01","quote":"2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-513ce14a605cc44ec0284e2d","versionId":"1539780","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-513ce14a605cc44ec0284e2d","versionId":"1539780","versionStart":"2026-03-01","quote":"2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;"},{"id":"e14","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-cd8986e39e69cf8f96d9bad2","versionId":"1539777","versionStart":"2026-03-01","quote":"7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:"},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-513ce14a605cc44ec0284e2d","versionId":"1539780","versionStart":"2026-03-01","quote":"7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"The premium applicant's file for the asbestos-removal premium (application form, the certificate completed and signed by the contractor, invoices and other evidence); the information sheet addresses the contractor that removes the asbestos, who completes the certificate.","evidenceIds":["e9","e12","e1","e6"]},"action":{"text":"Under the binding decree, the premium file must together contain the 30bis declaration-of-works number at the National Social Security Office (RSZ) in which the asbestos removal works were correctly declared, where a 30bis declaration of those works is required. The information sheet words this, without the alternative, as the contractor having to report the works to the competent services and add the 30bis number.","evidenceIds":["e9","e10","e12","e1","e2","e3"]},"conditions":[{"text":"Asbestos removal for the premium under Energiebesluit art. 6.4.1/1 § 1, fifth and sixth paragraphs (MD art. 3, 7°), or under Besluit Vlaamse Codex Wonen van 2021 art. 5.189 § 2, 1°, c) and 2°, e) with Energiebesluit art. 6.4.1/6/1 (MD art. 6, 7°); the information sheet describes the case of removal of asbestos-containing roofing or underlay together with new roof insulation, with a separate contractor certificate.","evidenceIds":["e14","e15","e6","e7"]},{"text":"The 30bis number is required only where art. 30bis of the Act of 27 June 1969 requires a declaration of the asbestos removal works.","evidenceIds":["e10"]}],"exceptions":[{"text":"Where no 30bis declaration of works is required, the premium file instead contains the date on which the asbestos removal was notified to the FPS Employment, Labour and Social Dialogue under the Code on well-being at work (MD art. 3, 7°, c) 2) and art. 6, 7°, f) 2)).","evidenceIds":["e11","e13"]}],"timing":[{"text":"Guidance only: the information sheet reminds contractors whose staff remove asbestos of their asbestos safety duties and says the works must be notified in time ('tijdig'); it gives no number of days, and the decree sets no deadline for the notification here.","evidenceIds":["e8","e5","e4"]}],"limitations":["Binding source: the ministerial decree of 25 February 2026 laying down the detailed rules and technical requirements of Energiebesluit arts. 6.4.1/1/1, 6.4.1/1/4 and 6.4.1/2 and Besluit Vlaamse Codex Wonen van 2021 art. 5.189 (Codex Vlaanderen, archived as mvp-technical-ministerial-decree-2026, art. 3 version 1539777 and art. 6 version 1539780, from 1 March 2026). Its art. 7-8 repeal the decree of 26 June 2025 except for applications made before 1 March 2026; for those applications the 2025 decree applies (separate proposition lk-c1f884f1-5e1b-4319-b7e3-1ab50d1cda02). Whether a later version exists after the archive date was not verified.","Secondary source: the Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; where it differs from the decree (it omits the FPS-notification alternative) the decree prevails. Whether the sheet is still current was not verified.","This is a content requirement of the premium file, so a condition for obtaining the premium, not a free-standing legal duty of the contractor. The underlying notification duties come from federal and regional asbestos and welfare-at-work rules and the 30bis declaration of works from art. 30bis of the Act of 27 June 1969; these were not read here, and when a 30bis declaration is required is unknown from this record. The sheet's reminder of asbestos safety and notification duties is guidance, not the legal rule.","The other items the same provisions require (simple-operations certificate of the remover, OVAM code of good practice or Asbestcharter, removed surface per material, cost, declarations) are not restated here.","LR5 improvement 2026-12-15: two blind Opus reviews (run-lr5-opus-w6-fefa-a and -b) found that the guidance led although the binding decree of 25 February 2026 is archived. Verified in art. 3, 7°, c) 1)-2) and art. 6, 7°, f) 1)-2): the record is rebased on the decree, states the 30bis number as required only where a 30bis declaration is required and adds the FPS-notification-date alternative as an exception; the sheet is kept as secondary guidance.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e10","e12","e16"],"note":"Start of the Ministerial Decree of 25 February 2026 (Art. 9). Under Art. 8 premium applications filed before 1 March 2026 stay under the Ministerial Decree of 26 June 2025. The contractor information sheet is guidance without a date of its own."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2012e33e-179e-4109-979d-ad65cd9fa16c

- inputSha256: `0f965648a3d43b9123079616c72347b77b98800be50815435805aa0385408a81`
- dependencyDigests: `{"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1": "a4b3ff5ff2c858829969fb639e7f8e004ba3842985cf1ea239a66a2c62d098bd"}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (cited), mvp-technical-ministerial-decree-2026/p-d2ce736bf1a1c320abb08c75 (cited), mvp-contractor-certificate-heat-pump-residential/p-4daaeb61aa2d5006eeec9837 (context), mvp-contractor-certificate-heat-pump-residential/p-38203f32f22fc10aa9d90864 (cited), mvp-contractor-certificate-heat-pump-residential/p-b51dce9c47e1c882511a81b6 (cited), mvp-contractor-certificate-heat-pump-residential/p-542f259396ebc80ab4022127 (context), mvp-contractor-certificate-heat-pump-residential/p-090ed91dbb140ed9acb081a2 (cited), mvp-contractor-certificate-heat-pump-residential/p-3edebdce9ebb881983cb75b4 (cited), mvp-guidance-heat-pump/p-b03c2375566a5d3c82f5fb81 (cited), mvp-guidance-heat-pump/p-fcebdeac8779e3b4ee6eb8d4 (cited), mvp-guidance-heat-pump/p-aa56dc47560e88587ecd0d80 (context), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), eu-space-heater-energy-labelling-regulation-811-2013/p-2928962c9debe07e05ffe779 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-4ae78f30e0408e3636616760 (cited), eu-space-heater-energy-labelling-regulation-811-2013/p-6b0036df3de498e8edde146c (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2012e33e-179e-4109-979d-ad65cd9fa16c","kind":"threshold","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, e) and i), 8), and annex 1 (from 1 March 2026), with the heat pump certificate MVP-03-260501 (official form, not law): the heat pump meets the annex 1 minimum energy efficiency per type and thermal output — product label A++ for geothermal and A+ for air-water up to 70 kW, 150% and 123% above 70 kW (Regulation (EU) No 813/2013); air-air A+ up to 12 kW and 137% above 12 kW with Ns = COP/2.5, or 160% (Regulation (EU) No 206/2012) without a label for the indoor and outdoor combination; hybrid air-water package 110% — and the file holds the product label, product fiche, package label or proof of the minimum; the form instead has the contractor declare that the minimum is calculated as COP/2.5 for every heat pump (form wording; the decree is the default)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"1.Geothermisch A++ A++ 150% <= Ns*"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"2. Lucht/water A+ A+ 123% <= Ns*"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"3. Lucht/lucht A+ 137% <= Ns**"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"** als volgt wordt vastgelegd:\nNs = COP/2,5\nwaarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie."},{"id":"e12","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld"},{"id":"e13","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,"},{"id":"e14","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-b51dce9c47e1c882511a81b6","quote":"110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel"},{"id":"e15","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-090ed91dbb140ed9acb081a2","quote":"minimale energie-efficiëntie (Ns) bij thermisch vermogen groter\ndan 70 kW (appartementsgebouwen) , %"},{"id":"e16","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-3edebdce9ebb881983cb75b4","quote":"(als er geen Europees productlabel beschikbaar is voor de\ngeplaatste combinatie van buiten- en binnenunit(s) of bij een\nthermisch vermogen groter dan 12 kW) , %"},{"id":"e17","sourceId":"mvp-guidance-heat-pump","passageId":"p-fcebdeac8779e3b4ee6eb8d4","quote":"een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming"},{"id":"e18","sourceId":"mvp-guidance-heat-pump","passageId":"p-fcebdeac8779e3b4ee6eb8d4","quote":"een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming"},{"id":"e19","sourceId":"mvp-guidance-heat-pump","passageId":"p-fcebdeac8779e3b4ee6eb8d4","quote":"een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming"},{"id":"e20","sourceId":"mvp-guidance-heat-pump","passageId":"p-b03c2375566a5d3c82f5fb81","quote":"De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C."},{"id":"e21","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-4ae78f30e0408e3636616760","quote":"ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW"},{"id":"e22","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e23","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"The contractor who installs a heat pump for which a Mijn VerbouwPremie is applied for and signs the certificate; the application file is the applicant's.","evidenceIds":["e2","e12"]},"action":{"text":"Under the decree, installs a heat pump that meets the annex 1 minimum and gives the file the European product label, product fiche or package label with the minimum seasonal efficiency, or proof of the minimum efficiency; on the form, gives the product label class or minimum efficiency (Ns) per heat pump type and declares the calculation method.","evidenceIds":["e1","e2","e15","e16","e12"]},"conditions":[{"text":"Law (ministerial decree of 25 February 2026, art. 2, 1°, e) and i), 8), and annex 1, from 1 March 2026; binding default): the heat pump meets the minimum energy efficiency of annex 1, and the file holds the European product label, product fiche or package label with the minimum seasonal efficiency, or proof of the minimum efficiency. Annex 1 per heat pump type and thermal output (up to 12 kW / above 12 kW up to 70 kW / above 70 kW): geothermal product label A++ / A++ / 150% ≤ Ns; air-water A+ / A+ / 123% ≤ Ns, the percentages for both determined under Regulation (EU) No 813/2013; air-air A+ up to 12 kW and 137% ≤ Ns above 12 kW, where Ns = COP/2.5 with the COP measured at 6°C wet-bulb outdoor and 20°C indoor temperature under EN 14511; by derogation from the A+ label, an air-air heat pump with no European product label for its outdoor and indoor combination needs 160% ≤ Ns, determined under Regulation (EU) No 206/2012; a hybrid air-water heat pump needs a European package label with at least 110% seasonal space-heating efficiency for gas boiler, heat pump and control combined at every output, any solar thermal system not counted. The same annex is held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1. Form wording (guidance, not law; differs from the decree, which is the default under D-047877e9): the contractor declares that the minimum energy-efficiency requirement 'van de warmtepomp' is calculated as the COP divided by 2.5 (6°C wet-bulb outdoor, 20°C indoor, EN 14511), without limiting this to air-air heat pumps above 12 kW; under annex 1 COP/2.5 applies only there, and the form's declaration does not establish that a geothermal, air-water or label-less air-air heat pump meets its minimum. The form's 110% package-label declaration for hybrids matches the annex.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The form asks the minimum energy efficiency (Ns) for geothermal and air-water heat pumps above 70 kW thermal output (apartment buildings), and for air-air heat pumps without a European product label for the installed combination or above 12 kW; this matches the cases in which annex 1 of the 2026 decree sets a percentage instead of a product label. Regulation (EU) No 811/2013 sets labels only for space heaters and packages up to 70 kW, which fits the form asking a minimum efficiency instead above 70 kW.","evidenceIds":["e15","e16","e21","e3","e4","e5","e6","e10"]},{"text":"According to the category page (guidance), in houses and apartments energy efficiency is shown by the European product label: A++ or better for heating for a geothermal heat pump and A+ or better for an air-water or air-air heat pump; an air-air heat pump with no product label for its indoor and outdoor combination meets the minimum efficiency for non-residential buildings; the heat emission temperature of the system is at most 55°C (law: the 2026 decree, art. 2, 1°, f), held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1). The page states the labels without the output limits of annex 1 (labels apply up to 70 kW for geothermal and air-water and up to 12 kW for air-air); where they differ, annex 1 is the default.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"The ministerial decree of 25 February 2026 is in force on 1 March 2026 (art. 9); the provisions of the ministerial decree of 26 June 2025 remain applicable to premium applications made before 1 March 2026 (art. 8), which are not read for this proposition.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"Annex 1 of the 2026 decree: product label A++ (geothermal, up to 70 kW) or A+ (air-water up to 70 kW, air-air up to 12 kW); 150% (geothermal) and 123% (air-water) above 70 kW; 137% for air-air above 12 kW with Ns = COP/2.5 (6°C wet-bulb outdoor, 20°C indoor, EN 14511); 160% for air-air without a combination label; 110% package efficiency for hybrids; output limits 12 kW and 70 kW.","evidenceIds":["e3","e4","e5","e6","e7","e9","e10","e13","e14","e15","e16"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-260501 ('Attest van de aannemer over een warmtepomp'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The binding text read and leading here is the technical ministerial decree of 25 February 2026, art. 2, 1° (mvp-technical-ministerial-decree-2026, Codex version from 1 March 2026); the single-desk decree of 4 February 2022, art. 3, and the earlier decree of 26 June 2025 are not read. The extracted form text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Art. 2, 1° of the 2026 decree sets the rules for the heat pumps of Energiebesluit art. 6.4.1/1/1, first paragraph, 2° to 4°; which premium route a given application falls under depends on the applicant and the application date and was not established here.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It names Delegated Regulation (EU) No 811/2013 for heat pumps in houses and apartments and No 626/2011 for air conditioners.","Regulation (EU) No 811/2013 is archived as published (eu-space-heater-energy-labelling-regulation-811-2013; amendments and any replacement not checked): its scope (art. 1(1)) is quoted; the label classes and the package-label method in its annexes were not read, and Regulation (EU) No 626/2011 is not archived. Regulations (EU) No 813/2013 and No 206/2012, under which annex 1 determines the 150%, 123% and 160% values, and Regulation (EU) 2016/2281 (named in annex 1 for the air-air product fiche) are not archived and were not read; how a seasonal efficiency is determined under them is therefore not stated here. EN 14511 is not archived (paid standard). The same annex is also held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1.","The form states the COP/2.5 rule as a declaration for every heat pump; the category page says the seasonal efficiency is calculated as COP/2.5 and gives minimum seasonal efficiencies per type and output for non-residential buildings and for air-air heat pumps without a product label, relying on the product or package label otherwise. Both are guidance; under annex 1 of the 2026 decree an air-air heat pump without a combination label needs 160% determined under Regulation (EU) No 206/2012, and COP/2.5 applies only to air-air heat pumps above 12 kW.","Not triggered: a heat pump boiler (art. 2, 2°, own label rule) is not covered; a heat pump with an A+ (air-water up to 70 kW, air-air up to 12 kW with a combination label) or A++ (geothermal up to 70 kW) product label meets annex 1 without any COP calculation.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-15: split from lk-99bd0fe1-42a0-466c-849c-52d017d18fbd, whose non-split justification (one form) no longer held once it stated independently amendable binding conditions of the ministerial decree of 25 February 2026 with different subjects (two LR5 initial reviews, one finding it compound); this record holds the binding efficiency minima of annex 1 and the form's divergent general COP/2.5 declaration, leads with the binding decree, and adds the decree's in-force date and transition (arts. 8 and 9)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99bd0fe1-42a0-466c-849c-52d017d18fbd","evidenceIds":["e1"],"note":"Atomic successor for the efficiency minima of annex 1 and the form wording that departs from them."},{"type":"DEPENDS_ON","target":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","evidenceIds":["e1","e3"],"note":"The annex 1 minima applied as the default here are also held, with the other heat pump rules of art. 2, 1°, in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e22"],"note":"Article 9 of the Flemish ministerial decree of 25 February 2026 sets 1 March 2026 as the start of the current Mijn VerbouwPremie conditions. Applications made before that date follow the earlier text (article 8). The contractor form, and any guidance page cited, is undated and only explains the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d754906-0da6-49f9-aeff-02812bbf8afc

- inputSha256: `6a8b69bc2383a25485330c9db65b694e8e8fac82fb361e3855da664dbfd7f185`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (cited), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (context), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (context), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), mvp-technical-ministerial-decree-2026/p-d2ce736bf1a1c320abb08c75 (cited), mvp-contractor-certificate-heat-pump-residential/p-3edebdce9ebb881983cb75b4 (cited), mvp-contractor-certificate-heat-pump-residential/p-4daaeb61aa2d5006eeec9837 (cited), mvp-contractor-certificate-heat-pump-residential/p-38203f32f22fc10aa9d90864 (cited), mvp-contractor-certificate-heat-pump-residential/p-090ed91dbb140ed9acb081a2 (context), mvp-contractor-certificate-heat-pump-residential/p-b51dce9c47e1c882511a81b6 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d754906-0da6-49f9-aeff-02812bbf8afc","kind":"obligation","title":"Mijn VerbouwPremie heat pump certificate for a residential building MVP-03-260501 (official form, not law), read with the binding ministerial decree of 25 February 2026, art. 2, 1°, g) to i) (from 1 March 2026): the person who validates the quality of the installation must hold the certificate of competence of Energiebesluit art. 8.5.1, § 1, 6° (geothermal heat pump: 6° or 7°), and the file, of which the certificate filled in and signed by the contractor is part, holds that person's certification number and a declaration that the person holds the certificate, the refrigerant and, where applicable, the replacement of electric resistance heating; on the form the installing contractor gives its own RESCERT number or that and the name of the installer who carried out the check, answers the questions on refrigerant, replacement of electric heating, gas-grid connectability, sole central heating and fossil-free status, and declares that it installed the heat pump at the address, that a certified installer (possibly itself) checked it on site, that it keeps the responsibility and liability for the quality of its works and, for a hybrid air-water heat pump, that the package label shows at least 110%","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"16) het koelmiddel van de geplaatste warmtepomp."},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"},{"id":"e14","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen"},{"id":"e15","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"RESCERT-certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de"},{"id":"e16","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-3edebdce9ebb881983cb75b4","quote":"Welke koelvloeistof in de warmtepomp?"},{"id":"e17","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-3edebdce9ebb881983cb75b4","quote":"Gaat het om een vervanging van een bestaande elektrische verwarming in de volledige woning of appartement?"},{"id":"e18","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-3edebdce9ebb881983cb75b4","quote":"Is het gebouw aansluitbaar op het aardgasnet?\nDit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp."},{"id":"e19","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"Is de warmtepomp de enige centrale verwarming voor de hele premiewoning?"},{"id":"e20","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"Dit is altijd van toepassing bij een lucht-waterwarmtepomp."},{"id":"e21","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?"},{"id":"e22","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"ik de warmtepomp heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;"},{"id":"e23","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet"},{"id":"e24","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de"},{"id":"e25","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-b51dce9c47e1c882511a81b6","quote":"110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel"},{"id":"e26","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e27","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"The contractor who installed the heat pump in a house, apartment or apartment building and fills in and signs the certificate, and the person who validates the quality of the installation (the form calls this a RESCERT installer; it may be the contractor itself).","evidenceIds":["e2","e3","e4","e14","e15","e23"]},"action":{"text":"Fills in the certificate: the RESCERT certification number of the contractor itself, or that number and the name of the installer who carried out the check; the refrigerant; whether an existing electric heating of the whole dwelling or apartment is replaced; whether the building can be connected to the gas grid (not for a hybrid); whether the heat pump is the only central heating of the whole dwelling; whether the building is fully fossil-free after an air-air heat pump; and signs the declarations that it installed the heat pump at the address, that a certified installer, possibly itself, checked it on site after installation, that it and not the checking installer keeps the responsibility and liability for the quality of its works and, for a hybrid air-water heat pump, that the package label under Delegated Regulation (EU) No 811/2013 shows a minimum seasonal space-heating efficiency of 110% for gas boiler, air-water heat pump and control.","evidenceIds":["e14","e15","e16","e17","e18","e19","e21","e22","e23","e24","e25"]},"conditions":[{"text":"Law (2026 decree, art. 2, 1°, g) and h)): the person who validates the quality of an air-water, hybrid air-water or air-air heat pump installation holds a certificate of competence under Energiebesluit art. 8.5.1, § 1, 6° (installing heat pumps other than shallow geothermal systems); for a geothermal heat pump 6° or 7°. The file holds that person's certification number (i), 9)) and a declaration that the person holds the certificate (i), 15)). The form calls this person a RESCERT installer and asks the contractor's own RESCERT number or the number and name of the installer who carried out the check; reading, not stated: the RESCERT number is the certification number of the decree.","evidenceIds":["e1","e3","e4","e6","e5","e7","e14","e15"]},{"text":"Law (2026 decree, art. 2, 1°, i), 16) and 13)): the file holds the refrigerant of the heat pump and, where applicable, a declaration that the heat pump replaced the existing electric resistance heating (the decree ties this to a connection with the exclusive night tariff); the form asks the refrigerant and whether an existing electric heating of the whole dwelling or apartment is replaced, without naming the night tariff.","evidenceIds":["e8","e9","e16","e17"]},{"text":"Law (2026 decree, art. 2, 1°, a) and i), 7)): an air-water heat pump, including any integrated resistance heating for legionella protection, is the only central heating of the dwelling or building, and the file declares this. The form asks whether the heat pump is the only central heating for the whole dwelling and notes that this always applies to an air-water heat pump; the air-air cooling case is held in lk-6f2f05d8-a0e9-4d11-9334-10a67374926d.","evidenceIds":["e10","e11","e19","e20"]},{"text":"Law (2026 decree, art. 2, 1°, i), 14)): where applicable, for a geothermal, air-water or air-air heat pump, the file holds a declaration that the heat pump was installed in a building in an area without a natural-gas distribution network at the time of the works. The form asks whether the building can be connected to the gas grid ('aansluitbaar op het aardgasnet'), not to be answered for a hybrid; how this question maps onto the decree's declaration is not stated.","evidenceIds":["e12","e18"]},{"text":"The form's 110% package-label declaration for a hybrid air-water heat pump matches annex 1 of the 2026 decree (hybrid air-water: 110% ≤ Ns at every output); the other efficiency declarations are held in lk-2012e33e-179e-4109-979d-ad65cd9fa16c.","evidenceIds":["e25","e13"]}],"timing":[{"text":"The ministerial decree of 25 February 2026 is in force on 1 March 2026 (art. 9); the provisions of the ministerial decree of 26 June 2025 remain applicable to premium applications made before 1 March 2026 (art. 8), which are not read for this proposition.","evidenceIds":["e26","e27"]}],"quantities":[{"text":"Hybrid air-water heat pump: package label with a minimum seasonal space-heating efficiency of 110%.","evidenceIds":["e25","e13"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-260501 ('Attest van de aannemer over een warmtepomp'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The binding text read and leading here is the technical ministerial decree of 25 February 2026, art. 2, 1° (mvp-technical-ministerial-decree-2026, Codex version from 1 March 2026); the single-desk decree of 4 February 2022, art. 3, and the earlier decree of 26 June 2025 are not read. The extracted form text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Art. 2, 1° of the 2026 decree sets the rules for the heat pumps of Energiebesluit art. 6.4.1/1/1, first paragraph, 2° to 4°; which premium route a given application falls under depends on the applicant and the application date and was not established here.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It names Delegated Regulation (EU) No 811/2013 for heat pumps in houses and apartments and No 626/2011 for air conditioners.","The RESCERT installer list and certification scheme are not archived; the legal requirement behind it (2026 decree, art. 2, 1°, g) and h), with Energiebesluit art. 8.5.1, § 1, 6° and 7°) is archived and quoted; § 2 of that article (equivalent certificates) was not read for this proposition. Whether the certificate must be valid on the installation date is not stated in the passages. The decree's hybrid definition and the other heat pump rules of art. 2, 1°, a) to f) are held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, the validation and file data of art. 2, 1°, g) to i), 1) to 9) in lk-496e5b3c-98a7-422e-bb49-086c469c521a.","The refrigerant question offers R32, R134a, R407C, R404A, R410A, R290, R600a, R717, R744 or other; whether a refrigerant affects eligibility, and any F-gas duty (REG-156e4988), is not established here.","Kept as one record: these are the questions and declarations one actor, the installing contractor, fills in and signs on one form whose versions change together; the binding air-air cooling rule and the efficiency minima, where the form departs from the decree, are held in lk-6f2f05d8-a0e9-4d11-9334-10a67374926d and lk-2012e33e-179e-4109-979d-ad65cd9fa16c.","Not triggered: a heat pump for which no Mijn VerbouwPremie is applied for needs no such certificate; a heat pump boiler (warmtepompboiler) falls under art. 2, 2° and its own form, not this one.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-15: split from lk-99bd0fe1-42a0-466c-849c-52d017d18fbd, whose non-split justification (one form) no longer held once it stated independently amendable binding conditions of the ministerial decree of 25 February 2026 with different subjects (two LR5 initial reviews, one finding it compound); this record holds the form's own questions and declarations and the validation requirement behind the RESCERT number, leads with the binding decree, and adds the decree's in-force date and transition (arts. 8 and 9)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99bd0fe1-42a0-466c-849c-52d017d18fbd","evidenceIds":["e14"],"note":"Atomic successor for the form's own questions and declarations and the validator certificate requirement."},{"type":"IMPLEMENTS","target":"lk-496e5b3c-98a7-422e-bb49-086c469c521a","evidenceIds":["e2","e3","e5"],"note":"The form is the contractor certificate that art. 2, 1°, i) requires in the file; the validator certificate and file data items 1) to 9) are held in the target."},{"type":"IMPLEMENTS","target":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","evidenceIds":["e10","e13"],"note":"The form asks the declarations behind the heat pump rules of art. 2, 1°, a) to f) and annex 1, which are held in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e26"],"note":"Article 9 of the Flemish ministerial decree of 25 February 2026 sets 1 March 2026 as the start of the current Mijn VerbouwPremie conditions. Applications made before that date follow the earlier text (article 8). The contractor form, and any guidance page cited, is undated and only explains the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6f2f05d8-a0e9-4d11-9334-10a67374926d

- inputSha256: `f9a76c1f1d066c24220a7f82b2975375a3c62f8071c39cb72325e19b095f1769`
- dependencyDigests: `{"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1": "a4b3ff5ff2c858829969fb639e7f8e004ba3842985cf1ea239a66a2c62d098bd"}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (cited), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (context), mvp-contractor-certificate-heat-pump-residential/p-3edebdce9ebb881983cb75b4 (context), mvp-contractor-certificate-heat-pump-residential/p-4daaeb61aa2d5006eeec9837 (cited), mvp-contractor-certificate-heat-pump-residential/p-38203f32f22fc10aa9d90864 (cited), mvp-contractor-certificate-heat-pump-residential/p-b51dce9c47e1c882511a81b6 (context), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), mvp-guidance-heat-pump/p-b03c2375566a5d3c82f5fb81 (cited), mvp-guidance-heat-pump/p-fcebdeac8779e3b4ee6eb8d4 (context), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f2f05d8-a0e9-4d11-9334-10a67374926d","kind":"prohibition","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, c), d) and i), 10) and 11) (from 1 March 2026), with the heat pump certificate MVP-03-260501 (official form, not law): an air-air heat pump may not be used for active cooling, and an active cooling function must be irreversibly disabled, which can only be shown by 'reversible' being a product option not provided in the unit or by the unit not being reversible as standard (software or other temporary limits do not count); by derogation it may actively cool only if it is the sole central heating of the dwelling or building and that building is fully fossil-free on the premium application date; the file holds, where applicable, the technical sheet showing that the unit cannot actively cool or, where cooling is not irreversibly disabled, a declaration of sole central heating and no fossil fuel use; the form also lets the contractor declare that 'an option was bought and installed' that permanently prevents active cooling, a route the decree does not list (form wording; the decree is the default)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is."},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"volledig fossielvrij is op de datum van de premieaanvraag;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-64acc00a6cb6cabdeb957933","versionId":"1539776","versionStart":"2026-03-01","quote":"11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is"},{"id":"e8","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"De functie van actieve koeling wordt alleen toegestaan als de lucht-luchtwarmtepomp de enige centrale verwarming is"},{"id":"e9","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"voor het gehele gebouw en het gebouw volledig fossielvrij is."},{"id":"e10","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-4daaeb61aa2d5006eeec9837","quote":"Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?"},{"id":"e11","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,"},{"id":"e12","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"o de warmtepomp standaard niet actief kan koelen"},{"id":"e13","sourceId":"mvp-contractor-certificate-heat-pump-residential","passageId":"p-38203f32f22fc10aa9d90864","quote":"o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer"},{"id":"e14","sourceId":"mvp-guidance-heat-pump","passageId":"p-b03c2375566a5d3c82f5fb81","quote":"Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."}],"actor":{"text":"The contractor who installs an air-air heat pump for which a Mijn VerbouwPremie is applied for and signs the certificate; the application file is the applicant's.","evidenceIds":["e1","e11"]},"action":{"text":"Under the decree, does not let the air-air heat pump be used for active cooling unless the derogation applies, and gives the file the technical sheet showing the unit cannot actively cool or, where cooling is not irreversibly disabled, the declaration of sole central heating and no fossil fuel use; on the form, answers whether the unit can be used for active cooling and whether the building is fully fossil-free, and declares the cooling position.","evidenceIds":["e1","e4","e6","e7","e8","e10","e11"]},"conditions":[{"text":"Law (2026 decree, art. 2, 1°, c)): an air-air heat pump cannot be used for active cooling; if it has an active cooling function, that function must be irreversibly disabled, which can only be shown by 'reversible' being a product option not provided in the unit or by the unit not being reversible as standard; a software or other temporary limitation does not count as irreversible.","evidenceIds":["e1","e2","e3"]},{"text":"Law (2026 decree, art. 2, 1°, i), 10) and 11)): the file holds, where applicable, the technical sheet showing that the air-air heat pump cannot be used for active cooling or, for an air-air heat pump whose cooling function is not irreversibly disabled, a declaration that it is the sole central heating and that the dwelling or building uses no fossil fuels.","evidenceIds":["e6","e7"]},{"text":"Form wording (not law): the form says active cooling is allowed only if the air-air heat pump is the sole central heating for the whole building and the building is fully fossil-free, and has the contractor declare, if the heat pump is not the sole central heating, that it cannot actively cool by default 'or that an option was bought and installed' that permanently prevents active cooling; the category page (guidance) says the cooling function must then be irreversibly disabled. The 'option bought and installed' route is not among the decree's two ways of proof; where they differ the decree is the default (D-047877e9) and the form's wording does not establish eligibility.","evidenceIds":["e8","e9","e11","e12","e13","e14"]}],"exceptions":[{"text":"Law (2026 decree, art. 2, 1°, d)): by derogation from c), the air-air heat pump may be used for active cooling only if it is the sole central heating in the dwelling or building where it is placed and that dwelling or building is fully fossil-free on the date of the premium application.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The ministerial decree of 25 February 2026 is in force on 1 March 2026 (art. 9); the provisions of the ministerial decree of 26 June 2025 remain applicable to premium applications made before 1 March 2026 (art. 8), which are not read for this proposition.","evidenceIds":["e15","e16"]}],"limitations":["Source: Mijn VerbouwPremie form MVP-03-260501 ('Attest van de aannemer over een warmtepomp'), an administrative model form of the Flemish Government archived as a PDF and extracted line by line; it is not law. The binding text read and leading here is the technical ministerial decree of 25 February 2026, art. 2, 1° (mvp-technical-ministerial-decree-2026, Codex version from 1 March 2026); the single-desk decree of 4 February 2022, art. 3, and the earlier decree of 26 June 2025 are not read. The extracted form text carries no publication or validity date; whether this form version is the one currently in use, and for which application dates, was not verified.","Art. 2, 1° of the 2026 decree sets the rules for the heat pumps of Energiebesluit art. 6.4.1/1/1, first paragraph, 2° to 4°; which premium route a given application falls under depends on the applicant and the application date and was not established here.","Follow-up 10 December 2026: the 'normen en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie' lead to the Mijn VerbouwPremie category page, archived on 10 December 2026 as mvp-guidance-heat-pump (vlaanderen.be has no page by that name). That page is guidance, not law, carries no version date and changes without notice; it is quoted here only where it confirms or adds to the form. It names Delegated Regulation (EU) No 811/2013 for heat pumps in houses and apartments and No 626/2011 for air conditioners.","The category page (guidance) also says the air-air cooling condition applies to applications from 1 March 2026 and that earlier applications only needed the heat pump to be the sole central heating; the decree of 26 June 2025, which governs those earlier applications (art. 8), was not read, so the earlier rule is not established here. The same decree rule is also held in lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1.","Not triggered: an air-water, hybrid or geothermal heat pump, or an air-air heat pump without an active cooling function; an air-air heat pump that is the sole central heating of a building fully fossil-free on the application date may actively cool. Whether a given unit is 'reversible as standard' is on its technical sheet, not in this source.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-15: split from lk-99bd0fe1-42a0-466c-849c-52d017d18fbd, whose non-split justification (one form) no longer held once it stated independently amendable binding conditions of the ministerial decree of 25 February 2026 with different subjects (two LR5 initial reviews, one finding it compound); this record holds the binding air-air active-cooling rule and the form's divergent 'option bought and installed' route, leads with the binding decree, and adds the decree's in-force date and transition (arts. 8 and 9)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-99bd0fe1-42a0-466c-849c-52d017d18fbd","evidenceIds":["e1"],"note":"Atomic successor for the air-air active-cooling rule and the form wording that departs from it."},{"type":"DEPENDS_ON","target":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","evidenceIds":["e1","e4"],"note":"The binding cooling rule applied as the default here is also held, with the other heat pump rules of art. 2, 1°, in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e15"],"note":"Article 9 of the Flemish ministerial decree of 25 February 2026 sets 1 March 2026 as the start of the current Mijn VerbouwPremie conditions. Applications made before that date follow the earlier text (article 8). The contractor form, and any guidance page cited, is undated and only explains the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08b18889-f3e9-4b81-b655-c5ba3326e51d

- inputSha256: `58515870c98efb5ff09b109d282cd0797924b81b51b81852c89e6178dc6447b2`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-dda0818effcc4db74f98263e (context), national-register-act-1983/p-a84f88bcc03e22ab6639b672 (cited), national-register-act-1983/p-bcbe3bad8953a363be502f44 (context), national-register-discrepancies-royal-decree-2008-03-19/p-b418985b614d315a77a3d2ce (context), national-register-discrepancies-royal-decree-2008-03-19/p-9965afbc5bc81ae4a0191206 (cited), national-register-discrepancies-royal-decree-2008-03-19/p-311fa63c2dedb5a1fe8b40eb (cited), national-register-discrepancies-royal-decree-2008-03-19/p-9420b08131a228d298694a30 (context), national-register-discrepancies-royal-decree-2008-03-19/p-e5c4e860638123c6b1bc0a09 (context), national-register-discrepancies-royal-decree-2008-03-19/p-0d9a6bd19e124acabbcce64e (cited), national-register-discrepancies-royal-decree-2008-03-19/p-fe1b6637c0bad16238cf7d77 (context), national-register-discrepancies-royal-decree-2008-03-19/p-59dc817dee6012c6b148b7ba (context), national-register-discrepancies-royal-decree-2008-03-19/p-d669113b0f44ea34674328a3 (cited), national-register-discrepancies-royal-decree-2008-03-19/p-3617d2d04a435745a48c85f9 (context), national-register-act-1983/p-227d6bb58d6d20f187d1817c (context), national-register-act-1983/p-9ed38778ff66b89c11200ffc (cited), national-register-act-1983/p-146563defc7993d13bba3d0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08b18889-f3e9-4b81-b655-c5ba3326e51d","kind":"obligation","title":"Anyone who finds a difference between the National Register data and the data in the population, foreigners', waiting or consular registers must report it without delay to the National Register service of the FPS Interior, by post or electronically, stating their identity, the difference and any supporting documents (National Register Act art. 4, third paragraph, third sentence; royal decree of 19 March 2008, arts. 1 and 2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"Iedereen die een verschil vaststelt tussen de gegevens van het Rijksregister en de gegevens vervat in de registers vermeld in artikel 2 dient dit onverwijld te melden."},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"<W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>"},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"van de wijze waarop de bovenvermelde melding dient te gebeuren.)"},{"id":"e4","sourceId":"national-register-discrepancies-royal-decree-2008-03-19","passageId":"p-9965afbc5bc81ae4a0191206","quote":"Ieder die een verschil vastgesteld heeft tussen de informatiegegevens van het Rijksregister van de natuurlijke personen en die van de registers bedoeld in artikel 2"},{"id":"e5","sourceId":"national-register-discrepancies-royal-decree-2008-03-19","passageId":"p-9965afbc5bc81ae4a0191206","quote":"deelt dit onverwijld mee aan het Rijksregister van de natuurlijke personen van de Federale Overheidsdienst Binnenlandse Zaken, hetzij door middel van een brief via de Post, hetzij via elektronische weg."},{"id":"e6","sourceId":"national-register-discrepancies-royal-decree-2008-03-19","passageId":"p-311fa63c2dedb5a1fe8b40eb","quote":"De mededeling aan het Rijksregister van de natuurlijke personen omvat de identiteit van de persoon die de mededeling doet, het verschil dat vastgesteld werd tussen de informatiegegevens bedoeld in artikel 1, alsmede de eventuele bewijsstukken"},{"id":"e7","sourceId":"national-register-discrepancies-royal-decree-2008-03-19","passageId":"p-0d9a6bd19e124acabbcce64e","quote":"Inwerkingtreding : 25 april 2008"},{"id":"e8","sourceId":"national-register-discrepancies-royal-decree-2008-03-19","passageId":"p-d669113b0f44ea34674328a3","quote":"de rol van het Rijksregister zich beperkt tot een rol van bemiddelende dienst voor het doorsturen van de informatiegegevens naar de gemeenten en de Federale Overheidsdienst Buitenlandse Zaken"},{"id":"e9","sourceId":"national-register-discrepancies-royal-decree-2008-03-19","passageId":"p-d669113b0f44ea34674328a3","quote":"dit koninklijk besluit genomen wordt onverminderd de toepassing van andere wettelijke en reglementaire bepalingen die bestemd zijn om de registratie van informatiegegevens die niet met de realiteit stroken, te verbeteren"},{"id":"e10","sourceId":"national-register-act-1983","passageId":"p-9ed38778ff66b89c11200ffc","quote":"(1)<W 2018-11-25/05, art. 3, 026; Inwerkingtreding : 23-12-2018>"}],"actor":{"text":"Anyone who finds a difference between the data of the National Register and the data in the registers of art. 2 ('Iedereen', 'Ieder die'); neither text limits the duty to authorities or authorised users.","evidenceIds":["e1","e4"]},"action":{"text":"Reports the difference without delay to the National Register of natural persons of the Federal Public Service Interior, by letter by post or electronically.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Royal decree of 19 March 2008, art. 2: the report contains the identity of the person reporting, the difference found and any supporting documents meant to establish the correct data.","evidenceIds":["e6"]},{"text":"The Act empowers the King to set how the report is made (art. 4, fourth paragraph); the royal decree of 19 March 2008 does so.","evidenceIds":["e3"]},{"text":"According to the Report to the King on that decree (explanatory, not a normative provision), the National Register only passes the report on to the municipalities and the FPS Foreign Affairs, which alone check the data and decide, and the decree is without prejudice to other rules for correcting data that do not match reality.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The duty was inserted by the Act of 25 April 2007, in force 18 May 2007; the royal decree setting the reporting procedure entered into force on 25 April 2008. No transitional rule was found in the passages read.","evidenceIds":["e2","e7"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-a84f88bcc03e22ab6639b672); royal decree passages p-9965afbc5bc81ae4a0191206, p-311fa63c2dedb5a1fe8b40eb, p-0d9a6bd19e124acabbcce64e and the Report to the King p-d669113b0f44ea34674328a3.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces the section sign, the degree sign and some accented letters with placeholders, so quotes stop before those characters.","Royal decree of 19 March 2008 (national-register-discrepancies-royal-decree-2008-03-19, Justel, published 15 April 2008, in force 25 April 2008); amendments to it were not checked.","The Report to the King names, as such other rules, the royal decrees of 3 April 1984 and 16 July 1992 on access and rectification, art. 6, § 3 of the Act of 19 July 1991 and art. 12 of the repealed Act of 8 December 1992; none of these was read for this record.","Neither the Act nor the decree attaches a sanction to this duty in the passages read (art. 13 of the Act names arts. 11 and 17, not art. 4). Whether a private employer without access to Register data can 'find' such a difference in the sense of art. 4 is a question of application that the texts do not answer.","For Flie: Flie does not receive Register data and does not compare it with worker-supplied data; no product behaviour depends on this record.","LR5 improvement 2026-12-16: split from the compound record lk-0071098e-ff0b-40b7-a598-2c57e0caad04, which two blind Opus initial reviews (run-lr5-opus-w8-dc41-a and -b, package lp-dc417d32e8ba20dda8fbe83b) found joined separate rules with different actors; this record states only the duty of anyone who finds a difference to report it, with the procedure of the royal decree of 19 March 2008. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0071098e-ff0b-40b7-a598-2c57e0caad04","evidenceIds":["e1"],"note":"Atomic successor: the duty of anyone who finds a difference to report it without delay (art. 4, third paragraph, third sentence) with the procedure of the royal decree of 19 March 2008, arts. 1 and 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-12-23","evidenceIds":["e10"],"note":"Article 2 of the National Register Act of 8 August 1983, which names the registers, has its current wording from 23 December 2018 (Act of 25 November 2018, article 3). The other parts of the rule date from 2007 and 2008. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d862f44-36d5-4878-8c56-414ab4c4b860

- inputSha256: `504bbed83cb3170e65da8d54043ff4f501dec74ce6f7071085be9c4a56ea79be`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-dda0818effcc4db74f98263e (context), national-register-act-1983/p-a84f88bcc03e22ab6639b672 (cited), national-register-act-1983/p-bcbe3bad8953a363be502f44 (cited), national-register-act-1983/p-9176d21afaf7cba77e6c1a2d (context), national-register-act-1983/p-3a3b8f4dc2e504570c4506ee (cited), national-register-act-1983/p-921320cb5ed6a2ab70699e85 (context), national-register-act-1983/p-d7b5c6602e47833e44800cee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d862f44-36d5-4878-8c56-414ab4c4b860","kind":"obligation","title":"The authorities keeping the population and foreigners' registers, the waiting register and the consular registers communicate the art. 3 data to the National Register of their own motion and answer for their conformity with the acts and documents they hold (National Register Act art. 4, first and second paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"De overheden die belast zijn met het houden [1 van de in artikel 2,"},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"delen de in artikel 3, eerste en tweede lid, vermelde informatiegegevens ambtshalve mede aan het Rijksregister."},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"Zij zijn verantwoordelijk voor de overeenstemming van de medegedeelde informatiegegevens met de akten en documenten die zij in hun bezit hebben."},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"(De Koning bepaalt de nadere modaliteiten inzake de mededeling van de informatiegegevens aan het Rijksregister"},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"(1)<W 2018-11-25/05, art. 7, 026; Inwerkingtreding : 23-12-2018>"},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-3a3b8f4dc2e504570c4506ee","quote":"Inwerkingtreding : 1 mei 1984"},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-bcbe3bad8953a363be502f44","quote":"De ambtenaar van de burgerlijke stand van de gemeente waar de akte van burgerlijke stand werd opgesteld registreert in het Rijksregister de informatiegegevens vermeld in artikel 3, eerste lid, en opgenomen in deze akte"},{"id":"e8","sourceId":"national-register-act-1983","passageId":"p-bcbe3bad8953a363be502f44","quote":"(1)<Ingevoegd bij W 2013-12-15/34, art. 16, 022; Inwerkingtreding : 01-01-2015>"}],"actor":{"text":"The authorities charged with keeping the registers of art. 2, § 1, 1°, 2° and 3° (the population registers and the foreigners' register, the waiting register, and the consular registers kept in the diplomatic missions and consular posts).","evidenceIds":["e1"]},"action":{"text":"Communicate the data listed in art. 3, first and second paragraphs, to the National Register of their own motion, and are responsible for the conformity of the communicated data with the acts and documents in their possession.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The King sets the detailed rules for communicating the data to the National Register (art. 4, fourth paragraph); those implementing rules were not read for this record.","evidenceIds":["e4"]}],"exceptions":[{"text":"Since 1 January 2015, art. 4bis has the civil registrar of the municipality where a civil-status act was drawn up register the art. 3, first paragraph, data contained in that act in the National Register directly; the King sets that procedure and the verification of the data by the authorities of art. 4, first paragraph.","evidenceIds":["e7","e8"]}],"timing":[{"text":"The Act entered into force on 1 May 1984 according to the Justel header; the reference to the registers of art. 2, § 1, 1°, 2° and 3° was inserted by the Act of 25 November 2018, in force 23 December 2018. No transitional rule for this paragraph was found in the passages read.","evidenceIds":["e6","e5"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-a84f88bcc03e22ab6639b672). Art. 4bis (p-bcbe3bad8953a363be502f44) and the Justel header (p-3a3b8f4dc2e504570c4506ee) are cited as context.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces the section sign, the degree sign and some accented letters with placeholders, so quotes stop before those characters.","Scope: art. 4 sits in the Act's general provisions on the National Register; the registers named are those of art. 2, § 1. Art. 2, § 2 (mentions of persons without proof of registration) and art. 2bis (the Protocol register) are not named in art. 4, first paragraph, as amended in 2018; how data on those persons reach the Register was not researched.","For Flie: none directly; this duty binds public authorities, not employers.","LR5 improvement 2026-12-16: split from the compound record lk-0071098e-ff0b-40b7-a598-2c57e0caad04, which two blind Opus initial reviews (run-lr5-opus-w8-dc41-a and -b, package lp-dc417d32e8ba20dda8fbe83b) found joined separate rules with different actors; this record states only the authorities' duty to communicate the art. 3 data and their responsibility for its conformity (art. 4, first and second paragraphs). Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0071098e-ff0b-40b7-a598-2c57e0caad04","evidenceIds":["e2"],"note":"Atomic successor: the register-keeping authorities' ex officio communication duty and responsibility for conformity (art. 4, first and second paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-12-23","evidenceIds":["e5"],"note":"The amendment note of the National Register Act of 8 August 1983 under the article relied on gives 23 December 2018 (Act of 25 November 2018). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51

- inputSha256: `e36add743f76039c581e6ab8af800875a50e5695e7409906553194c02929e5e7`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-364baf1bda95b33a450cb9f3 (context), national-register-act-1983/p-1359ec4093b414f79d061fc5 (cited), national-register-act-1983/p-8c3e391756918b03afd73c80 (cited), national-register-act-1983/p-41a4b9d26c084b5e4c38f865 (cited), national-register-act-1983/p-d1ae896c7a5dd45c283148fa (context), national-register-act-1983/p-2bea69a8507c0c88b56fc73d (cited), national-register-act-1983/p-07adfb0cbc8ecdb541d2301d (context), national-register-act-1983/p-fd629cbe6957777c57645f97 (cited), national-register-act-1983/p-436e79c4c146aa770bf01d32 (cited), national-register-act-1983/p-a81cb54316900c8187af69f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51","kind":"prohibition","title":"Apart from the other routes of the Act (consent-based change notifications under art. 5ter, art. 5bis, and the exemptions of art. 5, §§ 3 to 9), access to or communication of National Register data under art. 5, § 1 requires an authorisation of the Minister of the Interior, which may be given only to Belgian public authorities, Belgian-law institutions for tasks of general interest set by or under law, expressly authorised associations and persons, their subcontractors and listed professions (National Register Act art. 5, § 1)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"worden verleend door [2 de minister bevoegd voor Binnenlandse Zaken]2"},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"aan de Belgische openbare overheden voor de informatiegegevens die zij gemachtigd zijn te kennen uit hoofde van een wet, een decreet of een ordonnantie;"},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"aan de openbare en private instellingen van Belgisch recht voor de informatie die zij nodig hebben voor het vervullen van taken van algemeen belang die hen zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie"},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"aan de natuurlijke personen of rechtspersonen die handelen als onderaannemer van de Belgische openbare overheden en de openbare of private instellingen van Belgisch recht"},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"de eventuele onderaanneming gebeurt op verzoek, onder controle en verantwoordelijkheid van deze overheden en instellingen;"},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"aan de notarissen en de gerechtsdeurwaarders voor de informatie die zij gemachtigd zijn te kennen"},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"zijn bij de uitoefening van hun opdrachten van bestuurlijke en gerechtelijke politie vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken"},{"id":"e8","sourceId":"national-register-act-1983","passageId":"p-8c3e391756918b03afd73c80","quote":"zijn de leden van de verenigde advies- en onderzoekscommissie van de Hoge Raad voor de Justitie vrijgesteld van een voorafgaande machtiging"},{"id":"e9","sourceId":"national-register-act-1983","passageId":"p-2bea69a8507c0c88b56fc73d","quote":"gaat de minister bevoegd voor Binnenlandse Zaken na of de doeleinden waarvoor de machtiging gevraagd is, welbepaald, duidelijk omschreven en wettig zijn"},{"id":"e10","sourceId":"national-register-act-1983","passageId":"p-fd629cbe6957777c57645f97","quote":"Onverminderd artikel 5 kan een meerderjarige eveneens de toelating geven dat de diensten van het Rijksregister de wijzigingen aangebracht aan zijn/haar informatiegegevens bedoeld in artikel 3, eerste lid, 1"},{"id":"e11","sourceId":"national-register-act-1983","passageId":"p-fd629cbe6957777c57645f97","quote":"meedelen aan private en openbare instellingen van Belgisch recht."},{"id":"e12","sourceId":"national-register-act-1983","passageId":"p-436e79c4c146aa770bf01d32","quote":"(1)<Ingevoegd bij W 2018-11-25/05, art. 12, 026; Inwerkingtreding : 23-12-2018>"},{"id":"e13","sourceId":"national-register-act-1983","passageId":"p-41a4b9d26c084b5e4c38f865","quote":"De minister bevoegd voor Buitenlandse Zaken machtigt de toegang tot de gegevens met betrekking tot de personen bedoeld in artikel 2bis, overeenkomstig de voorwaarden en nadere regels bedoeld in de artikelen 5 en 15;"},{"id":"e14","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"om de mededeling te ontvangen van of om via de diensten van het Rijksregister toegang te hebben tot de door de gemeenten verzamelde en bewaarde informatie met toepassing van de wet van 19 juli 1991"},{"id":"e15","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"is de Federale Overheidsdienst Binnenlandse Zaken vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken en mag hij toegang hebben tot de informatiegegevens bedoeld in artikel 3, eerste lid, 1"},{"id":"e16","sourceId":"national-register-act-1983","passageId":"p-1359ec4093b414f79d061fc5","quote":"aan de feitelijke verenigingen en aan de natuurlijke personen, uitdrukkelijk gemachtigd door een wet, een decreet of een ordonnantie,"},{"id":"e17","sourceId":"national-register-act-1983","passageId":"p-8c3e391756918b03afd73c80","quote":"(2)<W 2018-11-25/05, art. 10, 026; Inwerkingtreding : 23-12-2018>"},{"id":"e18","sourceId":"national-register-act-1983","passageId":"p-8c3e391756918b03afd73c80","quote":"(7)<W 2026-03-23/08, art. 3, 033; Inwerkingtreding : 13-04-2026>"},{"id":"e19","sourceId":"national-register-act-1983","passageId":"p-41a4b9d26c084b5e4c38f865","quote":"(1)<W 2018-11-25/05, art. 11, 026; Inwerkingtreding : 23-12-2018>"}],"actor":{"text":"Any authority, institution or person seeking access to, or communication of, the data recorded in the National Register (art. 3).","evidenceIds":["e1"]},"action":{"text":"Obtains an authorisation from the Minister of the Interior, which under art. 5, § 1 may be granted only to the listed recipients: Belgian public authorities for data they may know under a law, decree or ordinance; Belgian-law public and private institutions for tasks of general interest entrusted by or under such a law (or recognised by the Minister); de facto associations and natural persons expressly authorised by a law, decree or ordinance for tasks of general interest; subcontractors of those bodies; notaries and bailiffs; and certain professional orders.","evidenceIds":["e1","e2","e3","e4","e6","e16"]},"conditions":[{"text":"Subcontracting happens at the request, under the control and under the responsibility of the authority or institution.","evidenceIds":["e5"]},{"text":"Before authorising, the Minister checks that the purposes are specific, clearly defined and lawful and that the data are adequate, relevant and not excessive (art. 15).","evidenceIds":["e9"]},{"text":"Under art. 5, § 2 the Minister also authorises the same recipients, for the same purposes and under the art. 15 conditions, to receive or access through the Register services information that the municipalities collect and keep under the Act of 19 July 1991 and that is not kept in the Register.","evidenceIds":["e14"]}],"exceptions":[{"text":"Police, judicial, intelligence and oversight bodies (and, from 13 April 2026, the joint advisory and investigation committee of the High Council of Justice for listed data) are exempt from prior authorisation for their legal tasks, with criminal penalties for misuse; the FPS Interior is likewise exempt for drawing up electoral lists, for the data of art. 3, first paragraph, 1°, 4° and 5° (§ 6).","evidenceIds":["e7","e8","e15"]},{"text":"Without prejudice to art. 5, an adult may consent to the Register services communicating changes to their name, main residence and death data (art. 3, first paragraph, 1°, 5° and 6°) to Belgian-law private and public institutions, under the conditions of art. 5ter, § 2 (an ongoing contract requiring successive performance, listed commercial purposes only, specific consent in the contract, a data protection officer); this route needs no art. 5 authorisation (see lk-28e6b2d8-8bfd-44c8-81a0-02700936c515).","evidenceIds":["e10","e11"]},{"text":"For the persons of art. 2bis (persons in the Protocol register), access is authorised by the Minister of Foreign Affairs under the conditions of arts. 5 and 15 (art. 5bis).","evidenceIds":["e13"]}],"timing":[{"text":"The paragraph numbering of art. 5, § 1, its point 2°/1 and §§ 2 and 3 were inserted by the Act of 25 November 2018, and arts. 5bis and 5ter by the same Act, all in force 23 December 2018; §§ 4 to 9 were added by later Acts, the last (§ 9) by the Act of 23 March 2026, in force 13 April 2026. No transitional rule was found in the passages read.","evidenceIds":["e17","e19","e12","e18"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-1359ec4093b414f79d061fc5, p-8c3e391756918b03afd73c80). Art. 15 (p-2bea69a8507c0c88b56fc73d), art. 5bis (p-41a4b9d26c084b5e4c38f865) and art. 5ter (p-fd629cbe6957777c57645f97, p-436e79c4c146aa770bf01d32) lie outside the package and are cited as context for the other routes.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces some characters with placeholders.","The exemptions for police, justice, intelligence, Committees P and I, the FPS Interior for electoral lists and the High Council of Justice (§§ 3 to 9) are institutional and were not analysed further. Art. 8 (use of the National Register number) is a separate authorisation regime not covered here.","For Flie: a private construction company acting as an employer is not listed as such in art. 5, § 1; it would need a task of general interest entrusted by or under law, or a subcontracting role for an authorised body, to obtain an art. 5 authorisation. Art. 5ter offers another, narrow route: with an adult's consent the Register may notify changes of name, main residence and death to a Belgian-law institution with which the person has an ongoing contract, but only for the listed purposes (orders and deliveries, invoicing and collection, financing files, recalls of dangerous products, disputes); personnel administration is not listed, and whether an employment contract could serve such a purpose is not answered by the text. Address or civil-status data of workers therefore come from the workers unless such a basis is established.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w8-dc41-a and -b, package lp-dc417d32e8ba20dda8fbe83b) found that the title and the Flie limitation overstated art. 5 as the only route to Register data. The title is now limited to the art. 5, § 1 authorisation route; art. 5ter (consent-based change notifications, record lk-28e6b2d8-8bfd-44c8-81a0-02700936c515), art. 5bis and the § 6 electoral-list exemption are stated as exceptions, § 2 (municipal data not kept in the Register) as a condition, § 1, 2°/1 is added to the action, and the Flie limitation is corrected. The review record no longer binds the new digest and is cleared.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-13","evidenceIds":["e18"],"note":"Article 5, § 9 of the National Register Act of 8 August 1983 was added from 13 April 2026 (Act of 23 March 2026, article 3), the latest start among the parts relied on. Most of the rule applied from 23 December 2018 in an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa

- inputSha256: `17b75bbafc74b70505bee09a1fee037acb5fc45a74c242a6082e0208e7d2be90`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-4ba614e5fb72acf6a03e0022 (context), national-register-act-1983/p-454c1ec471d505503a300a2e (cited), national-register-act-1983/p-f7abdda0a01e8590ba4d95d9 (context), national-register-act-1983/p-9176d21afaf7cba77e6c1a2d (context), national-register-act-1983/p-3a3b8f4dc2e504570c4506ee (cited), national-register-act-1983/p-921320cb5ed6a2ab70699e85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa","kind":"obligation","title":"An applicant for authorisation to use the National Register number specifies in its request the network connections that result from that use, and submits any change to them beforehand for the approval of the Minister of the Interior, except in cases set by royal decree or where another competent authority authorised the connection (National Register Act art. 8, § 7)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"De netwerkverbindingen die voortvloeien uit het gebruik van het Rijksregisternummer, worden specifiek vermeld in de aanvraag, ingediend om deze machtiging te krijgen"},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"teneinde de diensten van het Rijksregister de mogelijkheid te bieden het kadaster van de netwerkverbindingen te publiceren."},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"Onder netwerkverbinding wordt verstaan de automatische mededeling van persoonsgegevens aan derden via de onderlinge koppeling van informatiesystemen waarbij het Rijksregisternummer van de betrokkenen als primaire sleutel wordt gebruikt."},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"Elke wijziging van de netwerkverbindingen voortvloeiend uit het gebruik van het Rijksregisternummer moet vooraf ter goedkeuring voorgelegd worden aan de minister bevoegd voor Binnenlandse Zaken."},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"De Koning bepaalt, in een besluit vastgesteld na overleg in de Ministerraad en na advies van de Gegevensbeschermingsautoriteit, de gevallen waarin een machtiging niet vereist is."},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"Het vorige lid is niet van toepassing op netwerkverbindingen en mededelingen van persoonsgegevens waarvoor een machtiging is verleend door een andere bevoegde overheid."},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-3a3b8f4dc2e504570c4506ee","quote":"Inwerkingtreding : 1 mei 1984"},{"id":"e8","sourceId":"national-register-act-1983","passageId":"p-3a3b8f4dc2e504570c4506ee","quote":"tekstbijwerking tot 03-04-2026"},{"id":"e9","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"(1)<W 2018-11-25/05, art. 14, 026; Inwerkingtreding : 23-12-2018>"}],"actor":{"text":"A public authority, institution or person applying for, or holding, an authorisation to use the National Register number.","evidenceIds":["e1","e4"]},"action":{"text":"Specifies in the authorisation request the network connections that result from the use of the number, so that the National Register services can publish the register (kadaster) of network connections, and submits every change to those network connections beforehand for the approval of the Minister of the Interior.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"A network connection is the automatic communication of personal data to third parties through the interconnection of information systems that use the data subjects' National Register number as primary key.","evidenceIds":["e3"]}],"exceptions":[{"text":"The King determines, by decree deliberated in the Council of Ministers after the opinion of the Data Protection Authority, the cases in which an authorisation (machtiging) is not required; no such decree was read.","evidenceIds":["e5"]},{"text":"The paragraph containing the prior-approval rule and the royal-decree power does not apply to network connections and communications of personal data authorised by another competent authority.","evidenceIds":["e6"]}],"timing":[{"text":"Act in force since 1 May 1984; art. 8 as replaced by the Act of 25 November 2018 (in force 23 December 2018); archived text updated to 3 April 2026. No transitional rule for existing network connections was found in art. 8.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-454c1ec471d505503a300a2e, p-3a3b8f4dc2e504570c4506ee).","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and the 321 implementing royal decrees listed by Justel were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 8, § 7 concerns network connections resulting from the use of the number under the art. 8 authorisation regime (lk-8630eccf-8cc4-4a50-ac5b-ee316985fc48). The paragraph structure is read from the Justel extraction: the prior-approval rule and the royal-decree power form one paragraph, and the next paragraph excludes connections authorised by another competent authority. Whether 'machtiging' in the royal-decree sentence means the approval of changes or the authorisation itself, and whether a royal decree has been adopted, was not established. No art. 13 penalty is attached to § 7 in the text.","For Flie: Flie does not link information systems on the National Register number; a construction company holds no such authorisation in Flie's design.","LR5 improvement 2026-12-16: split from the compound record lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined the art. 8 authorisation rule with the network-connection duty of art. 8, § 7, the art. 10 duties and the penalty-conversion rules of the Criminal Code and the Act of 5 March 1952, partly stated as conditions; this record states the network-connection duty of art. 8, § 7, now including the prior approval of changes (second paragraph) and its exceptions, which the original omitted. Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6","evidenceIds":["e1","e3"],"note":"Atomic successor of the compound original: network-connection duty (art. 8, § 7), from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-12-23","evidenceIds":["e9"],"note":"The amendment note of the National Register Act of 8 August 1983 under the article relied on gives 23 December 2018 (Act of 25 November 2018). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b696421-3d43-44f4-8226-cc8827659bf9

- inputSha256: `16e7cc60b3b1c46a8b4339f156ceac04974a1ad2587eb8ee4fffa50fa7e71723`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-8203a9d727b8732655c06688 (context), national-register-act-1983/p-ed894a002a53462446ca02c9 (cited), national-register-act-1983/p-dd0ec064ffd6e49b0e91ee70 (context), national-register-act-1983/p-4ba614e5fb72acf6a03e0022 (context), national-register-act-1983/p-454c1ec471d505503a300a2e (cited), national-register-act-1983/p-f7abdda0a01e8590ba4d95d9 (context), national-register-act-1983/p-9176d21afaf7cba77e6c1a2d (context), national-register-act-1983/p-3a3b8f4dc2e504570c4506ee (cited), national-register-act-1983/p-921320cb5ed6a2ab70699e85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b696421-3d43-44f4-8226-cc8827659bf9","kind":"obligation","title":"To rely on an authorisation to obtain National Register data, access them or use the National Register number, a public authority or public or private institution designates a data protection officer, takes adequate security measures, notifies the officer's identity to the Minister of the Interior and keeps a permanently updated information-security plan available to the Data Protection Authority (National Register Act art. 10)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-ed894a002a53462446ca02c9","quote":"Om zich te kunnen beroepen op een machtiging om van het Rijksregister van de natuurlijke personen, de mededeling toegang te hebben tot de informatiegegevens ervan te krijgen en/of het Rijksregisternummer te gebruiken, wijst iedere openbare overheid, openbare of private instelling, al dan niet onder haar personeel,"},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-ed894a002a53462446ca02c9","quote":"een functionaris voor gegevensbescherming aan in de zin van artikel 37 van de Verordening 2016/679"},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-ed894a002a53462446ca02c9","quote":"De overheid of instelling neemt de adequate maatregelen om de veiligheid van de gegevens te garanderen en deelt de identiteit van die functionaris voor gegevensbescherming mee aan de minister bevoegd voor Binnenlandse Zaken."},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-ed894a002a53462446ca02c9","quote":"Het informatieveiligheidsplan wordt permanent bijgewerkt en ter beschikking gehouden van de Gegevensbeschermingsautoriteit."},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-ed894a002a53462446ca02c9","quote":"<W 2018-11-25/05, art. 15, 026; Inwerkingtreding : 23-12-2018>"},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"Bij machtiging tot het gebruik van het Rijksregisternummer worden de bepalingen van artikel 10 nageleefd."},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-3a3b8f4dc2e504570c4506ee","quote":"tekstbijwerking tot 03-04-2026"}],"actor":{"text":"Every public authority and every public or private institution that wants to rely on an authorisation to obtain communication of, or access to, National Register data and/or to use the National Register number.","evidenceIds":["e1","e6"]},"action":{"text":"Designates a data protection officer within the meaning of art. 37 GDPR, from its own staff or not; takes adequate measures to guarantee the security of the data; communicates the identity of that officer to the Minister of the Interior; and keeps its information-security plan permanently updated and available to the Data Protection Authority.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Art. 10 as replaced by the Act of 25 November 2018, in force 23 December 2018; archived text updated to 3 April 2026. No transitional rule for authorisations granted earlier was found in art. 10.","evidenceIds":["e5","e7"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a; art. 10 (p-ed894a002a53462446ca02c9) lies outside the package and is read in the archived text.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and the 321 implementing royal decrees listed by Justel were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Scope: art. 10 is a condition for relying on an authorisation under the National Register Act (art. 8, § 8 for the number: lk-8630eccf-8cc4-4a50-ac5b-ee316985fc48; access to the data under art. 5 is not analysed). The Act does not define the content of the information-security plan; art. 37 GDPR (archived) was not analysed for whether the officer designated here must also meet the GDPR's own designation duties. No art. 13 penalty is attached to art. 10 in the text.","For Flie: these are duties of an authorised body; Flie's design gives a construction company no National Register authorisation and does not record one.","LR5 improvement 2026-12-16: split from the compound record lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined the art. 8 authorisation rule with the network-connection duty of art. 8, § 7, the art. 10 duties and the penalty-conversion rules of the Criminal Code and the Act of 5 March 1952, partly stated as conditions; this record states the art. 10 duties in full (data protection officer, security measures, notification to the Minister and the information-security plan), of which the original stated only the officer. Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6","evidenceIds":["e6"],"note":"Atomic successor of the compound original: duties of art. 10 for relying on an authorisation, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-12-23","evidenceIds":["e5"],"note":"The amendment note of the National Register Act of 8 August 1983 under the article relied on gives 23 December 2018 (Act of 25 November 2018). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8853bc0c-2501-434c-a01f-bb22eb503ae5

- inputSha256: `5062722a6973843ee825d8757a19cfe543e3278276908be54d686edc789289fe`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-07adfb0cbc8ecdb541d2301d (context), national-register-act-1983/p-ce1355a24533d02d32d6dba5 (cited), national-register-act-1983/p-002d0511596aa1b6b006c170 (context), national-register-act-1983/p-941ec1f47b1e649351559737 (context), national-register-act-1983/p-8200ecbf54e386a0e95771fe (cited), national-register-act-1983/p-d1ae896c7a5dd45c283148fa (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8853bc0c-2501-434c-a01f-bb22eb503ae5","kind":"obligation","title":"Every authorised user of National Register data keeps a certified consultation register (user or system, data, read or change, date and time, purpose) for at least 10 years, available to the supervisory authority (National Register Act art. 17)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"moet de uitgevoerde consultaties kunnen verantwoorden, ongeacht of die uitgevoerd zijn door een individuele gebruiker of door een automatisch informaticasysteem."},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"Daartoe houdt elke gebruiker een consultatieregister bij teneinde de traceerbaarheid van de consultaties te verzekeren."},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"Dit register vermeldt de identificatie van de individuele gebruiker of van het proces of systeem dat toegang tot de gegevens heeft gehad, de gegevens die geraadpleegd werden, de wijze waarop ze geraadpleegd werden, met name voor lezing of voor wijziging, de datum en het uur van de consultatie, alsook het doeleinde"},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"Het consultatieregister wordt minstens 10 jaar bewaard vanaf de datum van de consultatie. Het wordt tevens gecertificeerd."},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"Het consultatieregister wordt ter beschikking gehouden van de [5 bevoegde toezichthoudende autoriteit]5."},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"(4)<W 2024-05-16/87, art. 4, 032; Inwerkingtreding : 09-09-2024>"},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-8200ecbf54e386a0e95771fe","quote":"de bepalingen van artikel 11 en van artikel 17 overtreedt."},{"id":"e8","sourceId":"national-register-act-1983","passageId":"p-ce1355a24533d02d32d6dba5","quote":"(1)<Ingevoegd bij W 2018-11-25/05, art. 20, 026; Inwerkingtreding : 23-12-2018>"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Every public authority or public or private institution authorised to access National Register data, including all bodies of art. 5.","evidenceIds":["e1"]},"action":{"text":"Can justify every consultation, whether by an individual user or an automated system, and keeps a consultation register to ensure traceability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The register states the user, process or system that accessed the data, the data consulted, whether for reading or changing, the date and time and the purpose.","evidenceIds":["e3"]},{"text":"The register is certified and kept available to the competent supervisory authority.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Kept for at least 10 years from the date of the consultation.","evidenceIds":["e4"]},{"text":"First paragraph in its current wording since 9 September 2024.","evidenceIds":["e6"]},{"text":"Art. 17 was inserted by the Act of 25 November 2018, in force 23 December 2018.","evidenceIds":["e8"]}],"quantities":[{"text":"At least 10 years; breach punishable under art. 13.","evidenceIds":["e4","e7"]},{"text":"The art. 13 fine amounts are nominal: under art. 78, § 1 of the Criminal Code of 29 February 2024 (in force 1 September 2026) the fine of a special law that sets no penalty level is multiplied by 8 for facts from the Code's entry into force; for earlier facts the surcharges applicable at the time of the facts apply.","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-ce1355a24533d02d32d6dba5). Art. 13 (p-8200ecbf54e386a0e95771fe) lies outside the package and is cited as context.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces some characters with placeholders.","9 December 2026, archived texts: the insertion date of art. 17 was added from the amendment note. What 'gecertificeerd' (certified) requires is not defined in the Act as archived; the source register (docs/legal-sources.md, entry national-register-discrepancies-royal-decree-2008-03-19) records that Justel's list of the Act's 321 implementing decrees, consulted on 9 December 2026, names none on the certified consultation register, so no implementing text was found and the point stays open. Art. 78 of the Criminal Code of 29 February 2024 was read for the art. 13 penalty; the conversion of its prison term and the relation to the surcharges of the Act of 5 March 1952 are open, see lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6.","For Flie: relevant only if a company connected Flie to Register data under an authorisation, which Flie does not do; it shows the level of access logging expected for official identity data.","9 December 2026, later saved texts: the explanatory memorandum of the bill behind the Act of 16 March 2026 (chamber-doc-56-1373-001-social-penal-code-bill, parliamentary document, not law) was read on the relation between the surcharges of the Act of 5 March 1952 and the multiplication by 8. It gives a second reading of the art. 13 fine for facts from 1 September 2026: multiplied by 10 (EUR 20,000 to 400,000) instead of by 8 (EUR 16,000 to 320,000), both being Fable's arithmetic and neither chosen. The quotes and both readings are in lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6. The conversion of the prison term stays open.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","10 December 2026, conflict row 49: the value Flie records is the one of the legal instruments, a multiplication by 8. Art. 1, third paragraph, of the Act of 5 March 1952 sends special laws without a penalty level to art. 78, § 1, second paragraph, of the Criminal Code (criminal-surcharges-act-1952-03-05), and art. 78 reads 'vermenigvuldigd met 8' (criminal-code-book-1-introduction-act-2024-02-29; Justel's page retrieved again on 10 December 2026 was byte-identical, text updated to 2 April 2026). The Act of 3 March 2026 harmonising the Justice legislation with the Criminal Code (I) (criminal-code-harmonisation-act-i-2026-03-03) amends neither art. 78 nor the National Register Act. The multiplication by 10 in the explanatory memorandum and the Council of State's advice is a parliamentary reading, not law; it stays recorded as such. An amendment Justel had not yet processed would not show."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e12"],"note":"The Act introducing Book 1 of the new Criminal Code of 29 February 2024 applies from 1 September 2026 and fixes the current multiplier for the fine. The date concerns only the amount of the fine; the duty itself in article 17 of the National Register Act is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c84eba02-7a88-47ab-9628-d8678885c5e0

- inputSha256: `09946911f9f5911e7cf8076f65cb6f6b9bae0120ca223d17a1daa87e741479de`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-941ec1f47b1e649351559737 (context), national-register-act-1983/p-8200ecbf54e386a0e95771fe (cited), national-register-act-1983/p-d1ae896c7a5dd45c283148fa (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c84eba02-7a88-47ab-9628-d8678885c5e0","kind":"financial","title":"For facts from 1 September 2026, the minimum and maximum of the fine of National Register Act art. 13 (EUR 2,000 to 40,000), a special law without penalty level, are multiplied by 8 under Criminal Code art. 78, § 1, second paragraph; for earlier facts the fine is increased by the surcharges in force at the time of the facts (Act of 5 March 1952 art. 1)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-8200ecbf54e386a0e95771fe","quote":"Met een gevangenisstraf van zes maanden tot tien jaar en met een geldboete van tweeduizend euro tot veertigduizend euro"},{"id":"e2","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e3","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, "},{"id":"e4","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e5","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;"},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6"},{"id":"e13","sourceId":"national-register-act-1983","passageId":"p-8200ecbf54e386a0e95771fe","quote":"Als er verzachtende omstandigheden bestaan, worden de gevangenisstraffen en de geldboeten respectievelijk verminderd."}],"actor":{"text":"The criminal court imposing the fine of art. 13 of the National Register Act (unauthorised communication or use of National Register data, use of the number for unauthorised purposes, breach of arts. 11 and 17).","evidenceIds":["e1","e5"]},"action":{"text":"Reads the fine of EUR 2,000 to 40,000 of art. 13 as a fine whose minimum and maximum are those amounts multiplied by 8; for facts dating from before the Criminal Code's entry into force, it increases the amount by the surcharges (opdecimes) of art. 1 of the Act of 5 March 1952 applicable at the time of the facts.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"Art. 13 does not describe its main penalty as a level 1 to 8 penalty, and art. 1, third paragraph of the Act of 5 March 1952 (in the wording in force from 1 September 2026) sends special laws that set no penalty level to art. 78, § 1, second paragraph of the Criminal Code. Art. 1, first paragraph of that Act separately increases fines pronounced under the Criminal Code and special laws by 2.5 opdecimes; whether these apply on top of the multiplication is the subject of conflict row 49, recorded in the limitations.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Within the level obtained by the conversion, the court imposes no heavier penalty than the special law provides (art. 78, § 6).","evidenceIds":["e11"]}],"exceptions":[{"text":"Art. 78, § 5 excludes mitigating circumstances for offences punished by a penalty of § 1, first paragraph, 6° to 9°, unless the special law declares art. 85 of the 1867 Criminal Code applicable; art. 13, last paragraph, provides for reduction where there are mitigating circumstances. Whether § 5 applies depends on the level to which art. 13's prison term converts, which is open (see limitations).","evidenceIds":["e12","e13"]}],"timing":[{"text":"The Criminal Code of 29 February 2024 entered into force on 1 September 2026 (art. 38 of the Act introducing Book I, as amended); the multiplication applies to facts from that date, and earlier facts keep the surcharges applicable at the time of the facts (art. 78, § 1, second paragraph).","evidenceIds":["e8","e6","e7"]}],"quantities":[{"text":"Art. 13 fine: EUR 2,000 to 40,000; multiplied by 8 for facts from 1 September 2026: EUR 16,000 to 320,000 (arithmetic on the quoted rule, not an amount stated in a saved text).","evidenceIds":["e1","e6"]},{"text":"Art. 13 prison term: six months to ten years of 'gevangenisstraf'. Art. 78, § 1 gives level 3 for a maximum of more than three and up to five years of 'gevangenisstraf' (6°) and for a maximum of five to ten years of 'opsluiting of hechtenis' (5°); ten years of 'gevangenisstraf' is not named, so the level is unknown.","evidenceIds":["e1","e9","e10"]}],"limitations":["Context: art. 13 of the National Register Act (p-8200ecbf54e386a0e95771fe), art. 1 of the Act of 5 March 1952 (criminal-surcharges-act-1952-03-05, Justel text to 1 April 2026 with the amendment in force from 1 September 2026), and arts. 38 and 78 of the Act of 29 February 2024 introducing Book I of the Criminal Code (criminal-code-book-1-introduction-act-2024-02-29, Justel text updated to 2 April 2026). Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and the 321 implementing royal decrees listed by Justel were not checked. The extraction replaces some characters with placeholders, so quotes stop before them.","Open point: the level to which art. 13's prison term of six months to ten years of 'gevangenisstraf' converts. Art. 78, § 1 names more than three and up to five years of 'gevangenisstraf' (6°, level 3, e9) and five to ten years of 'opsluiting of hechtenis' (5°, level 3, e10), but not ten years of 'gevangenisstraf'. The answer also decides whether art. 78, § 3 (attempt) and § 5 (no mitigating circumstances) apply. Art. 2 of the Criminal Code (non-retroactivity and the milder law) was not analysed.","Conflict row 49 (docs/open-questions-details.md), closed on 10 December 2026: the value Flie records is the one of the legal instruments, a multiplication by 8. Parliamentary reading, not law: the explanatory memorandum of the bill behind the Act of 16 March 2026 (chamber-doc-56-1373-001-social-penal-code-bill, SECONDARY, passages p-12fe0c0cad775cd933962218, p-4a3f44fd6f7f1fbea0451fbd and p-8b2b9918da3c6d18f783084c) says fines of special laws not yet adapted to the Code are in effect increased by ninety opdecimes, a multiplication by 10 (EUR 20,000 to 400,000, arithmetic), and the Council of State's advice in the same document recommended amending art. 78 to a multiplication by ten. The consolidated art. 78 saved here still reads 'vermenigvuldigd met 8'; the Act of 3 March 2026 harmonising Justice legislation (I) amends neither art. 78 nor the National Register Act. The memorandum gives 8 April 2026 as the Code's entry into force; the saved consolidated texts give 1 September 2026, the date used here. The Act of 16 March 2026 (numac 2026002190) and the Act of 19 December 2025 are not saved as separate texts. An amendment Justel had not yet processed would not show.","The same conversion applies to the other art. 13 offences, recorded in lk-8853bc0c-2501-434c-a01f-bb22eb503ae5 and lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2.","LR5 improvement 2026-12-16: split from the compound record lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6, which the blind Opus initial reviews of package lp-3adbfc5d3695983aaa7c467a (run-lr5-opus-w8-3adb-a and -b) found joined the art. 8 authorisation rule with the network-connection duty of art. 8, § 7, the art. 10 duties and the penalty-conversion rules of the Criminal Code and the Act of 5 March 1952, partly stated as conditions; this record states the conversion of the art. 13 fine under art. 78 of the Criminal Code and art. 1 of the Act of 5 March 1952, with the parliamentary readings moved to the limitations and art. 78, §§ 5 and 6 and art. 13, last paragraph added. Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6","evidenceIds":["e6"],"note":"Atomic successor of the compound original: conversion of the art. 13 fine (Criminal Code art. 78; Act of 5 March 1952 art. 1), from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e8","e4"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2

- inputSha256: `2dbe63c24f68cea52b41ef1729c54423a257cbb11a726c7c00a9c53d78a6caab`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-ed894a002a53462446ca02c9 (context), national-register-act-1983/p-dd0ec064ffd6e49b0e91ee70 (cited), national-register-act-1983/p-941ec1f47b1e649351559737 (context), national-register-act-1983/p-8200ecbf54e386a0e95771fe (cited), national-register-act-1983/p-d1ae896c7a5dd45c283148fa (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2","kind":"obligation","title":"Persons who collect, process or communicate National Register data are bound by professional secrecy and must keep the data accurate and secure and check the lawfulness of programs and communications (National Register Act art. 11)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-dd0ec064ffd6e49b0e91ee70","quote":"De personen die bij het uitoefenen van hun functies in de inzameling, de verwerking of de mededeling van de informatiegegevens bedoeld bij de artikelen 3 en 5 tussenkomen, zijn gehouden tot het beroepsgeheim."},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-dd0ec064ffd6e49b0e91ee70","quote":"de onjuiste gegevens te verbeteren en de gegevens die vervallen zijn of door onwettige of frauduleuse middelen bekomen werden, te schrappen."},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-dd0ec064ffd6e49b0e91ee70","quote":"Zij moeten alle nodige voorzorgsmaatregelen nemen ten einde de veiligheid van de opgenomen gegevens te verzekeren"},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-dd0ec064ffd6e49b0e91ee70","quote":"Zij moeten waken op de rechtmatigheid van de mededeling der gegevens."},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-dd0ec064ffd6e49b0e91ee70","quote":"alsook van de rechtmatigheid van de toepassing ervan."},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-8200ecbf54e386a0e95771fe","quote":"de bepalingen van artikel 11 en van artikel 17 overtreedt."},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-8200ecbf54e386a0e95771fe","quote":"Met gevangenisstraf van zes maanden tot tien jaar en met geldboete van tweeduizend euro tot veertigduizend euro"},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Persons who, in their functions, take part in collecting, processing or communicating the data of arts. 3 and 5.","evidenceIds":["e1"]},"action":{"text":"Keep professional secrecy, keep the data up to date, correct wrong data and delete data that are outdated or obtained unlawfully or fraudulently.","evidenceIds":["e1","e2"]},"conditions":[{"text":"They take all necessary precautions to secure the data against distortion, damage or disclosure to unauthorised persons, check that the programs used are appropriate and lawfully applied, and watch over the lawfulness of communications.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"Breach of art. 11 is punishable under art. 13 (six months to ten years of imprisonment and/or EUR 2,000 to 40,000).","evidenceIds":["e7","e6"]},{"text":"The art. 13 amounts are nominal: under art. 78, § 1 of the Criminal Code of 29 February 2024 (in force 1 September 2026) the fine of a special law that sets no penalty level is multiplied by 8 for facts from the Code's entry into force; for earlier facts the surcharges applicable at the time of the facts apply.","evidenceIds":["e8","e9","e10","e11"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-dd0ec064ffd6e49b0e91ee70). Art. 13 (p-8200ecbf54e386a0e95771fe) lies outside the package and is cited as context.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces some characters with placeholders.","Whether staff of a private company that receives Register data under an authorisation, or its software suppliers, are persons covered by art. 11 was not established.","Flie's design keeps official identifiers restricted; this proposition does not establish whether a construction company may hold or use a worker's National Register number in Flie, for example for Checkinatwork or Dimona, where another law may provide for that use.","9 December 2026, archived texts: art. 78 of the Criminal Code of 29 February 2024 was read (criminal-code-book-1-introduction-act-2024-02-29). Multiplied by 8, the art. 13 fine of EUR 2,000 to 40,000 gives EUR 16,000 to 320,000 for facts from 1 September 2026 (Fable's arithmetic, not an amount stated in a saved text). The level to which the prison term of six months to ten years converts, and how the surcharges of the Act of 5 March 1952 relate to the multiplication, are open; see lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6.","9 December 2026, later saved texts: the explanatory memorandum of the bill behind the Act of 16 March 2026 (chamber-doc-56-1373-001-social-penal-code-bill, parliamentary document, not law) was read on the relation between the surcharges of the Act of 5 March 1952 and the multiplication by 8. It gives a second reading of the art. 13 fine for facts from 1 September 2026: multiplied by 10 (EUR 20,000 to 400,000) instead of by 8 (EUR 16,000 to 320,000), both being Fable's arithmetic and neither chosen. The quotes and both readings are in lk-82df3ad6-dbea-4886-a9a6-5a00ab9a89a6. The conversion of the prison term stays open.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","10 December 2026, conflict row 49: the value Flie records is the one of the legal instruments, a multiplication by 8. Art. 1, third paragraph, of the Act of 5 March 1952 sends special laws without a penalty level to art. 78, § 1, second paragraph, of the Criminal Code (criminal-surcharges-act-1952-03-05), and art. 78 reads 'vermenigvuldigd met 8' (criminal-code-book-1-introduction-act-2024-02-29; Justel's page retrieved again on 10 December 2026 was byte-identical, text updated to 2 April 2026). The Act of 3 March 2026 harmonising the Justice legislation with the Criminal Code (I) (criminal-code-harmonisation-act-i-2026-03-03) amends neither art. 78 nor the National Register Act. The multiplication by 10 in the explanatory memorandum and the Council of State's advice is a parliamentary reading, not law; it stays recorded as such. An amendment Justel had not yet processed would not show."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11"],"note":"The Act introducing Book 1 of the new Criminal Code of 29 February 2024 applies from 1 September 2026 and fixes the current multiplier for the fine. The date concerns only the amount of the fine; the duty itself in article 11 of the National Register Act is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### late-payment-act-2002 p-459f016c239e29f1ee5d590b (context by lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532, lk-62b4f653-8713-48a5-b5ff-103346576427, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
Art. 3/1.
<Opgeheven bij W 2016-06-17/19, art. 174, 006; Inwerkingtreding : 30-06-2017>
HOOFDSTUK II. - Betalingsachterstand bij handelstransacties.
```

### late-payment-act-2002 p-3a0ba7790339a75b17d2c9fd (cited by lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
Art. 4.[1 § 1. Indien er in de overeenkomst geen datum of termijn voor betaling is vastgesteld, dient elke betaling tot vergoeding van een handelstransactie tussen ondernemingen te gebeuren binnen een termijn van dertig kalenderdagen te rekenen vanaf de dag volgend op die :
1° van de ontvangst door de schuldenaar van de factuur of een gelijkwaardig verzoek tot betaling, of
2° van de ontvangst van de goederen of diensten, indien de datum van ontvangst van de factuur of het gelijkwaardig verzoek tot betaling niet vaststaat of indien de schuldenaar de factuur of het gelijkwaardig verzoek tot betaling eerder ontvangt dan [3 de goederen of diensten.]3
3° [3 ...]3
[3 Onverminderd artikel 7, kunnen partijen een betalingstermijn overeenkomen die niet meer dan zestig kalenderdagen mag bedragen. Een beding in een overeenkomst dat voorziet in een langere betalingstermijn wordt voor niet geschreven gehouden.]3
[3 Onverminderd artikel 7, kan de Koning in afwijking van het tweede lid, na advies van de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Ondernemingen, bedoeld in artikel 2, 3°, van de wet van 24 april 2014 betreffende de organisatie van de vertegenwoordiging van de zelfstandigen en de kmo's, voor bepaalde sectoren een langere betalingstermijn dan zestig kalenderdagen toestaan.]3
[3 Indien de wet of de overeenkomst voorziet in een procedure voor aanvaarding of controle ter verificatie van de conformiteit van de goederen of diensten met de overeenkomst, maakt de termijn voor deze verificatie integraal deel uit van de betalingstermijn bedoeld in het eerste, tweede of derde lid.]3
[3 In geen geval mag de ontvangstdatum van de factuur bij contractuele overeenkomst tussen schuldenaar en schuldeiser worden vastgelegd. Uiterlijk op het moment van ontvangst van de goederen of prestatie van de diensten voorziet de schuldenaar de schuldeiser van alle informatie die nodig is om de factuur te kunnen uitreiken.]3
§ 2. Indien er in de overeenkomst geen datum of termijn voor betaling is vastgesteld, dient elke betaling tot vergoeding van een handelstransactie tussen ondernemingen en overheidsinstanties, waarbij de schuldenaar een overheidsinstantie is, te gebeuren binnen een termijn van dertig kalenderdagen te rekenen vanaf de dag volgend op die :
1° van de ontvangst door de schuldenaar van de factuur of een gelijkwaardig verzoek tot betaling, of
2° van de ontvangst van de goederen of diensten, indien de datum van ontvangst van de factuur of het gelijkwaardig verzoek tot betaling niet vaststaat of indien de schuldenaar de factuur of het gelijkwaardig verzoek tot betaling eerder ontvangt dan [3 de goederen of diensten.]3
3° [3 ...]3
In afwijking van het eerste lid kunnen partijen een langere betalingstermijn overeenkomen, voor zover dit objectief wordt gerechtvaardigd door de bijzondere aard of door bepaalde elementen van de overeenkomst; deze tussen partijen overeengekomen betalingstermijn mag niet meer dan zestig kalenderdagen bedragen.
In afwijking van het eerste lid en zonder dat partijen een langere betalingstermijn kunnen overeenkomen, bedraagt de betalingstermijn 60 kalenderdagen voor gezondheidsorganisaties die erkend worden door de in de artikelen 128, 130, 135 en 138 van de Grondwet bedoelde overheden.
In geen geval mag de ontvangstdatum van de factuur bij contractuele overeenkomst tussen schuldenaar en schuldeiser worden vastgelegd. [3 Uiterlijk op het moment van ontvangst van de goederen of prestatie van de diensten voorziet de schuldenaar de schuldeiser van alle informatie die nodig is om de factuur te kunnen uitreiken.]3
[3 Indien de wet of de overeenkomst voorziet in een procedure voor aanvaarding of controle ter verificatie van de conformiteit van de goederen of diensten met de overeenkomst, maakt de termijn voor deze verificatie integraal deel uit van de betalingstermijn bedoeld in het eerste of tweede lid.]3
§ 3. In afwijking van paragrafen 1 en 2, kunnen partijen betalingsregelingen met betaling in termijnen overeenkomen. In dergelijke gevallen worden, indien een van de afbetalingstermijnen niet op de afgesproken datum worden voldaan, de interest en de vergoeding uitsluitend berekend over de achterstallige bedragen.]1
----------
(1)<W 2013-11-22/12, art. 6, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2019-05-28/16, art. 3, 009; Inwerkingtreding : 29-04-2020>
```

### late-payment-act-2002 p-175a7fcdf75b80abb337fa7e (cited by lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
(3)<W 2021-08-14/12, art. 2, 010; Inwerkingtreding : 01-02-2022>
```

### late-payment-act-2002 p-53ed2f28727a4e02fc03e096 (cited by lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532, lk-62b4f653-8713-48a5-b5ff-103346576427)

```text
Art. 2.Voor de toepassing van deze wet wordt verstaan onder :
1. [1 " handelstransactie " : een transactie tussen ondernemingen of tussen ondernemingen en overheidsinstanties die leidt tot het leveren van goederen, het verrichten van diensten of het ontwerp en de uitvoering van openbare werken en bouw- en civieltechnische werken tegen vergoeding;]1
2. " onderneming " : elke organisatie [1 , met uitsluiting van overheidsinstanties,]1 die handelt in het kader van haar zelfstandige economische of beroepsmatige activiteit, ook wanneer deze door slechts één persoon wordt uitgeoefend;
3. [1 " overheidsinstantie " : elke aanbestedende dienst, zoals omschreven in artikel 2, lid 1, onder a), van Richtlijn 2004/17/EG en in artikel 1, lid 9, van Richtlijn 2004/18/EG, ongeacht het voorwerp of de waarde van de opdracht;]1
4. [1 " referentie-interestvoet " : de interestvoet die door de Europese Centrale Bank wordt toegepast voor haar meest recente basisherfinancieringstransactie en die, ingeval de betrokken transactie wordt uitgevoerd door middel van een vaste-rentetender, voor de eerste helft van het desbetreffende jaar de interestvoet is die op 1 januari van dat jaar geldt en die voor de tweede helft van het desbetreffende jaar de interestvoet is die op 1 juli van dat jaar geldt.]1 Ingeval de betrokken transactie wordt uitgevoerd door middel van een variabele-rentetender is de referentie-interestvoet de uit deze tender voortvloeiende marginale interestvoet, zowel bij toewijzingen op basis van een enkelvoudige rentevoet, als bij toewijzing op basis van een meervoudige rentevoet;
5. " beroepsregulerende overheid " : de beroepsorde die of het beroepsinstituut dat krachtens de wet bevoegd is om de beroepsactiviteit van een bepaald vrij beroep te reguleren;
[1 6. " verschuldigd bedrag " : de hoofdsom die binnen de contractuele of wettelijke betalingstermijn had moeten voldaan, inclusief toepasselijke belastingen, rechten, heffingen of kosten als vermeld in de factuur of in een gelijkwaardig verzoek tot betaling;]1
[2 7. "kmo": een onderneming die op het ogenblik van het sluiten van een handelstransactie valt binnen de criteria vastgesteld in artikel 1:24, § 1, van het Wetboek van vennootschappen en verenigingen.]2
----------
(1)<W 2013-11-22/12, art. 3, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2019-05-28/16, art. 2, 009; Inwerkingtreding : 29-04-2020>
```

### late-payment-act-2002 p-148f58227d739272327ee82c (cited by lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532, lk-62b4f653-8713-48a5-b5ff-103346576427)

```text
Art. 3.Deze wet is van toepassing op alle betalingen tot vergoeding van handelstransacties.
Zij doet geen afbreuk aan de bijzondere regels inzake insolventieprocedures en in het bijzonder aan de bepalingen van [4 het Boek XX van het Wetboek van economisch recht]4 en van de titel IV " Collectieve schuldenregeling " van het vijfde deel van het Gerechtelijk Wetboek.
[2 Zij is eveneens van toepassing op handelstransacties tussen ondernemingen en overheidsinstanties, waarbij de schuldenaar een overheidsinstantie is, als bedoeld in artikel 4, § 2 [3 , onder voorbehoud van de regelgeving inzake overheidsopdrachten en concessies op het vlak van de verificatie- en betalingsregels zoals vervat in de algemene uitvoeringsregels]3.]2
----------
(1)<KB 2010-12-19/15, art. 38, 002; Inwerkingtreding : 03-02-2011>
(2)<W 2013-11-22/12, art. 4, 004; Inwerkingtreding : 16-03-2013>
(3)<W 2016-06-17/19, art. 173, 006; Inwerkingtreding : 30-06-2017>
(4)<KB 2022-04-18/12, art. 18, 011; Inwerkingtreding : 11-06-2022>
```

### late-payment-act-2002 p-a3d6c5b09a9a1194818be622 (context by lk-4a49a5a7-bc21-4a92-a94c-a9a058b22532, lk-9ebff15a-9e97-40cf-922b-cd295e29cf96, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
Art. 5.[1 [2 Indien de schuldeiser zijn contractuele en wettelijke verplichtingen heeft vervuld en het verschuldigde bedrag niet op tijd heeft ontvangen, wordt het openstaande bedrag vanaf de daarop volgende dag van rechtswege en zonder ingebrekestelling verhoogd met een intrest, behalve indien de schuldenaar bewijst dat hij niet verantwoordelijk is voor de vertraging.]2 Indien de partijen niet anders zijn overeengekomen met inachtneming van artikel 7, is deze interest de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten en afgerond tot het hogere halve procentpunt. Indien het handelstransacties betreft tussen ondernemingen en overheidsinstanties, waarbij de schuldenaar een overheidsinstantie is, is deze interest de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten en afgerond tot het hogere halve procentpunt, ongeacht enige andersluidende overeenkomst tussen de partijen.]1
De Minister van Financiën zal de aldus bepaalde interestvoet, alsmede iedere wijziging van deze interestvoet, via een bericht in het Belgisch Staatsblad meedelen.
----------
(1)<W 2013-11-22/12, art. 7, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2021-08-14/12, art. 3, 010; Inwerkingtreding : 01-02-2022>
```

### late-payment-act-2002 p-5a4dea06820a583a0eb35e10 (context by lk-62b4f653-8713-48a5-b5ff-103346576427)

```text
Artikel 1.Deze wet regelt een aangelegenheid als bedoeld in artikel 78 van de Grondwet.
[1 Zij zet Richtlijn 2011/7/EU van het Europees Parlement en de Raad van 16 februari 2011 betreffende bestrijding van betalingsachterstand bij handelstransacties om.]1
----------
(1)<W 2013-11-22/12, art. 2, 004; Inwerkingtreding : 16-03-2013>
```

### late-payment-act-2002 p-9e11a9af1062a0b84ab1bab6 (cited by lk-9ebff15a-9e97-40cf-922b-cd295e29cf96, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
Art. 6.[1 [2 Als er verwijlintrest overeenkomstig de bepalingen van deze wet verschuldigd is, wordt het openstaande bedrag van rechtswege en zonder ingebrekestelling verhoogd met een forfaitaire vergoeding van 40 euro voor de invorderingskosten van de schuldeiser.]2
Bovenop dit forfaitaire bedrag heeft de schuldeiser recht op een redelijke schadeloosstelling voor alle andere invorderingskosten welke dat vaste bedrag te boven gaan en die ontstaan zijn door de laattijdige betaling, hierin begrepen de rechtsplegingvergoeding overeenkomstig de bepalingen van het Gerechtelijk Wetboek.]1
----------
(1)<W 2013-11-22/12, art. 8, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2021-08-14/12, art. 4, 010; Inwerkingtreding : 01-02-2022>
```

### late-payment-act-2002 p-3fdf329e8d0269e8a3b7b0b2 (cited by lk-9ebff15a-9e97-40cf-922b-cd295e29cf96, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
Art. 7.Contractuele bedingen die afwijken van de bepalingen van dit hoofdstuk worden door de rechter, op verzoek van de schuldeiser, herzien indien zij, alle omstandigheden in aanmerking genomen, met inbegrip van de goede handelspraktijken en de aard van het produkt of de dienst, een kennelijke onbillijkheid jegens de schuldeiser behelzen, met dien verstande dat de door de rechter bepaalde billijke voorwaarden aan de schuldeiser niet meer rechten kunnen verlenen dan deze waarover hij krachtens de bepalingen van dit hoofdstuk zou beschikken.
Bij de beoordeling van het kennelijke onbillijk karakter in de zin van het vorige lid zal de rechter onder meer nagaan [1 of het contractueel beding een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen ten nadele van de schuldeiser en]1 of de schuldenaar objectieve redenen heeft om af te wijken van de bepalingen van dit hoofdstuk.
[1 Voor de toepassing van het eerste lid worden contractuele bedingen of praktijken die de betaling van interest voor betalingsachterstand uitsluiten, als kennelijk onbillijk beschouwd.
Voor de toepassing van het eerste lid worden contractuele bedingen of praktijken die een vergoeding van invorderingskosten als bedoeld in artikel 6 uitsluiten, vermoed kennelijk onbillijk te zijn.]1
Ieder beding dat strijdig is met de bepalingen van dit artikel wordt voor niet-geschreven gehouden.
----------
(1)<W 2013-11-22/12, art. 9, 004; Inwerkingtreding : 16-03-2013>
HOOFDSTUK III. - Vordering tot staking.
```

### late-payment-act-2002 p-1912915b20b445aedaa71c88 (context by lk-9ebff15a-9e97-40cf-922b-cd295e29cf96, lk-d204e068-3004-4c49-8c0a-f7f94bdce068)

```text
Art. 8.De voorzitter van de rechtbank van eerste aanleg of, indien de vordering wordt ingesteld tegen [2 ondernemingen als bedoeld in artikel 573, eerste lid, 1°, van het Gerechtelijk Wetboek]2 of hun beroepsverenigingen of interprofessionele verenigingen, de voorzitter van de [3 ondernemingsrechtbank]3, stelt het bestaan vast en beveelt de staking van het gebruik van contractuele bedingen [1 of praktijken]1 die een kennelijke onbillijkheid behelzen in de zin van artikel 7.
----------
(1)<W 2013-11-22/12, art. 10, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2014-03-26/33, art. 10, 005; Inwerkingtreding : 01-07-2014>
(3)<W 2018-04-15/14, art. 252, 008; Inwerkingtreding : 01-11-2018>
```

### late-payment-act-2002 p-1e185db49cfcffcaf6568d65 (context by lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d)

```text
Art. 13. Artikel 589 van het Gerechtelijk Wetboek, gewijzigd bij de wetten van 11 april 1999, wordt aangevuld met de volgende bepaling :
" 7° bedoeld in artikel 8 van de wet van 2 augustus 2002 betreffende de bestrijding van de betalingsachterstand bij handelstransacties die worden ingesteld tegen handelaars of hun beroepsverenigingen of interprofessionele verenigingen. "
```

### late-payment-act-2002 p-31e3ee6f6a317c92cd0b10cc (cited by lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d)

```text
Art. 14.Deze wet is van toepassing op betalingen in uitvoering van overeenkomsten gesloten, vernieuwd of verlengd [1 vanaf 16 maart 2013]1.
Ze is in elk geval van toepassing op betalingen in uitvoering van lopende overeenkomsten twee jaar [1 te rekenen vanaf 16 maart 2013]1.
----------
(1)<W 2013-11-22/12, art. 12, 004; Inwerkingtreding : 16-03-2013>
```

### late-payment-act-2002 p-4945a2ac136cef35fe4c677a (context by lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d)

```text
Art. 15. Deze wet treedt in werking de dag waarop zij in het Belgisch Staatsblad wordt bekendgemaakt.
```

### late-payment-act-2002 p-c86cfbf4b07d9e5a9e5b2f37 (context by lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d)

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
Dossiernummer : 2002080232
Naar boven
Naar boven
```

### late-payment-act-2002 p-152eba181643fa85e718e2d7 (cited by lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d)

```text
Titel
2002009716
2 AUGUSTUS 2002. - Wet betreffende de bestrijding van de betalingsachterstand bij handelstransacties. (NOTA : Raadpleging van vroegere versies vanaf 07-08-2002 en tekstbijwerking tot 01-06-2022)
Bron: Justitie
Publicatie: 7 augustus 2002
Nummer: 2002009716
bladzijde: 34281
Dossiernummer: 2002-08-02/32
Inwerkingtreding : 7 augustus 2002
10 gearchiveerde versies
25 uitvoeringbesluiten
```

### late-payment-act-2002 p-c9ce8aaea1e3e9644c701edd (context by lk-aed5c6e7-6d0e-41a5-9013-99d84a472d3d)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen.
```

### limosa-rsz-instructions-belgian-client p-6a3eb47bda410e62fa685d9e (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### limosa-rsz-instructions-belgian-client p-c902560a335b7780f859e945 (cited by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Verplichtingen van de Belgische klant
De Belgische klant moet voorafgaand aan de rechtstreekse of in onderaanneming uitgevoerde tewerkstelling van de werknemers nagaan of voor laatstgenoemden wel degelijk en melding is verricht. Dit kan aan de hand van het opvragen van het meldingbewijs L-1. Indien dit attest niet kan voorgelegd worden, zal de Belgische klant (of zijn mandataris) de RSZ hiervan op de hoogte moeten brengen via een melding « ontbreken van het formulier L-1 ».
De Belgische klant is degene bij wie 'de "eindgebruiker") of voor wie (de " opdrachtgever") de werkzaamheden van de gedetacheerde werknemer plaatsvinden.
Deze melding "ontbreken van formulier L-1" kan gebeuren via de portaalsite van de sociale zekerheid onderdeel Limosa.
De melder ontvangt onmiddelijk een ontvangstbewijs.
Deze LIMOSA-melding "ontbreken van formulier L-1 " is een wettelijke verplichting. Bij niet-naleving ervan voorziet de wet in strafrechtelijke en administratieve sancties. Het verrichten van deze melding bevrijdt de Belgische klant van zijn aansprakelijkheid inzake de meldingsplicht.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### limosa-rsz-instructions-belgian-client p-c0c8fa771e742de80797eabf (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### programme-act-2006-12-27 p-551e07b5f5dfff13ca796013 (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Art. 140. De Koning bepaalt de groepen gegevens die in de voorafgaande melding zoals bedoeld in artikel 139 moeten worden opgenomen.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
Onderafdeling 2. - Verplichtingen van de eindgebruikers of opdrachtgevers.
```

### programme-act-2006-12-27 p-53f4d577d01610752fb647a8 (cited by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Art. 141.Iedere persoon bij wie of voor wie door personen bedoeld in artikel 137, 2� [1 ...]1, rechtstreeks of via onderaanneming werkzaamheden verricht worden, moet via elektronische weg, voorafgaand aan het begin van de tewerkstelling van deze personen, de identiteitsgegevens van deze personen die niet in de mogelijkheid zijn het ontvangstbewijs afgeleverd overeenkomstig artikel 139, vierde lid van dit hoofdstuk, voor te leggen, melden aan de Rijksdienst voor Sociale Zekerheid, volgens de modaliteiten bepaald door de Koning.
Zodra de melding bedoeld in het vorige lid is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de voornoemde wet van 24 februari 2003.
De Koning bepaalt de modaliteiten en de groepen gegevens die moeten voorkomen in deze melding.
De Rijksdienst voor Sociale Zekerheid bepaalt de inhoud van deze groepen gegevens.
De Koning kan de personen aanduiden die vrijgesteld zijn van deze verplichting.
----------
(1)<W 2013-11-11/03, art. 5, 017; Inwerkingtreding : 01-07-2013>
Onderafdeling 3. - Wijzigende en schorsende bepalingen.
Onderonderafdeling 1. - Wijziging van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen.
```

### programme-act-2006-12-27 p-e7119f362778e61cd9ccc021 (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Art. 142. Artikel 8 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in Belgi� werknemers ter beschikking stellen, wordt vervangen als volgt :
" Art. 8. - De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven. ".
Onderonderafdeling 2. - Wijziging van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten
```

### limosa-royal-decree-2007-03-20 p-33a20ccffeca2ab946a4ff73 (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Art. 7.De melding bedoeld in artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 bevat de volgende gegevens :
1° Identificatiegegevens van de aangever. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
2° Identificatiegegevens met betrekking tot de gedetacheerde werknemer of zelfstandige [1 ...]1. In het geval dat deze reeds beschikt over een identificatienummer van het Rijksregister of Identificatienummer van de Kruispuntbank bedoeld in artikel 8 van voornoemde wet van 15 januari 1990, volstaat dit nummer.
3° Identificatiegegevens met betrekking tot de werkgever van de gedetacheerde werknemer [1 ...]. [1 In het geval dat deze reeds beschikt]1 over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer.
----------
(1)<KB 2013-12-20/13, art. 3, 004; Inwerkingtreding : 01-07-2013>
```

### limosa-royal-decree-2007-03-20 p-13461db86d1b0f1c0c8a5cf2 (cited by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Art. 8. Zijn vrijgesteld van de verplichting opgelegd door artikelen 141 en 155 van voornoemde programmawet van 27 december 2006 om via elektronische weg aan de bevoegde instelling de hierbij bedoelde werknemers of zelfstandigen te melden :
- elke natuurlijke persoon, indien de tewerkstelling van de gedetacheerde werknemers of zelfstandigen bedoeld in artikel 141 of 155 van voornoemde programmawet van 27 december 2006 voor strikt private doeleinden geschiedt.
```

### limosa-royal-decree-2007-03-20 p-3ce913fdb589965d704d949f (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32)

```text
Art. 9.Worden, onverminderd de plichten van de officieren van gerechtelijke politie, aangewezen als ambtenaren en beambten belast met het toezicht op de uitvoering van Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 :
1° [2 ...]2
2° de [1 ...]1 inspecteurs van de Algemene directie Toezicht op de Sociale Wetten van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
3° de sociale [1 ...]1 inspecteurs van de Algemene directie Inspectie van de Rijksdienst voor Sociale Zekerheid;
4° de [1 sociale inspecteurs]1 van de Algemene directie Toezicht op het Welzijn op het Werk van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg;
5° de [1 sociale inspecteurs]1 van de Rijksdienst voor Arbeidsvoorziening, aangewezen overeenkomstig artikel 22 van de wet van 14 februari 1961 voor economische expansie;
6° de [1 sociale inspecteurs]1 van het Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen.
Als een van deze aangewezen ambtenaren feiten vaststelt die onder de bevoegdheid vallen van een andere dienst belast met het toezicht op de huidige wet, dan maakt deze ambtenaar onmiddellijk aan de bevoegde controledienst de elementen over die nodig zijn voor de vaststelling van de inbreuk.
----------
(1)<KB 2013-03-19/01, art. 4, 003; Inwerkingtreding : 01-07-2013>
(2)<KB 2017-06-22/02, art. 23, 005; Inwerkingtreding : 01-07-2017>
```

### limosa-royal-decree-2007-03-20 p-7fb2897352be7e2694df91f9 (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Tekst
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (cited by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-1ba03ece-a18f-4b53-ba04-6ee971a44f32, lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### limosa-rsz-instructions-declaration p-b01a8a3cdb4f439a53616c0e (context by lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Administratieve instructies RSZ - 2026/4
De verplichtingen
```

### limosa-rsz-instructions-declaration p-c07c3d1593030d3d80ca59ca (cited by lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Melding
Voorafgaand aan de tewerkstelling van een werknemer op het Belgische grondgebied is de buitenlandse werkgever ertoe gehouden een melding te verrichten, bij voorkeur on-line . De melder krijgt onmiddellijk een ontvangstbewijs (L-1 document) dat attesteert dat een formeel geldige melding werd ingediend.
Dit document geldt als bewijs van de melding en moet voorafgaand aan elke tewerkstelling aan de Belgische gebruiker worden voorgelegd. De bevoegde diensten kunnen eveneens dit attest opvragen bij een controle.
U kan nadere informatie over het toepassingsgebied van limosa meldingsplicht vinden op de website www.limosa.be.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### limosa-rsz-instructions-declaration p-4e33ee074e269df14883c70d (context by lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### programme-act-2006-12-27 p-aeeef0ced697c0a0d1007aa8 (cited by lk-99b7f10a-841d-49bc-8c25-5127eca62621)

```text
Art. 139.Voorafgaandelijk aan de tewerkstelling van een werknemer gedetacheerd op het Belgische grondgebied moet zijn werkgever of een aangestelde of zijn lasthebber bij de Rijksdienst voor Sociale Zekerheid een elektronische melding doen, opgemaakt overeenkomstig artikel 140, volgens de modaliteiten bepaald door de Koning.
[1 ...]1
Wanneer de werkgever of een aangestelde of zijn lasthebber [1 ...]1 in de onmogelijkheid verkeren om deze melding via elektronische weg te doen, mogen zij deze zenden per fax of per brief aan de Rijksdienst voor Sociale Zekerheid volgens de modaliteiten bepaald door deze Rijksdienst.
Zodra de melding bedoeld in de vorige leden is uitgevoerd, ontvangt de aangever een ontvangstbewijs overeenkomstig artikel 3 van de wet van 24 februari 2003 betreffende de modernisering van het beheer van de sociale zekerheid en betreffende de elektronische communicatie tussen ondernemingen en de federale overheid. Indien de melding is gedaan per fax of per brief, levert de Rijksdienst voor Sociale Zekerheid een ontvangstmelding af per fax of per brief overeenkomstig een model dat hij vaststelt.
De Koning bepaalt binnen welke termijn een voorafgaande melding kan worden geannuleerd.
Indien de detachering langer duurt dan de initieel gemelde duur, moet de aangever, voorafgaand aan het einde van de gemelde duur, een nieuwe melding doen.
----------
(1)<W 2013-11-11/03, art. 4, 017; Inwerkingtreding : 01-07-2013>
```

### mvp-contractor-certificate-outer-wall-insulation p-fec7157511f2ca759a3d25ba (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
voor- en achternaam
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum dag maand jaar
datum eindfactuur dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Spouwmuurisolatie
Technische gegevens
Spouwmuurisolatie is de isolatie van een bestaande spouw door het inblazen of injecteren van isolatiemateriaal. De
spouw heeft een minimale breedte van 50 mm en moet volledig opgevuld worden met isolatiemateriaal. De
lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065W/m.K bedragen. Voorafgaand aan het
isoleren mag er nog geen isolatiemateriaal aanwezig zijn in de spouw.
bio-ecologisch minerale wol EPS andere isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-9222545c952f7227151e35b2 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
(thermparels)
merk isolatie
type isolatie
lambdawaarde (W/mK) , , , ,
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
De gebruikte materialen, plaatsingstechnieken en plaatsers moeten voldoen aan STS 71-1. Vul het STS-nummer in.
STS-nummer
STS-nummer 71 . 1 - -
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. De buitenmuur moet aan de binnenkant geïsoleerd worden
met een Rd-waarde van minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een
bestaande isolatielaag of van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
```

### mvp-contractor-certificate-outer-wall-insulation p-263017744f54f92e05f93cdc (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
merk isolatie
type isolatie
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Attest van de aannemer over buitenmuurisolatie - pagina 2 van 4
Type gevels
Kruis aan welke gevel(s) u hebt geïsoleerd.
voorgevel achtergevel linkergevel rechtergevel
Buitenmuurisolatie langs de binnenkant van de buitengevel
Technische gegevens
De Rd-waarde geeft aan hoe goed het materiaal isoleert. Bij isolatie aan de binnenkant van de buitenmuur is de Rd-
waarde minstens 2 m²K/W en aan de buitenkant minstens 3 m²K/W. De Rd-waarde van een bestaande isolatielaag of
van de afwerkingslaag telt niet mee.
bio-ecologisch minerale wol PIR/PUR andere isolatie
(polyethuraan)
merk isolatie
type isolatie
```

### mvp-contractor-certificate-outer-wall-insulation p-e9e5e2becee7b8e4c9a432c6 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
MVP-03-010326
Attest van de aannemer over buitenmuurisolatie
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Mijn VerbouwPremie
T 1700
www.vlaanderen.be/mijnverbouwpremie
Waarvoor dient dit attest?
Dit attest moet gevoegd worden bij de aanvraag van Mijn VerbouwPremie voor kelder- of vloerisolatie. Dit attest geldt
voor woningen, appartementen en appartementsgebouwen.
Wie vult dit attest in?
De aannemer die de werken uitvoert, vult het attest in. Bij plaatsing van de isolatie aan de binnenkant van de
buitenmuur, vult ook de begeleidende architect dit attest in. Gebruik hoofdletters als u het formulier niet digitaal invult.
Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in. De aannemer is verplicht het attest
te ondertekenen.
Gegevens van de aannemer
naam onderneming
KBO-nummer BE - -
voor- en achternaam
Gegevens van de eigenaar of investeerder
Vul het adres in waar de werken zijn uitgevoerd.
```

### mvp-contractor-certificate-outer-wall-insulation p-5a8c7078833d5d8bc1947762 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
Rd-waarde (m²K/W) , , , ,
aantal isolatielagen
totale dikte (cm) cm cm cm cm
geïsoleerde m² m² m² m² m²
aantal geïsoleerde m² m²
Gegevens aannemer of architect
De isolatie werd geplaatst door een gecertificeerd aannemer. Vul hieronder het certificaat van bekwaamheid in.
Het nummer begint met BIM, gevolgd door een aantal cijfers.
BIM
De werken werden begeleid door een architect. Vul hieronder de gegevens van de architect in.
naam
stamnummer
ondernemingsnummer
Ondertekening door de aannemer
Ik verklaar:
o dat de gebruikte materialen, plaatsingstechnieken en plaatsers volledig voldoen aan de STS (zie arKkel 1, 1°,
van het koninklijk besluit van 1 februari 2018 betreﬀende de statuten en de procedure voor de vaststelling
van de Technische SpeciﬁcaKe);
o dat ik isolaKe heb geplaatst op het hierboven opgegeven uitvoeringsadres;
o dat de geplaatste isolaKe voldoet aan de normen en eisen vermeld op
```

### mvp-contractor-certificate-outer-wall-insulation p-c1bb121e812a192479522f44 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
www.vlaanderen.be/mijnverbouwpremie;
Attest van de aannemer over buitenmuurisolatie - pagina 3 van 4
o dat de lambdawaarden voor de berekening van de Rd-waarde zijn bepaald volgens de richtlijnen van ETA
(Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijbehorende DOP (Verklaring
van PrestaKe) van het product;
o dat de Rd-waarde van bestaande isolaKelagen of afwerkingslagen niet mee zijn verrekend;
o dat de isolaKefacturen alleen betrekking hebben op isolaKe van direct of indirect verwarmde ruimtes;
o dat de isolaKefacturen geen betrekking hebben op gemeenschappelijke muren van halfopen en gesloten
bebouwing.
datum dag maand jaar
handtekening
Ondertekening door de begeleidende architect
Ik verklaar buitenmuurisolatie aan de binnenkant van de buitenmuur te hebben begeleid op het bovenstaande
uitvoeringsadres. De geplaatste buitenmuurisolatie aan de binnenkant van de buitenmuur voldoet aan de normen
en eisen vermeld op www.vlaanderen.be/mijnverbouwpremie.
datum dag maand jaar
handtekening
Attest van de aannemer over buitenmuurisolatie - pagina 4 van 4
```

### mvp-guidance-outer-wall p-1c2c820fd42a39a1fa200122 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
Enkel werken uitgevoerd door een aannemer komen in aanmerking.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor de categorie buitenmuur. Eerdere aanvragen bij Fluvius en de renovatiepremie bij Wonen-Vlaanderen tellen niet mee. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
U kunt een premie aanvragen voor het isoleren van een ruimte die verwarmd wordt of voor een ruimte die hieraan grenst ( beschermd volume (open definitie) ).
Behoort u als eigenaar-bewoner tot de inkomenscategorie 3 of 4 of verhuurt u aan een woonmaatschappij? Dan kunt u een premie krijgen voor renovatiewerken aan de buitenmuur, maar enkel als u ook een premie aanvraagt voor de plaatsing van nieuwe voldoende buitenmuurisolatie (zie technische voorwaarden). De eindfactuur van de geplaatste isolatie mag dus niet ouder zijn dan 2 jaar.
Voorwaarden na-isolatie van de spouwmuur
De maximale lambdawaarde van het gebruikte materiaal is 0,065W/m.K.
De lambdawaarden (open definitie) die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De spouw is volledig opgevuld en heeft een minimale breedte van 50 mm.
De na-isolatie van spouwmuren die al gedeeltelijk voorzien zijn van spouwmuurisolatie, komt niet in aanmerking.
De afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen telt alleen mee in combinatie met het aanbrengen van buitenmuurisolatie langs de binnen- of buitenkant van de buitengevel.
De spouwmuurisolatie moet geplaatst worden door een STS 71-1 erkende aannemer die een Verklaring van Overeenkomstigheid met STS 71-1 toevoegt. Punt 5.5 van de STS71-1 is daarbij niet van toepassing.
Waarschuwing - Na-isolatie van spouwmuren.
Deze waarschuwing heeft betrekking op het na-isoleren van bestaande spouwmuren, ongeacht het toegepaste isolatiemateriaal. Om deze risico’s zoveel mogelijk uit te sluiten en de toepassing van correcte uitvoering te voorzien is er een technische specificatie de STS 71-1 “Na-isolatie van spouwmuren door in-situ vullen van de luchtspouw met een nominale breedte van ten minste 50 mm”
Indien er ondanks de zorgvuldige richtlijnen, omschreven in de STS 71-1, onverhoopt toch schade optreedt, kunt u hiervoor het best contact opnemen met de uitvoerende aannemer.
Wanneer de schade van een dusdanige aard is, is het vaak mogelijk om het isolatiemateriaal terug uit de gevel te laten zuigen door een gespecialiseerde firma.
```

### mvp-guidance-outer-wall p-1f320fce421604eae23ac2fc (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
Specifiek voor het na-isoleren van bestaande spouwmuren met minerale wol heeft het BCCA/Buildwise de afgelopen periode (2024-2025) aanvullende onderzoeken uitgevoerd. Waar nodig is de STS-71-1 aangescherpt. De herziene versie van de STS 71-1 is voorgelegd aan de FOD (publicatie oktober 2025). Voortaan zal rekening gehouden worden met de gewijzigde voorwaarden en de aangescherpte toelatingseisen waaraan het isolatieproduct moet voldoen. Dit moet ervoor zorgen dat na-isolatie van spouwmuren met minerale wol veilig en correct kan worden uitgevoerd onder de herziene STS 71-1.
Meer informatie over deze waarschuwing, vindt u terug op de website van de BCCA. U kunt er ook vochtproblemen of klachten melden.
Voorwaarden isolatie van de muur langs de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 3 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend. Indien de totale muur in verschillende delen (met verschillende materialen of verschillende diktes) werd geïsoleerd, moet de laagste Rd-waarde (open definitie) en het daarbij horende materiaal ingevuld worden met de totale muuroppervlakte van alle geïsoleerde delen.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
Voorwaarden isolatie van de muur langs de binnenkant van de buitengevel
De Rd-waarde (open definitie) bedraagt minstens 2 m² K/W. Het isolatiemateriaal mag in verschillende lagen geplaatst worden. De Rd-waarde (open definitie) van een bestaande isolatielaag of afwerkingslaag mag niet worden meegerekend.
De lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde (open definitie) worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product.
De isolatie moet geplaatst worden door:
een aannemer met certificaat van bekwaamheid (zie energiekaart) (of aspirant) zoals opgenomen in artikel 8.5.1, §1, 8° van het Energiebesluit van 19 november 2010
of door een aannemer onder begeleiding van een architect die is ingeschreven in de tabel van de Orde van Architecten. Er moet dan ook een attest van de begeleidende architect worden toegevoegd.
Voorwaarden voor facturen
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen van isolatie en renovatie mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Is de eindfactuur voor isolatie ouder dan 2 jaar, dan worden ook de renovatiewerken niet aanvaard. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag moet minimaal 1.000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### mvp-guidance-outer-wall p-1c5117e576ce8a48dba4beca (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
Premiebedrag
Benieuwd welke premies u in 2026/2027 kunt aanvragen en op welk premiebedrag u recht hebt? Raadpleeg de simulator.
De aanvraagdatum van Mijn VerbouwPremie bepaalt tot welke doelgroep (inkomenscategorie) u behoort en voor welk premiebedrag u in aanmerking komt.
Ga naar de simulator 2026 opent in nieuw venster
Ga naar de simulator 2027 opent in nieuw venster
1. Woningen en privatieve delen appartement
Eigenaar-bewoner uit inkomenscategorie 4 of verhuurder aan een woonmaatschappij
U kunt een premie krijgen tot 50% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 5.000 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 3
U kunt een premie krijgen tot 35% van de investering zonder btw voor isolatie en renovatie samen. De maximale premie bedraagt 3.500 euro.
Het totale factuurbedrag van de categorie buitenmuur dat in aanmerking komt is minimaal 1.000 en maximaal 10.000 euro (exclusief btw). Bij een factuurbedrag hoger dan 10.000 euro wordt er voor de berekening van de premie geen rekening gehouden worden met het bedrag boven 10.000 euro.
Eigenaar-bewoner uit inkomenscategorie 2
Voor aanvragen tot en met 28 februari 2026
U kunt een premie krijgen van 7,5 euro per m² spouwmuurisolatie, 15 euro per m² buitenmuurisolatie langs de binnenkant en 22,5 euro per m² buitenmuurisoaltie langs de buitenkant. Het aantal m² buitenmuurisolatie dat in aanmerking komt is begrensd op 100m². De premie bedraagt maximum 2.250 euro (afhankelijk van de wijze van isoleren) en niet meer dan 25% van het netto factuurbedrag.
Het totale factuurbedrag van de categorie buitenmuur moet minimaal 1.000 euro (exclusief btw) zijn.
Voor aanvragen vanaf 1 maart 2026
Er is geen premie meer mogelijk voor de categorie buitenmuur.
Totaalrenovatiebonus (BENO-pass)
Activeerde u voor 30 juni 2022 de BENO-pass bij Fluvius voor de totaalrenovatiebonus? Dan moet u wel Mijn VerbouwPremie aanvragen. Via Mijn VerbouwPremie zullen deze werken immers automatisch worden toegevoegd aan uw een bestaande BENO-pass. Op Mijn Fluvius kunt u nagaan of u een BENO-pass heeft.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-5d754906-0da6-49f9-aeff-02812bbf8afc)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-5d754906-0da6-49f9-aeff-02812bbf8afc)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-81420ea41c11bbcbad85f728 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
§ 3. Het certificaat van bekwaamheid kan alleen op individuele basis worden toegekend aan een natuurlijke persoon. Om te worden gecertificeerd voldoet de aanvrager die het certificaat wil verkrijgen aan de volgende voorwaarden :
1° voor die categorie de opleiding gevolgd hebben bij een door het VEKA erkende opleidingsinstelling;
2° beschikken over een getuigschrift waaruit blijkt dat hij voor die categorie geslaagd is voor het examen, vermeld in artikel 8.4.1, § 2, 1°, en dat niet ouder is dan twaalf maanden;
3° voor de categorie waarvoor de aanvraag tot het verkrijgen van het certificaat van bekwaamheid wordt gedaan, beschikken over minstens één maand relevante beroepservaring;
4° ...;
5° voldoen aan de door de minister vastgestelde voorwaarden betreffende basisopleiding of beroepsopleiding voor een basisberoep.
De minister kan nadere regels bepalen betreffende de inhoud van de beroepservaring, vermeld in het eerste lid, 3°.
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-5d754906-0da6-49f9-aeff-02812bbf8afc)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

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

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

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

### mvp-technical-ministerial-decree-2026 p-323910925b8c4d43a9782584 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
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
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-7e3376ce720750c15229d546 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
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
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-7d58df3e39354d818e41cebc (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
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
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-8df5cffd76635044c13ceb83 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-45779266db614dbeccc59c88 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 5.189, §2, 2°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
j) de spouw heeft een minimale breedte van 50 millimeter;
k) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
l) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
m) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
n) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
o) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
p) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
q) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
r) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal opgevulde vierkante meter;
15) de dikte van het gebruikte isolatiemateriaal;
16) de lambdawaarde van het gebruikte isolatiemateriaal;
17) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-7663b6b1b853ccb496f6e27b (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
20) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, b), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-f93bc197723d722760ce2cd6 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64)

```text
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal vierkante meter isolatiemateriaal;
15) de dikte van het geplaatste isolatiemateriaal;
16) de Rd-waarde van het geplaatste isolatiemateriaal;
17) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
18) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 5.189, §2, 4°, a), van het Besluit Vlaamse Codex Wonen 2021 juncto artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
f) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
g) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
h) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
i) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-fddcf9c3f713787d95b6f22f (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
10) de datum waarop de werken werden uitgevoerd;
11) de soort, het merk en het type van het isolatiemateriaal;
12) de kostprijs van het materiaal en de plaatsing;
13) het aantal vierkante meter isolatiemateriaal;
14) de dikte van het geplaatste isolatiemateriaal;
15) de Rd-waarde van het geplaatste isolatiemateriaal;
16) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
17) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
g) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
h) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
i) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
j) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
k) beglazing geplaatst in veranda's komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
13) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-32c76dd9-1bb5-4aad-a715-42663af570fe, lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-32c76dd9-1bb5-4aad-a715-42663af570fe, lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (cited by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-32c76dd9-1bb5-4aad-a715-42663af570fe, lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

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

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (context by lk-415d1600-f492-4df2-b5a2-ba776e5d3c64, lk-32c76dd9-1bb5-4aad-a715-42663af570fe, lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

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

### mvp-contractor-information-sheet p-2357d544a5344ba4f15db658 (cited by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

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

### mvp-contractor-information-sheet p-3152aadb08aa2a25ed353ea0 (context by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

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

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (context by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (context by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### mvp-technical-ministerial-decree-2026 p-cd8986e39e69cf8f96d9bad2 (cited by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-ea710ca3a7ed2eac07b4f4c3 (context by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

```text
De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, §2, zesde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (cited by lk-32c76dd9-1bb5-4aad-a715-42663af570fe)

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

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-d2ce736bf1a1c320abb08c75 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc)

```text
2. Lucht/water A+ A+ 123% <= Ns*
3. Lucht/lucht A+ 137% <= Ns**
137% <= Ns**
4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
*** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft.
```

### mvp-contractor-certificate-heat-pump-residential p-4daaeb61aa2d5006eeec9837 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
ja nee
Kan de lucht-luchtwarmtepomp gebruikt worden voor actieve koeling?
De functie van actieve koeling wordt alleen toegestaan als de lucht-luchtwarmtepomp de enige centrale verwarming is
voor het gehele gebouw en het gebouw volledig fossielvrij is.
ja nee
Is de warmtepomp de enige centrale verwarming voor de hele premiewoning?
Dit is altijd van toepassing bij een lucht-waterwarmtepomp. Bij de lucht-luchtwarmtepomp is dit van toepassing als de
warmtepomp gebruikt wordt voor actieve koeling.
ja nee
Is het gebouw na plaatsing van de lucht-luchtwarmtepomp volledig fossielvrij?
ja nee
RESCERT-certificeringsnummer
De warmtepomp moet geplaatst of gevalideerd worden door een RESCERT-installateur. Vul hieronder uw eigen
RESCERT-certificeringsnummer in of het RESCERT-certificeringsnummer en de naam van de installateur die de
controle heeft uitgevoerd.
RESCERT- 0
certificeringsnummer
voor- en achternaam
aannemer validatie
(indien van toepassing)
```

### mvp-contractor-certificate-heat-pump-residential p-38203f32f22fc10aa9d90864 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
Ondertekening
Ik verklaar dat
- ik de warmtepomp heb geïnstalleerd op het hierboven opgegeven uitvoeringsadres;
- de geïnstalleerde pomp voldoet aan de normen en eisen vermeld op
www.vlaanderen.be/mijnverbouwpremie;
- de warmtepomp na installatie ter plaatse is gecontroleerd door een gecertificeerde installateur, al dan niet
ikzelf;
- ik en niet de eventueel controlerende gecertificeerde installateur de verantwoordelijkheid en de
aansprakelijkheid behoud voor de kwaliteit van de door mij volgens de regels van de kunst uitgevoerde
werken;
- de lucht-luchtwarmtepomp alleen gebruikt kan worden voor actieve koeling als de warmtepomp de enige
centrale verwarming is voor het gehele gebouw en het volledige gebouw fossielvrij is;
- als de lucht-luchtwarmtepomp niet de enige centrale verwarming is voor het hele gebouw,
o de warmtepomp standaard niet actief kan koelen
o of dat er een optie werd aangekocht en geïnstalleerd waardoor het toestel permanent niet meer
actief kan koelen;
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 3 van 4
- de minimale energie-efficiëntie eis van de warmtepomp berekend is als de COP (prestatiecoëfficient) gedeeld
door 2,5 waarbij de COP gemeten wordt bij 6°C natte bol buitentemperatuur en 20°C binnentemperatuur,
volgens EN 14511;
```

### mvp-contractor-certificate-heat-pump-residential p-b51dce9c47e1c882511a81b6 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
- de hybride lucht-waterwarmtepomp beschikt over een pakketlabel volgens gedelegeerde verordening (EU)
nr. 811/2013 van de commissie van 18 februari 2013 voor ruimteverwarmingstoestellen met warmtepomp en
combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale
seizoensgebonden energie-efficiëntie Ns door het pakket onder gemiddelde klimaatomstandigheden van
110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel
zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden
energie-efficiëntie.
Plaats in het vak hiernaast de stempel van uw onderneming.
datum dag maand jaar
handtekening
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 4 van 4
```

### mvp-contractor-certificate-heat-pump-residential p-542f259396ebc80ab4022127 (context by lk-2012e33e-179e-4109-979d-ad65cd9fa16c)

```text
straat en nummer
postnummer en gemeente
telefoonnummer gsm-nummer
e-mailadres
EAN-code
U vindt de EAN-code op de elektriciteitsfactuur.
54144
Plaatsings- en factuurgegevens
plaatsingsdatum
dag maand jaar
datum eindfactuur
dag maand jaar
factuurnummer
bedrag euro (incl. btw)
Technische gegevens
geothermische warmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
```

### mvp-contractor-certificate-heat-pump-residential p-090ed91dbb140ed9acb081a2 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc)

```text
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen) , %
lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) kW
,
gaswarmtepomp: geïnstalleerd gasvermogen (kW) kW
,
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns) bij thermisch vermogen groter
dan 70 kW (appartementsgebouwen)
lucht-luchtwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees productlabel warmtepomp A+ A++ A+++
minimale energie-efficiëntie (Ns)
```

### mvp-contractor-certificate-heat-pump-residential p-3edebdce9ebb881983cb75b4 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
(als er geen Europees productlabel beschikbaar is voor de
geplaatste combinatie van buiten- en binnenunit(s) of bij een
thermisch vermogen groter dan 12 kW) , %
hybride lucht-waterwarmtepomp
merk type
thermisch vermogen , kW
elektrische warmtepomp: elektrisch compressorvermogen (kW) , kW
gaswarmtepomp: geïnstalleerd gasvermogen (kW) , kW
Europees pakketlabel voor de combinatie van de warmtepomp,
gascondensatieketel en regeling – minimale energie-efficiëntie
(Ns) , %
Attest van de aannemer over een warmtepomp in een woongebouw (woning, appartement of appartementsgebouw) - pagina 2 van 4
Welke koelvloeistof in de warmtepomp?
R32 R134a R407C R404A
R410A R290 R600a R717
R744 andere:
Gaat het om een vervanging van een bestaande elektrische verwarming in de volledige woning of appartement?
ja nee
Is het gebouw aansluitbaar op het aardgasnet?
Dit hoeft niet ingevuld te worden voor een hybride lucht-waterwarmtepomp.
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

### mvp-guidance-heat-pump p-aa56dc47560e88587ecd0d80 (context by lk-2012e33e-179e-4109-979d-ad65cd9fa16c)

```text
Hybride lucht-water 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel 110% ≤ Ns
- pakketlabel
Energie-efficiëntie van de warmtepomp
De energie-efficiëntie van een warmtepomp wordt bepaald volgens Europese regels.
Voor woningen en appartementen gelden:
Gedelegeerde Verordening (EU) nr. 811/2013 over de energie-etikettering van verwarmingstoestellen;
voor airconditioners: Gedelegeerde Verordening (EU) nr. 626/2011 over de energie-etikettering van airconditioners.
Voor niet-woongebouwen gelden:
Verordening (EU) nr. 813/2013 over de eisen inzake ecologisch ontwerp voor verwarmingstoestellen;
voor lucht-luchtwarmtepompen: Verordening (EU) nr. 206/2012 over de eisen inzake ecologisch ontwerp voor airconditioners.
Extra voorwaarden lucht-luchtwarmtepomp
Heel wat warmtepompen kunnen naast verwarmen de ruimte ook koelen (aircofunctie). Plaatst u een lucht-water-, een hybride lucht-water- of een geothermische warmtepomp? Dan mag die warmtepomp actief koelen, zonder bijkomende voorwaarden.
Maar voor toestellen die enkel of hoofdzakelijk bedoeld zijn als airco is een premie niet mogelijk. Daarom zijn er bijkomende voorwaarden voor een lucht-luchtwarmtepomp.
Ofwel is de actieve koelfunctie van de lucht-luchtwarmtepomp permanent uitgeschakeld.
Heeft de lucht-luchtwarmtepomp nog een koelfunctie (dus koelfunctie is niet permanent uitgeschakeld)? Dan is een premie voor de warmtepomp enkel mogelijk als aan deze twee voorwaarden is voldaan:
De lucht-luchtwarmtepomp is de enige centrale verwarming voor uw woning op de datum van de premie aanvraag. Naast de lucht-luchtwarmtepomp is er geen centrale verwarming.
En uw woning is volledig fossielvrij op de datum van de premieaanvraag. Er is geen enkel systeem voor verwarming, sanitair warm water of koken aanwezig dat werkt op fossiele brandstoffen zoals aardgas, stookolie, propaangas.
Voorbeelden
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context by lk-2012e33e-179e-4109-979d-ad65cd9fa16c, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-2928962c9debe07e05ffe779 (context by lk-2012e33e-179e-4109-979d-ad65cd9fa16c)

```text
(11) | Voor het vaststellen van de eisen inzake ecologisch ontwerp, moet de op het etiket te vermelden informatie worden verkregen door middel van betrouwbare, nauwkeurige en reproduceerbare methoden die beantwoorden aan erkende moderne meet- en berekeningstechnieken, met inbegrip van, voor zover beschikbaar, geharmoniseerde normen die door Europese normalisatie-instanties zijn opgesteld op verzoek van de Commissie, in overeenstemming met de procedures bepaald in Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften en regels betreffende de diensten van de informatiemaatschappĳ (4).
(12) | In deze verordening moeten een eenvormig ontwerp en een eenduidige inhoud van de productetiketten voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen worden gespecificeerd.
(13) | Voorts moeten in deze verordening eisen worden vastgesteld voor de productkaart en de technische documentatie van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen.
(14) | Daarnaast moeten bij deze verordening eisen worden vastgesteld voor de informatie die moet worden verstrekt bij elke vorm van verkoop op afstand van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen, alsook in de reclame en het technisch promotiemateriaal voor deze verwarmingstoestellen.
(15) | Naast de bij deze verordening bepaalde productetiketten en de productkaarten voor onafhankelijk werkende ruimteverwarmingstoestellen en voor combinatieverwarmingstoestellen, moeten op de productkaarten van de leveranciers gebaseerde etiketten en productkaarten voor pakketten waarborgen dat de eindgebruiker een gemakkelijke toegang heeft tot informatie over de energieprestatie van pakketten van verwarmingstoestellen in combinatie met zonne-energie-installaties en/of temperatuurregelaars. Dergelijke pakketten kunnen de meest efficiënte klasse A+++ bereiken.
(16) | Het is passend deze verordening te herzien in het licht van de technologische vooruitgang,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-4ae78f30e0408e3636616760 (cited by lk-2012e33e-179e-4109-979d-ad65cd9fa16c)

```text
Artikel 1
Onderwerp en toepassingsgebied
1. Bij deze verordening worden eisen vastgesteld voor de energie-etikettering van en het verstrekken van aanvullende productinformatie voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen ≤ 70 kW, met temperatuurregelaars en zonne-energie-installaties.
2. Deze verordening is niet van toepassing op:
a) | verwarmingstoestellen die specifiek zijn ontworpen om te werken op gasvormige of vloeibare brandstoffen die voornamelijk zijn geproduceerd uit biomassa;
b) | verwarmingstoestellen die gebruikmaken van vaste brandstoffen;
c) | verwarmingstoestellen die binnen de werkingssfeer vallen van Richtlijn 2010/75/EU van het Europees Parlement en de Raad (5);
d) | verwarmingstoestellen die uitsluitend warmte opwekken voor het verstrekken van warm drinkwater en warm water voor sanitaire toepassingen;
e) | verwarmingstoestellen voor het opwarmen en distribueren van gasvormige media voor warmteoverdracht zoals damp of lucht;
f) | ruimteverwarmingstoestellen met warmtekrachtkoppeling met een maximaal elektrisch vermogen van 50 kW of hoger.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-6b0036df3de498e8edde146c (context by lk-2012e33e-179e-4109-979d-ad65cd9fa16c)

```text
Artikel 2
Definities
In aanvulling op de in artikel 2 van Richtlijn 2010/30/EG vastgestelde definities gelden voor de doeleinden van deze verordening de volgende definities:
1. „verwarmingstoestel”: een ruimteverwarmingstoestel of een combinatieverwarmingstoestel;
2. „ruimteverwarmingstoestel”: een toestel dat
a) | warmte levert aan een centraal verwarmingssysteem dat is gevuld met water, om de binnentemperatuur in een gesloten ruimte, zoals een gebouw, een woning, een verblijfplaats of een kamer op een gewenst niveau te brengen en te handhaven, en
b) | uitgerust is met één of meerdere warmtegeneratoren;
3. „combinatieverwarmingstoestel”: een ruimteverwarmingstoestel dat ook is ontworpen om warmte te leveren voor warm drinkwater of warm water voor sanitaire doeleinden op bepaalde temperaturen, in bepaalde hoeveelheden en aan bepaalde debieten met bepaalde tussenpozen, en dat gekoppeld is aan een externe voorziening van drinkwater of water voor sanitaire doeleinden;
4. „centraal verwarmingssysteem op basis van water”: een systeem dat water als middel voor de warmteoverdracht gebruikt om centraal opgewekte warmte te distribueren over warmtelichamen voor ruimteverwarming in gebouwen, of delen daarvan;
5. „warmtegenerator”: het onderdeel van een verwarmingstoestel dat de warmte genereert via een of meerdere van de volgende processen:
a) | verbranding van fossiele brandstoffen en/of biobrandstoffen;
b) | gebruik van het joule-effect in verwarmingselementen met elektrische weerstand;
c) | opvangen van omgevingswarmte uit een luchtbron, waterbron of grondbron, en/of afvalwarmte;
6. „nominale warmteafgifte” (Prated): de aangegeven warmteafgifte van het verwarmingstoestel bij het voorzien van ruimteverwarming onder nominale standaardomstandigheden, uitgedrukt in kW; voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp zijn de nominale standaardomstandigheden voor het vaststellen van de nominale warmteafgifte de referentieontwerpvoorwaarden, als bepaald in bijlage VII, tabel 10;
7. „nominale standaardomstandigheden”: de functioneringsomstandigheden van verwarmingstoestellen onder gemiddelde klimaatomstandigheden voor de vaststelling van de nominale warmteafgifte, de seizoensgebonden energie-efficiëntie voor ruimteverwarming, de energie-efficiëntie voor waterverwarming en het geluidsvermogensniveau;
8. „biomassa”: de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische herkomst uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, alsmede de biologisch afbreekbare fractie van industrieel en huishoudelijk afval;
9. „biobrandstof”: een gasvormige of vloeibare brandstof die gewonnen is uit biomassa;
10. „fossiele brandstof”: een gasvormige of vloeibare brandstof van fossiele oorsprong;
11. „ruimteverwarmingstoestel met warmtekrachtkoppeling”: een toestel dat in een enkel proces zowel warmte als elektriciteit genereert;
12. „temperatuurregelaar”: het apparaat dat met de eindgebruiker communiceert ten aanzien van de waarden en tijden van de gewenste binnentemperatuur en dat relevante gegevens levert aan een interface van het verwarmingstoestel, zoals een centrale verwerkingseenheid, om de binnentemperatuur/-temperaturen te helpen regelen;
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (context by lk-5d754906-0da6-49f9-aeff-02812bbf8afc, lk-6f2f05d8-a0e9-4d11-9334-10a67374926d)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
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
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### national-register-act-1983 p-dda0818effcc4db74f98263e (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d, lk-0d862f44-36d5-4878-8c56-414ab4c4b860)

```text
[4 Worden eveneens vermeld in het Rijksregister, vanaf de door de Koning bepaalde datum, de vermeldingen van de akten van de burgerlijke stand betreffende het uur van de geboorte en het uur van het overlijden.]4
Op verzoek van een gemeentebestuur kan andere informatie in het Rijksregister worden opgenomen. Deze mag slechts medegedeeld worden aan de overheid die ze verstrekt heeft.
[5 De informatiegegevens worden bewaard gedurende dertig jaar te rekenen van de dag van het overlijden van de persoon op wie zij betrekking hebben.
Na deze periode worden de informatiegegevens uitsluitend bewaard voor archiveringsdoeleinden van openbaar nut, namelijk voor archiveringsdoeleinden van openbaar belang, voor wetenschappelijk of historisch onderzoek of voor statistische doeleinden met een karakter van algemeen belang. De machtiging om toegang te hebben tot die gegevens wordt verleend door de minister bevoegd voor Binnenlandse Zaken.]5
----------
(1)<W 2013-03-17/14, art. 204, 023; Inwerkingtreding : 01-09-2014 (L 2014-05-12/02, art. 22)>
(2)<W 2014-04-25/23, art. 213, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2013-12-15/34, art. 15, 022; Inwerkingtreding : 01-01-2015>
(4)<W 2015-11-09/19, art. 4, 025; Inwerkingtreding : 10-12-2015>
(5)<W 2018-11-25/05, art. 6, 026; Inwerkingtreding : 23-12-2018>
(6)<W 2018-12-21/09, art. 90, 027; Inwerkingtreding : 01-03-2019>
```

### national-register-act-1983 p-a84f88bcc03e22ab6639b672 (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d, lk-0d862f44-36d5-4878-8c56-414ab4c4b860)

```text
Art. 4.De overheden die belast zijn met het houden [1 van de in artikel 2, § 1, 1°, 2° en 3°, bedoelde registers]1 delen de in artikel 3, eerste en tweede lid, vermelde informatiegegevens ambtshalve mede aan het Rijksregister.
Zij zijn verantwoordelijk voor de overeenstemming van de medegedeelde informatiegegevens met de akten en documenten die zij in hun bezit hebben.
(De gegevens die het Rijksregister opneemt en bewaart krachtens artikel 3, eerste en tweede lid, gelden tot bewijs van het tegendeel. Deze gegevens kunnen rechtsgeldig gebruikt worden ter vervanging van de informatie vervat in de in artikel 2 bedoelde registers. Iedereen die een verschil vaststelt tussen de gegevens van het Rijksregister en de gegevens vervat in de registers vermeld in artikel 2 dient dit onverwijld te melden.) <W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>
(De Koning bepaalt de nadere modaliteiten inzake de mededeling van de informatiegegevens aan het Rijksregister en van de wijze waarop de bovenvermelde melding dient te gebeuren.) <W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>
----------
(1)<W 2018-11-25/05, art. 7, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-bcbe3bad8953a363be502f44 (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d, lk-0d862f44-36d5-4878-8c56-414ab4c4b860)

```text
Art. 4bis.[1 De ambtenaar van de burgerlijke stand van de gemeente waar de akte van burgerlijke stand werd opgesteld registreert in het Rijksregister de informatiegegevens vermeld in artikel 3, eerste lid, en opgenomen in deze akte [2 , alsook de in artikel 3, derde lid, bedoelde vermeldingen]2.
De Koning stelt de procedure en nadere regels vast van deze registratie evenals van de procedure van verificatie van de informatiegegevens door de overheden bedoeld in artikel 4, eerste lid ]1
----------
(1)<Ingevoegd bij W 2013-12-15/34, art. 16, 022; Inwerkingtreding : 01-01-2015>
(2)<W 2015-11-09/19, art. 5, 025; Inwerkingtreding : 10-12-2015>
```

### national-register-discrepancies-royal-decree-2008-03-19 p-b418985b614d315a77a3d2ce (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Tekst
```

### national-register-discrepancies-royal-decree-2008-03-19 p-9965afbc5bc81ae4a0191206 (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Artikel 1. Ieder die een verschil vastgesteld heeft tussen de informatiegegevens van het Rijksregister van de natuurlijke personen en die van de registers bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, deelt dit onverwijld mee aan het Rijksregister van de natuurlijke personen van de Federale Overheidsdienst Binnenlandse Zaken, hetzij door middel van een brief via de Post, hetzij via elektronische weg.
```

### national-register-discrepancies-royal-decree-2008-03-19 p-311fa63c2dedb5a1fe8b40eb (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Art. 2. De mededeling aan het Rijksregister van de natuurlijke personen omvat de identiteit van de persoon die de mededeling doet, het verschil dat vastgesteld werd tussen de informatiegegevens bedoeld in artikel 1, alsmede de eventuele bewijsstukken die ertoe bestemd zijn om de juiste informatiegegevens te bepalen die dienen in aanmerking genomen te worden.
```

### national-register-discrepancies-royal-decree-2008-03-19 p-9420b08131a228d298694a30 (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Art. 3. Onze Minister van Binnenlandse Zaken en onze Minister van Buitenlandse Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 19 maart 2008.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
P. DEWAEL
De Minister van Buitenlandse Zaken,
K. DE GUCHT.
```

### national-register-discrepancies-royal-decree-2008-03-19 p-e5c4e860638123c6b1bc0a09 (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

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
Dossiernummer : 2008031940
Naar boven
Naar boven
```

### national-register-discrepancies-royal-decree-2008-03-19 p-0d9a6bd19e124acabbcce64e (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Titel
2008000307
19 MAART 2008. - Koninklijk besluit tot regeling van de procedure voor het mededelen van de verschillen die vastgesteld worden tussen de informatiegegevens van het Rijksregister van de natuurlijke personen en die van de registers bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen.
Bron: Binnenlandse Zaken
Publicatie: 15 april 2008
Nummer: 2008000307
bladzijde: 19925
Dossiernummer: 2008-03-19/40
Inwerkingtreding : 25 april 2008
```

### national-register-discrepancies-royal-decree-2008-03-19 p-fe1b6637c0bad16238cf7d77 (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Inhoudstafel
```

### national-register-discrepancies-royal-decree-2008-03-19 p-59dc817dee6012c6b148b7ba (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, inzonderheid op artikel 4, gewijzigd bij de wet van 25 april 2007 houdende diverse bepalingen (IV);
Gelet op het advies nr. 43.651/2 van de Raad van State, gegeven op 29 oktober 2007 overeenkomstig artikel 84, § 1, eerste lid, 1°, van de gecoördineerde wetten op de Raad van State;
Op de voordracht van onze Minister van Binnenlandse Zaken en van onze Minister van Buitenlandse Zaken,
Hebben Wij besloten en besluiten Wij :
```

### national-register-discrepancies-royal-decree-2008-03-19 p-d669113b0f44ea34674328a3 (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d; excerpt; retrieve the complete passage with source.passages)

```text
[... 706 characters before]
ermeld staan in de bevolkingsregisters en de vreemdelingenregisters, in de consulaire registers die gehouden worden in de diplomatieke zendingen en de consulaire posten, alsmede in het wachtregister van de asielaanvragers.
Met de bedoeling om coherent te zijn, stelt de wet een systeem in dat de synchronisatie garandeert tussen het Rijksregister en de voornoemde registers, bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen. Ook al komen de verschillen tussen het Rijksregister en de verschillende betrokken registers uitzonderlijk voor, toch voorziet de bovenvermelde wet van 25 april 2007 dat iedereen die een verschil vaststelt, dit onverwijld dient te melden en machtigt zij de Koning om de wijze te bepalen waarop deze mededeling moet plaatsvinden. Dit is de inhoud van het voorliggend besluit.
Er werd voor gekozen om, door middel van een brief via de post of via elektronische weg, eventuele verschillen mee te delen aan het Rijksregister van de Federale Overheidsdienst Binnenlandse Zaken, die als eerste belang heeft bij de overeenstemming tussen het Rijksregister van de natuurlijke personen en de bevolkingsregisters, de vreemdelingenregisters, de consulaire registers en het wachtregister, die zijn bronnen vormen voor de inzameling van de belangrijkste identificatiegegevens van de natuurlijke personen.
Zoals de Raad van State het wenst in zijn advies nr. 43.651/2 van 29 oktober 2007, dient er op gewezen te worden dat de rol van het Rijksregister zich beperkt tot een rol van bemiddelende dienst voor het doorsturen van de informatiegegevens naar de gemeenten en de Federale Overheidsdienst Buitenlandse Zaken, die inderdaad instaan voor het beheer van de bevolkingsdossiers: de procedure die wordt gevolgd om gegevens na te gaan wanneer iemand het Rijksregister attent maakt op een verschil tussen de gegevens vervat in dat register en die vervat in de bevolkingsregisters, de vreemdelingenregisters, de consulaire registers en het wachtregister, alsook de beslissing die wordt genomen op basis van die procedure behoren uitsluitend tot de bevoegdheid van de instanties die belast zijn met het bijhouden van de opgesomde registers.
Onder de vorm van een omzendbrief, zullen er onderrichtingen gegeven worden aan de gemeenten en de Federale Overheidsdienst Buitenlandse Zaken om de procedure voor het verbeteren van de informatiegegevens uit te leggen. De instructies die in dat verband zullen worden gegeven, kunnen evenwel niets toevoegen of afdoen aan de bevoegdheden van die instanties.
De Raad van State heeft zich overigens ook afgevraagd waarop de instanties die belast zijn met het bijhouden van de registers opgesomd in artikel 2 van de voormelde wet van 8 augustus 1983 zich zullen baseren om de gegevens na te gaan en om een beslissing te nemen als er geen enkel bewijsstuk is overgelegd.
In sommige gevallen kan er inderdaad rekening gehouden worden met de mededeling van verschillen die vastgesteld worden tussen het Rijksregister en de voornoemde registers bedoeld in artikel 2 van de wet van 8 augustus 1983, zonder dat er bewijsstukken voorgelegd worden.
Het zal bijvoorbeeld kunnen gaan om een mededeling van verschillen aangaande de wettelijke informatie betreffende het beroep, daar de registratie van dit gegeven gebaseerd is op een eenvoudige verklaring (behalve betreffende de beroepen waarvan de uioefening onderworpen is aan het bezit van een diploma).
De wettelijke informatiegegevens betreffende de hoofdverblijfplaats en de samenstelling van het gezin kunnen ook het voorwerp uitmaken van een eenvoudige verklaring en zullen nadien moeten gecontroleerd worden op grond van een onderzoek.
Er dient opgemerkt te worden dat dit koninklijk besluit genomen wordt onverminderd de toepassing van andere wettelijke en reglementaire bepalingen die bestemd zijn om de registratie van informatiegegevens die niet met de realiteit stroken, te verbeteren, met name de volgende bepalingen :
- het koninklijk besluit van 3 april 1984 betreffende de uitoefening van het recht op toegang en verbetering door de personen ingeschreven in het Rijksregister van de natuurlijke personen;
- het koninklijk besluit van 16 juli 1992 betreffende het recht op toegang tot de bevolkingsregisters en het vreemdelingenregister en betreffende het recht op verbetering van deze registers;
- artikel 6, § 3, eerste lid, 1° en 2°, van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten en tot wijziging van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen;
- artikel 12 van de wet van 8 december 1992 tot bescherming van de persoonlijke levensfeer ten opzichte van de verwerking van persoonsgegevens.
Het koninklijk besluit dat wij de eer hebben ter ondertekening aan Zijne Majesteit voor te leggen, beoogt dus om de procedure te organiseren voor de mededeling van de verschillen die vastgesteld worden tussen de informatiegegevens van het Rijksregister van de natuurlijke personen en die van de registers bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen.
Er werd rekening gehouden met de opmerkingen van het advies van de Raad van State nr. 43.651/2 van 29 oktober 2007, met inbegrip van de opmerking betreffende de inwerkingtreding van dit besluit.
```

### national-register-discrepancies-royal-decree-2008-03-19 p-3617d2d04a435745a48c85f9 (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Wij hebben de eer te zijn,
Sire,
van Uwe Majesteit,
de zeer eerbiedige en zeer getrouwe dienaren,
De Minister van Binnenlandse Zaken,
P. DEWAEL
De Minister van Buitenlandse Zaken,
K. DE GUCHT
ADVIES 43.651/2 VAN 29 OKTOBER 2007 VAN DE AFDELING WETGEVING VAN DE RAAD VAN STATE
De Raad van State, afdeling wetgeving, tweede kamer, op 2 oktober 2007 door de Vice-Eerste Minister en Minister van Binnenlandse Zaken verzocht hem, binnen een termijn van dertig dagen, van advies te dienen over een ontwerp van koninklijk besluit "tot regeling van de procedure voor het mededelen van de verschillen die vastgesteld worden tussen de informatiegegevens van het Rijksregister van de natuurlijke personen en die van de registers bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen", heeft het volgende advies gegeven :
Rekening houdend met het tijdstip waarop dit advies gegeven wordt, vestigt de Raad van State de aandacht op het feit dat, wegens het ontslag van de regering, de bevoegdheid van deze laatste beperkt is tot het afhandelen van de lopende zaken. Dit advies wordt evenwel gegeven zonder dat wordt nagegaan of dit ontwerp in die beperkte bevoegdheid kan worden ingepast, aangezien de afdeling wetgeving geen kennis heeft van het geheel van de feitelijke gegevens welke de regering in aanmerking kan nemen als zij te oordelen heeft of het vaststellen of wijzigen van een verordening noodzakelijk is.
Aangezien de adviesaanvraag is ingediend op basis van artikel 84, § 1, eerste lid, 1°, van de gecoördineerde wetten op de Raad van State, zoals het is vervangen bij de wet van 2 april 2003, beperkt de afdeling wetgeving overeenkomstig artikel 84, § 3, van de voornoemde gecoördineerde wetten, haar onderzoek tot de rechtsgrond van het ontwerp, de bevoegdheid van de steller van de handeling en de te vervullen voorafgaande vormvereisten.
Wat die drie punten betreft, geeft het ontwerp aanleiding tot de volgende opmerkingen.
1. Luidens artikel 2 van het ontworpen besluit
" (omvat) de mededeling aan de Dienst van het rijksregister van de natuurlijke personen (...) de identiteit van de auteur van de mededeling, het verschil dat vastgesteld werd tussen de informatiegegevens bedoeld in artikel 1, alsmede de eventuele bewijsstukken bestemd om de uiteenlopende informatiegegevens te beoordelen".
Bij die bepaling rijzen twee vragen.
1.1. De afdeling wetgeving van de Raad van State vraagt zich of wat de precieze strekking is van de woorden "de uiteenlopende informatiegegevens [...] beoordelen ".
In dat verband heeft de gemachtigde ambtenaar het volgende verduidelijkt :
" Le terme " arbitrer " mentionné à l'article 2 signifie qu'il convient de déterminer, après évaluation, l'information exacte à prendre en considération. Le membre de phrase " destinés à arbitrer les informations divergentes " pourrait être remplacé par " destinés à déterminer les informations exactes à prendre en considération ".
Des instructions seront données, sous la forme d'une circulaire, aux communes et au service public fédéral Affaires Etrangères en vue d'expliciter la procédure de rectification des informations à mettre en oeuvre. Ladite procédure sera confiée aux communes et au S.P.F. Affaires Etrangères, c'est-a-dire aux instances assurant la gestion des dossiers de population.
```

### national-register-act-1983 p-227d6bb58d6d20f187d1817c (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Artikel 1.(§ 1.) Het Rijksregister is een systeem van informatieverwerking dat, overeenkomstig de bepalingen van deze wet instaat voor de opneming, de memorisatie en de mededeling van informatie betreffende de identificatie van natuurlijke personen. <W 2003-03-25/30, art. 2, 013; Inwerkingtreding : 07-04-2003>
§ 2. [1 Het Rijksregister stelt een nationaal bestand ter beschikking van de overheden, de instellingen en de personen bedoeld in artikel 5.]1
[1 § 3. Dit nationale bestand streeft volgende doelstellingen na:
a) de uitwisseling van informatiegegevens tussen administraties vergemakkelijken;
b) de automatische bijwerking van de bestanden van de openbare sector mogelijk maken wat de algemene gegevens over de burgers betreft, voor zover de wet, het decreet of de ordonnantie het toelaten;
c) het beheer van de gemeentelijke registers rationaliseren en vereenvoudigen, onverminderd de bepalingen van het Burgerlijk Wetboek met betrekking tot het houden van de registers van burgerlijke stand;
d) [2 de administratieve formaliteiten die van burgers door de publieke overheden geëist worden vereenvoudigen en bijdragen tot de vereenvoudiging van de administratieve formaliteiten die door private instellingen gevraagd worden;]2
e) bijdragen tot de preventie en de bestrijding van identiteitsfraude;
f) deelnemen aan het aanmaken van de identiteitsdocumenten of van andere documenten die de identiteit kunnen aantonen.]1
----------
(1)<W 2015-11-09/19, art. 2, 025; Inwerkingtreding : 10-12-2015>
(2)<W 2018-11-25/05, art. 2, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-9ed38778ff66b89c11200ffc (cited by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Art. 2.[1 § 1. Worden ingeschreven in het Rijksregister van de natuurlijke personen:
1° de personen die ingeschreven zijn in de bevolkingsregisters en in het vreemdelingenregister bedoeld in artikel 1, § 1, eerste lid, 1°, van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten;
2° de personen die ingeschreven zijn in het wachtregister bedoeld in artikel 1, § 1, eerste lid, 2°, van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten;
3° de personen ingeschreven in de registers gehouden in de diplomatieke zendingen en de Belgische consulaire posten in het buitenland, de zogenaamde "consulaire registers".
§ 2. Kunnen eveneens het voorwerp uitmaken van een vermelding in één van de registers waaruit het Rijksregister van de natuurlijke personen bestaat, de personen die niet beschikken over een bewijs van inschrijving in het Rijksregister in toepassing van paragraaf 1.
Er kan geen enkel socio-economisch recht opgeëist worden door een persoon, enkel en alleen op basis van het feit het voorwerp uit te maken van een vermelding in het Rijksregister van de natuurlijke personen.
§ 3. Aan elke natuurlijke persoon wordt een Rijksregisternummer toegekend bij zijn/haar eerste inschrijving of, in voorkomend geval, bij zijn/haar eerste vermelding in het Rijksregister van de natuurlijke personen. De Koning bepaalt de regels volgens welke dit nummer samengesteld wordt.
§ 4. Worden vermeld in het Rijksregister van de natuurlijke personen:
1° de personen vermeld in het Protocolregister en bedoeld in artikel 2bis;
2° de personen vermeld in het register bedoeld in artikel 2ter;
3° de gehuwde personen of de personen die van plan zijn in het huwelijk te treden met een in het Rijksregister ingeschreven persoon, de samenwonende personen of de personen die van plan zijn wettelijk te gaan samenwonen met een in het Rijksregister ingeschreven persoon, de personen die het voorwerp uitmaken van een erkenning, maar niet beschikken over een identificatienummer in het Rijksregister van de natuurlijke personen; de Koning bepaalt deze personen, alsook de nadere regels en de voorwaarden van deze vermelding in het wachtregister.]1
----------
(1)<W 2018-11-25/05, art. 3, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-146563defc7993d13bba3d0b (context by lk-08b18889-f3e9-4b81-b655-c5ba3326e51d)

```text
Art. 2bis.[1 De volgende natuurlijke personen met buitenlandse nationaliteit worden vermeld [2 in het Protocolregister]2:
- de diplomatieke ambtenaren van de in het Rijk gevestigde diplomatieke zendingen;
- de personeelsleden die de diplomatieke status genieten van de permanente vertegenwoordigingen en de zendingen bij de in het Rijk gevestigde gouvernementele internationale organisaties;
- de personeelsleden die de diplomatieke status genieten van de in het Rijk gevestigde gouvernementele internationale organisaties;
- de consulaire beroepsambtenaren, die gemachtigd zijn hun consulaire taak in het Rijk uit te oefenen;
- de leden van het administratief en technisch personeel van de in het Rijk gevestigde diplomatieke zendingen en van de permanente vertegenwoordigingen en de zendingen bij de in het Rijk gevestigde gouvernementele internationale organisaties;
- de beroepsconsulaire bedienden van de in het Rijk gevestigde consulaire posten;
- de ambtenaren en personeelsleden van de in het Rijk gevestigde gouvernementele internationale organisaties;
- de leden van het europees Parlement die uitsluitend om reden van hun mandaat in het Rijk verblijven;
- de ambtenaren belast met een officiële opdracht in het Rijk;
- de militaire officieren aan wie toestemming is verleend om in het Rijk stage te lopen;
- de leden van het bedienend personeel van de in het Rijk gevestigde diplomatieke zendingen en consulaire posten en van de permanente vertegenwoordigingen en zendingen bij de in het Rijk gevestigde gouvernementele internationale organisaties;
- de inwonende gezinsleden ten laste van de personen hierboven;
- de particuliere bedienden die uitsluitend tewerkgesteld worden in de persoonlijke dienst van de diplomatieke ambtenaren, de personen die de diplomatieke status genieten en de consulaire beroepsambtenaren.
[2 De diplomatieke ambtenaren van de in het Rijk gevestigde diplomatieke zendingen moeten verplicht vermeld worden in het Protocolregister. De andere in het eerste lid bedoelde categorieën van personen kunnen kiezen voor een vermelding in de zin van dit artikel of voor een inschrijving in de bevolkingsregisters of het vreemdelingenregister bedoeld in artikel 2, § 1, 1°.]2]1
----------
(1)<Ingevoegd bij W 2015-11-09/19, art. 3, 025; Inwerkingtreding : 10-12-2015>
(2)<W 2018-11-25/05, art. 4, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-9176d21afaf7cba77e6c1a2d (context by lk-0d862f44-36d5-4878-8c56-414ab4c4b860, lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa, lk-5b696421-3d43-44f4-8226-cc8827659bf9)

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
Dossiernummer : 1983080836
Naar boven
Naar boven
```

### national-register-act-1983 p-3a3b8f4dc2e504570c4506ee (cited by lk-0d862f44-36d5-4878-8c56-414ab4c4b860, lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa, lk-5b696421-3d43-44f4-8226-cc8827659bf9)

```text
Titel
1984021127
8 AUGUSTUS 1983. - Wet tot regeling van een Rijksregister van de natuurlijke personen. (NOTA : Raadpleging van vroegere versies vanaf 22-02-1990 en tekstbijwerking tot 03-04-2026)
Bron: Eerste Minister
Publicatie: 21 april 1984
Nummer: 1984021127
bladzijde: 5247
Dossiernummer: 1983-08-08/36
Inwerkingtreding : 1 mei 1984
32 gearchiveerde versies
321 uitvoeringbesluiten
```

### national-register-act-1983 p-921320cb5ed6a2ab70699e85 (context by lk-0d862f44-36d5-4878-8c56-414ab4c4b860, lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa, lk-5b696421-3d43-44f4-8226-cc8827659bf9)

```text
Inhoudstafel
```

### national-register-act-1983 p-d7b5c6602e47833e44800cee (context by lk-0d862f44-36d5-4878-8c56-414ab4c4b860)

```text
Art. 4ter.[1 De minister bevoegd voor Buitenlandse Zaken, is verantwoordelijk voor de verzameling en bijwerking van informatie met betrekking tot de in artikel 2bis bedoelde personen. Hij voert eveneens [2 de schrapping ervan]2 uit bij stopzetting van de taken die de vermelding in het [2 Protocolregister]2 rechtvaardigt van personen bedoeld in artikel 2bis.
[2 De in artikel 3, eerste lid, 1° tot 10° en 13°, bedoelde informatiegegevens worden geregistreerd en bewaard in het Protocolregister. De informatiegegevens worden bewaard gedurende dertig jaar, te rekenen vanaf de einddatum van de functie die de vermelding in het Protocolregister verantwoordde. Na deze periode worden de informatiegegevens uitsluitend bewaard voor archiveringsdoeleinden van openbaar nut, namelijk voor archiveringsdoeleinden van openbaar belang, voor wetenschappelijk of historisch onderzoek of voor statistische doeleinden met een karakter van algemeen belang. De machtiging om toegang te hebben tot die gegevens wordt verleend door de minister bevoegd voor Buitenlandse Zaken.]2
De Koning verstrekt, bij een besluit vastgesteld na overleg in de Ministerraad, een bijzondere identiteitskaart aan de personen bedoeld in artikel 2bis en bepaalt de voorwaarden en nadere regels van de afgifte van deze kaart.]1
----------
(1)<Ingevoegd bij W 2015-11-09/19, art. 6, 025; Inwerkingtreding : 10-12-2015>
(2)<W 2018-11-25/05, art. 8, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-364baf1bda95b33a450cb9f3 (context by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51)

```text
Art. 4quater. [1 De ambtenaar van de burgerlijke stand die een akte van de burgerlijke stand opmaakt, verzamelt de informatiegegevens betreffende de personen vermeld in het in artikel 2ter bedoelde register.
Worden geregistreerd en bewaard in dit register de informatiegegevens bedoeld in artikel 3, eerste lid, 1° tot 3°, en 10°, en in voorkomend geval, de andere gegevens bedoeld in artikel 3, eerste lid, voor zover zij vermeld zijn in de desbetreffende akte van de burgerlijke stand.
De informatiegegevens worden uitsluitend voor archiveringsdoeleinden van openbaar nut bewaard, namelijk voor archiveringsdoeleinden van openbaar belang, voor wetenschappelijk of historisch onderzoek of voor statistische doeleinden met een karakter van algemeen belang. De machtiging om toegang te hebben tot die gegevens wordt verleend door de minister bevoegd voor Binnenlandse Zaken, nadat deze het gunstig advies gekregen heeft van de minister bevoegd voor Justitie. Een kopie van de beslissing wordt verstuurd naar de minister bevoegd voor Justitie.]1
----------
(1)<Ingevoegd bij W 2018-11-25/05, art. 9, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-1359ec4093b414f79d061fc5 (cited by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5.[2 § 1.]2 [1 De machtiging om toegang te hebben tot de informatiegegevens bedoeld in artikel 3, eerste tot derde lid]1, of om er mededeling van te verkrijgen, en de machtiging om toegang te hebben tot de informatiegegevens betreffende de vreemdelingen ingeschreven in het wachtregister bedoeld in artikel 1, § 1, eerste lid, 2°, van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten en tot wijziging van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, worden verleend door [2 de minister bevoegd voor Binnenlandse Zaken]2 :<W 2007-05-15/42, art. 3, 020; Inwerkingtreding : 18-06-2007>
(1° aan de Belgische openbare overheden voor de informatiegegevens die zij gemachtigd zijn te kennen uit hoofde van een wet, een decreet of een ordonnantie;
2° aan de openbare en private instellingen van Belgisch recht voor de informatie die zij nodig hebben voor het vervullen van taken van algemeen belang die hen zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie of voor taken die uitdrukkelijk als zodanig erkend worden door [2 de minister bevoegd voor Binnenlandse Zaken]2;
[2 2° /1, aan de feitelijke verenigingen en aan de natuurlijke personen, uitdrukkelijk gemachtigd door een wet, een decreet of een ordonnantie, voor de noodzakelijke informatie voor de uitvoering van de opdrachten van algemeen belang die hen zijn toevertrouwd door of krachtens een wet, een decreet of een ordonnantie;]2
3° [2 aan de natuurlijke personen of rechtspersonen die handelen als onderaannemer van de Belgische openbare overheden en de openbare of private instellingen van Belgisch recht bedoeld in 1°, 2° en 2° /1; de eventuele onderaanneming gebeurt op verzoek, onder controle en verantwoordelijkheid van deze overheden en instellingen; deze onderaannemers conformeren zich aan de wettelijke en reglementaire bepalingen, met name met het oog op de bescherming van de persoonlijke levenssfeer, en nemen hiertoe de nodige maatregelen;]2
4° aan de notarissen en de gerechtsdeurwaarders voor de informatie die zij gemachtigd zijn te kennen uit hoofde van een wet, een decreet of een ordonnantie;
5° aan de Orde van apothekers met als doel aan hun leden de hoofdverblijfplaats mede te delen van een cliënt waaraan een geneesmiddel dat gevaarlijk is voor de gezondheid werd afgeleverd;
6° aan de Orde van de Vlaamse balies en de Ordre des barreaux francophones et germanophone, met als enig doel aan de advocaten de informatie mede te delen die zij nodig hebben voor de taken die zij als medewerkers van het gerecht vervullen.
[2 § 2. De minister bevoegd voor Binnenlandse Zaken machtigt de overheden, de openbare instellingen en de personen bedoeld in paragraaf 1, met het oog op de vervulling van dezelfde doeleinden als die bepaald in paragraaf 1 en volgens dezelfde voorwaarden en nadere regels als die bedoeld in artikel 15, om de mededeling te ontvangen van of om via de diensten van het Rijksregister toegang te hebben tot de door de gemeenten verzamelde en bewaarde informatie met toepassing van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten, die dus niet in het Rijksregister bewaard worden.
§ 3. De politiediensten zoals gedefinieerd in artikel 2, 2°, van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus zijn bij de uitoefening van hun opdrachten van bestuurlijke en gerechtelijke politie vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken en mogen toegang hebben tot de informatiegegevens bedoeld in artikel 3, eerste tot derde lid.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de politiediensten dat, in overtreding met de vertrouwelijkheidsverplichting, de via het Rijksregister verkregen informatiegegevens meedeelt aan personen die niet gemachtigd zijn om die informatiegegevens te ontvangen of dat die gegevens gebruikt voor andere doeleinden dan voor de uitoefening van opdrachten van bestuurlijke en gerechtelijke politie zoals bedoeld in de artikelen 14 en 15 van de wet van 5 augustus 1992 op het politieambt.]2
[3 § 4. De rechters van de hoven en rechtbanken, de magistraten van het openbaar ministerie, de onderzoeksrechters, de schriftelijk bij naam aangewezen ambtenaren van niveau 1 van de administratieve overheden belast met de tenuitvoerlegging van beslissingen in strafzaken en van maatregelen ter bescherming van de maatschappij, de hoofdgriffiers,de griffiers-hoofden van de griffie en de griffiers-hoofden van dienst van de hoven en rechtbanken van de rechterlijke orde zijn bij de uitoefening van hun respectievelijke opdrachten vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken en mogen toegang hebben tot de informatiegegevens bedoeld in artikel 3, eerste tot derde lid.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de justitiediensten dat, in overtreding met de vertrouwelijkheidsverplichting, de via het Ri
[... 596 characters]
achten vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken en hebben toegang tot de informatie bedoeld in artikel 3, eerste tot derde lid.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van het Vast Comité van Toezicht op de politiediensten, van de Dienst Enquêtes voor de politiediensten en van het administratief personeel van het Vast Comité P dat, in overtreding met de vertrouwelijkheidsverplichting, de via het Rijksregister verkregen informatiegegevens meedeelt aan personen die niet gemachtigd zijn om die informatiegegevens te ontvangen of dat die gegevens gebruikt voor andere doeleinden dan voor de uitoefening van zijn wettelijke opdrachten.]4
[5 § 6. Bij de uitoefening van de opdracht inzake opstelling van de kiezerslijsten voor de colleges van burgemeester en schepenen bedoeld in artikel 10, § 1, van het Kieswetboek, in artikel 3, eerste lid, van de wet van 23 maart 1989 betreffende de verkiezing van het Europese Parlement, in artikel 3, eerste en tweede lid, van de wet van 12 januari 1989 tot regeling van de wijze waarop het Brussels Hoofdstedelijk Parlement en de Brusselse leden van het Vlaams Parlement worden verkozen, in artikel 7, § 1, eerste en tweede lid, van de wet van 6 juli 1990 tot regeling van de wijze waarop het Parlement van de Duitstalige Gemeenschap wordt verkozen, en in artikel 2, eerste en tweede lid, van de gewone wet van 16 juli 1993 tot vervollediging van de Federale Staatsstructuur, is de Federale Overheidsdienst Binnenlandse Zaken vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken en mag hij toegang hebben tot de informatiegegevens bedoeld in artikel 3, eerste lid, 1°, 4° en 5°.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de Federale Overheidsdienst Binnenlandse Zaken dat, in overtreding met de vertrouwelijkheidsverplichting, de via het Rijksregister verkregen informatiegegevens meedeelt aan personen die niet gemachtigd zijn om die informatiegegevens te ontvangen of dat die gegevens gebruikt voor andere doeleinden dan voor de uitoefening van zijn wettelijke opdrachten.]5
[6 § 7. De agenten van de Veiligheid van de Staat en van de Algemene Dienst Inlichting en Veiligheid van de Krijgsmacht zijn bij de uitvoering van hun wettelijke opdrachten vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken voor de toegang tot de informatiegegevens bedoeld in artikel 3, eerste tot derde lid.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elke agent van de Veiligheid van de Staat en van de Algemene Dienst Inlichting en Veiligheid van de Krijgsmacht die, in overtreding met de vertrouwelijkheidsverplichting, de via het Rijksregister verkregen informatiegegevens meedeelt aan personen die niet gemachtigd zijn om die te ontvangen, of die die gegevens gebruikt voor andere doeleinden dan voor de uitvoering van zijn wettelijke opdrachten.
§ 8. De leden van het Vast Comité van Toezicht op de inlichtingen- en veiligheidsdiensten, hierna te noemen "het Vast Comité I", van de Dienst Enquêtes voor de inlichtingendiensten en van het administratief personeel van het Vast Comité I
[... 357 characters after]
```

### national-register-act-1983 p-8c3e391756918b03afd73c80 (cited by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51)

```text
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van het Vast Comité I, van de Dienst Enquêtes voor de inlichtingendiensten en van het administratief personeel van het Vast Comité I dat, in overtreding met de vertrouwelijkheidsverplichting, de via het Rijksregister verkregen informatiegegevens meedeelt aan personen die niet gemachtigd zijn om die te ontvangen, of die die gegevens gebruikt voor andere doeleinden dan voor de uitvoering van zijn wettelijke opdrachten.]6
[7 § 9. Om de oproeping en het contact met de in artikel 259bis-16, § 3, 3°, eerste zin, van het Gerechtelijk Wetboek bedoelde personen mogelijk te maken, met het oog op hun verhoor in het kader van een bijzonder onderzoek betreffende de werking van de rechterlijke orde, zijn de leden van de verenigde advies- en onderzoekscommissie van de Hoge Raad voor de Justitie vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken voor de toegang tot de daartoe noodzakelijke informatiegegevens: de naam en voornamen, de geboortedatum en de hoofdverblijfplaats, bedoeld in artikel 3, eerste lid, 1°, 2° en 5°.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de verenigde advies- en onderzoekscommissie van de Hoge Raad voor de Justitie dat, in overtreding met de vertrouwelijkheidsverplichting, de via het Rijksregister verkregen informatiegegevens meedeelt aan personen die niet gemachtigd zijn om die informatiegegevens te ontvangen of dat die gegevens gebruikt voor andere doeleinden dan voor de uitoefening van zijn wettelijke opdrachten.]7
----------
(1)<W 2015-11-09/19, art. 7, 025; Inwerkingtreding : 10-12-2015>
(2)<W 2018-11-25/05, art. 10, 026; Inwerkingtreding : 23-12-2018>
(3)<W 2019-05-05/19, art. 133, 028; Inwerkingtreding : 29-06-2019>
(4)<W 2022-08-13/07, art. 2, 030; Inwerkingtreding : 05-02-2023>
(5)<W 2023-03-28/02, art. 4, 031; Inwerkingtreding : 01-10-2023>
(6)<W 2024-05-16/87, art. 2, 032; Inwerkingtreding : 09-09-2024>
(7)<W 2026-03-23/08, art. 3, 033; Inwerkingtreding : 13-04-2026>
```

### national-register-act-1983 p-41a4b9d26c084b5e4c38f865 (cited by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51)

```text
Art. 5bis.[1 De minister bevoegd voor Buitenlandse Zaken machtigt de toegang tot de gegevens met betrekking tot de personen bedoeld in artikel 2bis, overeenkomstig de voorwaarden en nadere regels bedoeld in de artikelen 5 en 15; een kopie van de beslissing wordt verstuurd naar de minister bevoegd voor Binnenlandse Zaken.]1
----------
(1)<W 2018-11-25/05, art. 11, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-d1ae896c7a5dd45c283148fa (context by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51, lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 14. <Ingevoegd bij W 2003-03-25/30, art. 11; Inwerkingtreding : 07-04-2003> Bij een besluit vastgesteld na overleg in de Ministerraad wijst de Koning de personen aan die in oorlogstijd, in omstandigheden daarmee gelijkgesteld krachtens artikel 7 van de wet van 12 mei 1927 op de militaire opeisingen of tijdens de bezetting van het grondgebied door de vijand, belast worden met de vernietiging van de gegevensbanken van het Rijksregister. De Koning stelt de voorwaarden en modaliteiten van de vernietiging vast.
```

### national-register-act-1983 p-2bea69a8507c0c88b56fc73d (cited by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51)

```text
Art. 15.[1 Alvorens zijn machtiging inzake toegang tot de gegevens, mededeling van gegevens en/of gebruik van het Rijksregisternummer te verlenen, gaat de minister bevoegd voor Binnenlandse Zaken na of de doeleinden waarvoor de machtiging gevraagd is, welbepaald, duidelijk omschreven en wettig zijn, en, in voorkomend geval, of de gevraagde gegevens en het gebruik van het Rijksregisternummer conform de Algemene Verordening Gegevensbescherming, toereikend, ter zake dienend en niet overmatig zijn ten opzichte van die doeleinden.
De minister bevoegd voor Binnenlandse Zaken kan het advies vragen aan de Gegevensbeschermingsautoriteit, overeenkomstig artikel 23, § 1, van de wet van 3 december 2017 tot oprichting van de Gegevensbeschermingsautoriteit.]1
----------
(1)<W 2018-11-25/05, art. 18, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-07adfb0cbc8ecdb541d2301d (context by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51, lk-8853bc0c-2501-434c-a01f-bb22eb503ae5)

```text
Art. 16. [1 Er wordt een functionaris voor gegevensbescherming, in de zin van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, aangewezen binnen de administratie belast met het beheer van het Rijksregister van de natuurlijke personen.
Naast de opdrachten bedoeld in artikel 39 van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, wordt deze functionaris, binnen de Algemene Directie Instellingen en Bevolking, bovendien belast met:
1° het geven van adviezen aan de minister bevoegd voor Binnenlandse Zaken over de machtigingsaanvragen met toepassing van deze wet, alsook de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten;
2° het formuleren van aanbevelingen met het oog op de naleving van de bepalingen van deze wet en van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten;
3° het formuleren van de aanbevelingen die hij nuttig acht voor de uitvoering en de naleving van de in het 1° vermelde wetten en hun uitvoeringsmaatregelen;
4° het toezien op het volledige proces van aanmaak en afgifte van de elektronische kaarten, alsook van de gekwalificeerde elektronische identiteits- en handtekeningcertificaten;
5° het voorleggen van elk voorstel aan de minister bevoegd voor Binnenlandse Zaken, dat hij nuttig acht met betrekking tot de veiligheid van de gegevens en de bescherming van de persoonlijke levenssfeer;
6° het toezien op de informatieveiligheid in het algemeen.]1
----------
(1)<W 2018-11-25/05, art. 19, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-fd629cbe6957777c57645f97 (cited by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51; excerpt; retrieve the complete passage with source.passages)

```text
Art. 5ter. [1 § 1. Onverminderd artikel 5 kan een meerderjarige eveneens de toelating geven dat de diensten van het Rijksregister de wijzigingen aangebracht aan zijn/haar informatiegegevens bedoeld in artikel 3, eerste lid, 1°, 5° en 6°, meedelen aan private en openbare instellingen van Belgisch recht.
§ 2. Een natuurlijke persoon kan enkel de toestemming geven om de wijzigingen mee te delen overeenkomstig paragraaf 1, wanneer aan de volgende voorwaarden voldaan wordt:
1° enkel de gegevenswijzigingen die betrekking hebben op natuurlijke personen ten aanzien van wie de instelling een contractuele, wederzijdse, expliciete en formele relatie onderhoudt, en waarvan de uitvoering opeenvolgende prestaties vereist, mogen meegedeeld worden;
2° de instelling laat vooraf aan de betrokken persoon weten voor welke doeleinden de mededeling van de gegevenswijzigingen noodzakelijk is met het oog op het bijwerken van beschrijvende bestanden of databanken van natuurlijke personen, namelijk voor één of meer van de onderstaande doeleinden:
- het beheer van bestellingen en/of leveringen van producten of diensten, verkocht of geleend, kosteloos of tegen betaling;
- de facturering en de inning van facturen;
- het beheer van financieringsdossiers;
- de eventuele terugroeping van gevaarlijke of beschadigde producten;
- het beheer van geschillen.
De in paragraaf 1 bedoelde wijzigingen mogen daarentegen niet meegedeeld worden met het oog op de vervulling van doeleinden bestaande uit de mededeling door het Rijksregister van geactualiseerde persoonsgegevens;
3° voor elk van de nagestreefde doeleinden moet de instelling tevens aan de betrokken natuurlijke persoon meedelen hoelang de desbetreffende gegevens bewaard zullen blijven; de gegevens moeten bij de beëindiging van de overeenkomst onmiddellijk v
[... 4537 characters after]
```

### national-register-act-1983 p-436e79c4c146aa770bf01d32 (cited by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51)

```text
----------
(1)<Ingevoegd bij W 2018-11-25/05, art. 12, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-a81cb54316900c8187af69f9 (context by lk-2ced9cc1-d2ab-4ca5-933e-0d3cfa70bd51)

```text
Art. 6.<W 2003-03-25/30, art. 5, 013; Inwerkingtreding : 07-04-2003> § 1. De overheden, de instellingen en de personen bedoeld in artikel 5, die gemachtigd zijn de gegevens van het Rijksregister te raadplegen, mogen de betreffende gegevens niet meer opnieuw rechtstreeks opvrager [1 bij een persoon, noch bij de gemeente op het grondgebied waarvan deze persoon verblijft]1.
§ 2. Eens een gegeven is medegedeeld aan en opgenomen is in het Rijksregister is de betrokken persoon niet verplicht het rechtstreeks mee te delen aan de overheden, de instellingen en de personen bedoeld in artikel 5, die gemachtigd zijn de gegevens van het Rijksregister te raadplegen.
----------
(1)<W 2018-11-25/05, art. 13, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-4ba614e5fb72acf6a03e0022 (context by lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa, lk-5b696421-3d43-44f4-8226-cc8827659bf9; excerpt; retrieve the complete passage with source.passages)

```text
Art. 8.[1 § 1. De machtiging om het Rijksregisternummer te gebruiken, wordt door de minister bevoegd voor Binnenlandse Zaken toegekend aan de overheden, instellingen en personen, bedoeld in artikel 5, § 1, wanneer dit gebruik noodzakelijk is voor de uitvoering van taken van algemeen belang.
De machtiging om het Rijksregisternummer te gebruiken houdt de verplichting in dit Rijksregisternummer eveneens te gebruiken in de contacten met het Rijksregister van de natuurlijke personen.
Er is geen machtiging vereist om het Rijksregisternummer te gebruiken wanneer dit gebruik uitdrukkelijk voorzien is door of krachtens een wet, een decreet of een ordonnantie.
§ 2. Bij het lezen van een elektronische identiteitskaart voor Belgen of een vreemdelingenkaart of bij de ontvangst van een elektronisch handtekeningcertificaat of een elektronisch authenticatiecertificaat, wordt de kennisneming van het Rijksregisternummer op zich niet beschouwd als een gebruik van het nummer waarvoor een voorafgaande machtiging vereist is.
§ 3. Een machtiging tot gebruik van het Rijksregisternummer is niet vereist indien het Rijksregisternummer uitsluitend gebruikt wordt met het oog op de identificatie en authenticatie van een natuurlijk persoon in het kader van een informaticatoepassing aangeboden door een private of openbare instelling van Belgisch recht of door de overheden, instellingen en personen, bedoeld in artikel 5, § 1.
Een machtiging tot gebruik van het Rijksregisternummer is niet vereist indien het Rijksregisternummer uitsluitend gebruikt wordt met het oog op de identificatie en authenticatie van een natuurlijke persoon in het kader van een informaticatoepassing aangeboden door een buitenlandse onderneming indien het gebruik voor dit doeleinde is gemachtigd door of krachtens een wet, een decreet of een ordonnantie, door de minister bevoegd voor Binnenlandse Zaken of door een andere bevoegde instantie.
De aanbieder van een informaticatoepassing mag het Rijksregisternummer niet gebruiken voor andere doeleinden, tenzij hij hiertoe gemachtigd is door of krachtens een wet, een decreet of een ordonnantie, door de minister bevoegd voor Binnenlandse Zaken.
De elektronische handtekening- en/of authenticatiecertificaten die het Rijksregisternummer bevatten, mogen zonder voorafgaande toestemming bewaard worden zolang het nodig is om het bewijs te leveren van de elektronische handtekening of van de authenticatie.
De aanbieder van een informaticatoepassing zoals bedoeld in het eerste en het tweede lid legt in een geëncrypteerd conversiebestand een link tussen het Rijksregisternummer en een identificatienummer eigen aan de aanbieder. De informatie uit dat conversiebestand mag enkel gebruikt worden voor het terugvinden van het identificatienummer eigen aan de aanbieder van de natuurlijke persoon die toegang wenst te krijgen tot de informaticatoepassing van de aanbieder van de informaticatoepassing of waarvan de gegevens worden uitgewisseld met een andere aanbieder van een informaticatoepassing.
§ 4. De instellingen bedoeld in artikel 5ter, zijn gemachtigd om het Rijksregisternummer van de betrokken natuurlijke personen te verzamelen en intern te registreren, uitsluitend in het kader van de relaties met de diensten van het Rijksregister met het oog op de mededeling van de gegevenswijzigingen van het Rijksregister. De instelling verwijdert het Rijksregisternummer van een natuurlijke persoon vanaf het moment dat deze persoon zijn/haar instemming betreffende de mededeling van de gegevenswijzigingen intrekt.
Deze instellingen leggen in een geëncrypteerd conversiebestand een link tussen het Rijksregisternummer en een voor hen specifiek identificatienummer. De in dit conversiebestand opgenomen informatie mag enkel gebruikt worden om een natuurlijke persoon te identificeren.
§ 5. Een machtiging om het Rijksregisternummer te gebruiken is niet vereist wanneer het Rijksregisternummer gebruikt wordt voor de identificatie van een natuurlijke persoon door een aanbieder van een dienst voor elektronische identificatie van het niveau hoog of substantieel zoals bedoeld in de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/ EG, die erkend is overeenkomstig het koninklijk besluit van 22 oktober 2017 tot vaststelling van de voorwaarden, de procedure en de gevolgen van de erkenning van diensten voor elektronische identificatie voor overheidstoepassingen of door een overheidsdienst die door of krachtens een wet, een decreet of een ordonnantie de opdracht heeft om een dienst voor gebruikers- en toegangsbeheer aan te bieden, uitsluitend voor de identificatie en authenticatie van een natuurlijke persoon die van op afstand toegang wenst te krijgen tot een informaticatoepassing van een aanbieder van een informaticatoepassing bedoeld in § 3.
§ 6. De politiediensten zoals gedefinieerd in artikel 2, 2°, van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus, zijn bij de uitoefening van hun opdrachten van bestuurlijke en gerechtelijke politie vrijgesteld van een voorafgaande machtiging.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de politiediensten dat, in overtreding met de vertrouwelijkheidsverplichting, het Rijksregisternummer meedeelt aan personen die niet gemachtigd zijn om dat nummer te ontvangen of dat het nummer gebruikt voor andere doeleinden dan voor de uitoefening van opdrachten van bestuurlijke en gerechtelijke politie zoals bedoeld in de artikelen 14 en 15 van de wet van 5 augustus 1992 op het politieambt.
[2 De rechters van de hoven en rechtbanken, de magistraten van het openbaar ministerie, de onderzoeksrechters, de schriftelijk bij naam aangewezen ambtenaren van niveau 1 van de administratieve overheden belast met de tenuitvoerlegging van beslissingen in strafzake
[... 2396 more characters]
```

### national-register-act-1983 p-454c1ec471d505503a300a2e (cited by lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa, lk-5b696421-3d43-44f4-8226-cc8827659bf9)

```text
§ 6/2. De leden van het Vast Comité I, van de Dienst Enquêtes voor de inlichtingendiensten en van het administratief personeel van het Vast Comité I die een kennisbehoefte hebben en die voorafgaandelijk en bij naam worden aangewezen door de voorzitter van het Vast Comité I,
zijn bij de uitvoering van hun wettelijke opdrachten vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van het Vast Comité I, van de Dienst Enquêtes voor de inlichtingendiensten en van het administratief personeel van het Vast Comité I dat, in overtreding met de vertrouwelijkheidsverplichting, het Rijksregisternummer meedeelt aan personen die niet gemachtigd zijn om dat nummer te ontvangen, of die dat nummer gebruikt voor andere doeleinden dan voor de uitvoering van zijn wettelijke opdrachten.]5
§ 7. De netwerkverbindingen die voortvloeien uit het gebruik van het Rijksregisternummer, worden specifiek vermeld in de aanvraag, ingediend om deze machtiging te krijgen, teneinde de diensten van het Rijksregister de mogelijkheid te bieden het kadaster van de netwerkverbindingen te publiceren. Onder netwerkverbinding wordt verstaan de automatische mededeling van persoonsgegevens aan derden via de onderlinge koppeling van informatiesystemen waarbij het Rijksregisternummer van de betrokkenen als primaire sleutel wordt gebruikt.
Elke wijziging van de netwerkverbindingen voortvloeiend uit het gebruik van het Rijksregisternummer moet vooraf ter goedkeuring voorgelegd worden aan de minister bevoegd voor Binnenlandse Zaken. De Koning bepaalt, in een besluit vastgesteld na overleg in de Ministerraad en na advies van de Gegevensbeschermingsautoriteit, de gevallen waarin een machtiging niet vereist is.
Het vorige lid is niet van toepassing op netwerkverbindingen en mededelingen van persoonsgegevens waarvoor een machtiging is verleend door een andere bevoegde overheid.
§ 8. Bij machtiging tot het gebruik van het Rijksregisternummer worden de bepalingen van artikel 10 nageleefd.
Het Rijksregisternummer mag niet worden gebruikt zonder machtiging en voor andere doeleinden dan die waarvoor die machtiging is verleend.]1
----------
(1)<W 2018-11-25/05, art. 14, 026; Inwerkingtreding : 23-12-2018>
(2)<W 2019-05-05/19, art. 134, 028; Inwerkingtreding : 29-06-2019>
(3)<W 2022-12-06/02, art. 44, 029; Inwerkingtreding : 31-12-2022>
(4)<W 2022-08-13/07, art. 3, 030; Inwerkingtreding : 05-02-2023>
(5)<W 2024-05-16/87, art. 3, 032; Inwerkingtreding : 09-09-2024>
```

### national-register-act-1983 p-f7abdda0a01e8590ba4d95d9 (context by lk-2fcfc967-51c8-47a8-a3d3-1594abb9c2aa, lk-5b696421-3d43-44f4-8226-cc8827659bf9)

```text
Art. 8bis.
<Opgeheven bij W 2006-03-22/46, art. 40, 023; Inwerkingtreding : 24-06-2014>
```

### national-register-act-1983 p-8203a9d727b8732655c06688 (context by lk-5b696421-3d43-44f4-8226-cc8827659bf9)

```text
Art. 9.<W 2003-03-25/30, art. 7, 013; Inwerkingtreding : 07-04-2003> De administratie die het bestand van het Rijksregister beheert vormt een tussenpersoon tussen de gemeentelijke bevolkingsdiensten, verantwoordelijken voor de identificatie, die de aanvragen om gekwalificeerde elektronische identiteits - en handtekeningcertificaten ontvangen, de [1 ...]1 certificatiedienstverlener, de (kaartproducent, de kaartpersonalisator en de kaartinitialisator), zoals bedoeld bij de wet van 19 juli 1991 betreffende (de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten). <W 2007-05-15/42, art. 5, 020; Inwerkingtreding : 18-06-2007>
----------
(1)<W 2013-12-15/34, art. 18, 022; Inwerkingtreding : 10-01-2014>
```

### national-register-act-1983 p-ed894a002a53462446ca02c9 (cited by lk-5b696421-3d43-44f4-8226-cc8827659bf9, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 10.[1 Om zich te kunnen beroepen op een machtiging om van het Rijksregister van de natuurlijke personen, de mededeling toegang te hebben tot de informatiegegevens ervan te krijgen en/of het Rijksregisternummer te gebruiken, wijst iedere openbare overheid, openbare of private instelling, al dan niet onder haar personeel, een functionaris voor gegevensbescherming aan in de zin van artikel 37 van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG. De overheid of instelling neemt de adequate maatregelen om de veiligheid van de gegevens te garanderen en deelt de identiteit van die functionaris voor gegevensbescherming mee aan de minister bevoegd voor Binnenlandse Zaken. Het informatieveiligheidsplan wordt permanent bijgewerkt en ter beschikking gehouden van de Gegevensbeschermingsautoriteit.]1
----------
(1)<W 2018-11-25/05, art. 15, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-dd0ec064ffd6e49b0e91ee70 (cited by lk-5b696421-3d43-44f4-8226-cc8827659bf9, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 11. De personen die bij het uitoefenen van hun functies in de inzameling, de verwerking of de mededeling van de informatiegegevens bedoeld bij de artikelen 3 en 5 tussenkomen, zijn gehouden tot het beroepsgeheim. Bovendien moeten zij alles in het werk stellen om de gegevens bij te houden, de onjuiste gegevens te verbeteren en de gegevens die vervallen zijn of door onwettige of frauduleuse middelen bekomen werden, te schrappen.
Zij moeten alle nodige voorzorgsmaatregelen nemen ten einde de veiligheid van de opgenomen gegevens te verzekeren en te beletten in het bijzonder dat zij vervormd of beschadigd worden of medegedeeld worden aan personen die geen machtiging hebben gekregen om inzage ervan te nemen.
Zij moeten zich vergewissen van het geëigend karakter van de programma's die voor de automatische verwerking van de gegevens dienen, alsook van de rechtmatigheid van de toepassing ervan.
Zij moeten waken op de rechtmatigheid van de mededeling der gegevens.
```

### national-register-act-1983 p-ce1355a24533d02d32d6dba5 (cited by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5)

```text
Art. 17.[1 [4 Elke openbare overheid, openbare of private instelling die de machtiging heeft gekregen om toegang te hebben tot de informatiegegevens van het Rijksregister van de natuurlijke personen, met inbegrip van alle instanties vermeld in artikel 5, moet de uitgevoerde consultaties kunnen verantwoorden, ongeacht of die uitgevoerd zijn door een individuele gebruiker of door een automatisch informaticasysteem. Daartoe houdt elke gebruiker een consultatieregister bij teneinde de traceerbaarheid van de consultaties te verzekeren.]4
Dit register vermeldt de identificatie van de individuele gebruiker of van het proces of systeem dat toegang tot de gegevens heeft gehad, de gegevens die geraadpleegd werden, de wijze waarop ze geraadpleegd werden, met name voor lezing of voor wijziging, de datum en het uur van de consultatie, alsook het doeleinde waarvoor de gegevens van het Rijksregister van de natuurlijke personen geraadpleegd werden.
Het consultatieregister wordt minstens 10 jaar bewaard vanaf de datum van de consultatie. Het wordt tevens gecertificeerd.
Het consultatieregister wordt ter beschikking gehouden van de [5 bevoegde toezichthoudende autoriteit]5.
De diensten van het Rijksregister van de natuurlijke personen houden eveneens een consultatieregister van de gebruikers en uitgevoerde mededelingen bij. Dit register vermeldt de identificatie van de gebruiker die toegang tot de gegevens heeft gehad of mededeling ervan gekregen heeft, de gegevens die geraadpleegd of meegedeeld werden, de wijze waarop ze geraadpleegd, met name voor lezing of voor wijziging, of meegedeeld werden, de datum en het uur van de raadpleging of de mededeling.]1
----------
(1)<Ingevoegd bij W 2018-11-25/05, art. 20, 026; Inwerkingtreding : 23-12-2018>
(2)<W 2019-05-05/19, art. 135, 028; Inwerkingtreding : 29-06-2019>
(3)<W 2022-08-13/07, art. 4, 030; Inwerkingtreding : 05-02-2023>
(4)<W 2024-05-16/87, art. 4, 032; Inwerkingtreding : 09-09-2024>
(5)<W 2024-05-16/87, art. 4, 032; Inwerkingtreding : 09-09-2024>
```

### national-register-act-1983 p-002d0511596aa1b6b006c170 (context by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5)

```text
Art. 18.[1 De minister bevoegd voor Binnenlandse Zaken kan de aan hem toegekende opdrachten met toepassing van deze wet, evenals met toepassing van de wet van 19 juli 1991 betreffende de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten, delegeren aan de verantwoordelijke ambtenaar van de administratie belast met het beheer van het Rijksregister van de natuurlijke personen.]1
----------
(1)<Ingevoegd bij W 2018-11-25/05, art. 21, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-941ec1f47b1e649351559737 (context by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 12.[1 De diensten van het Rijksregister van de natuurlijke personen zijn ermee belast een register bij te houden waarin alle toegangs-, mededelings- of gebruiksmachtigingen verleend met toepassing van deze wet, vermeld worden. Dit register is toegankelijk voor het publiek op de website van de Algemene Directie Instellingen en Bevolking van de Federale Overheidsdienst Binnenlandse Zaken.]1
----------
(1)<W 2018-11-25/05, art. 16, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-8200ecbf54e386a0e95771fe (cited by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 13.[1 Met een gevangenisstraf van zes maanden tot tien jaar en met een geldboete van tweeduizend euro tot veertigduizend euro of met één van die straffen alleen, wordt gestraft, hij/zij die in de hoedanigheid van dader, mededader of medeplichtige, hetzij informatiegegevens verkregen uit het Rijksregister heeft meegedeeld aan personen die niet gemachtigd zijn om ze te ontvangen, hetzij gebruik gemaakt heeft van deze gegevens voor andere doeleinden dan die waarvoor hij/zij wettelijk gemachtigd was.
Met een gevangenisstraf van zes maanden tot tien jaar en met een geldboete van tweeduizend euro tot veertigduizend euro of met één van die straffen alleen, wordt gestraft, hij/zij die in de hoedanigheid van dader, mededader of medeplichtige, het Rijksregisternummer gebruikt heeft voor andere doeleinden dan die waarvoor hij/zij gemachtigd was.
Met gevangenisstraf van zes maanden tot tien jaar en met geldboete van tweeduizend euro tot veertigduizend euro of met één van die straffen alleen, wordt gestraft, hij die in de hoedanigheid van dader, mededader of medeplichtige de bepalingen van artikel 11 en van artikel 17 overtreedt.
De straffen opgelopen door de medeplichtigen aan inbreuken bedoeld in het eerste tot derde lid, overschrijden niet de twee derden van dezen die hun zouden opgelegd zijn, als zij de dader van deze inbreuken waren.
Als er verzachtende omstandigheden bestaan, worden de gevangenisstraffen en de geldboeten respectievelijk verminderd.]1
----------
(1)<W 2018-11-25/05, art. 17, 026; Inwerkingtreding : 23-12-2018>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-8853bc0c-2501-434c-a01f-bb22eb503ae5, lk-c84eba02-7a88-47ab-9628-d8678885c5e0, lk-d3e7ffa5-568f-4e6f-acac-27c70791e6c2)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-c84eba02-7a88-47ab-9628-d8678885c5e0)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-c84eba02-7a88-47ab-9628-d8678885c5e0)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-c84eba02-7a88-47ab-9628-d8678885c5e0)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

