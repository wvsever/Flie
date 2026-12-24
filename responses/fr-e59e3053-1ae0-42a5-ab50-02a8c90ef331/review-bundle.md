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
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 931d47493dffaf51f3b370867667dd8e27bf4a8d"
 }
]
```

## lk-24334a23-aab9-4c0b-94d9-ae1450afe227

- inputSha256: `85a1aa9479311754f1bc92da07dbd2330350bea08982fd767135ef6b2474972c`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-a8624e503fbdbb5b122e4668 (context), economic-law-code-2013/p-47778764151caf8cc7c8e06d (cited), economic-law-code-2013/p-720ebf5dd9790aa9f98c8654 (cited), economic-law-code-2013/p-33f55df96b159d4da5a578cd (context), economic-law-code-2013/p-e2669a06c6dfe02ca721c345 (cited), economic-law-code-2013/p-e9c47bad82c413c85876dcf0 (context), economic-law-code-2013/p-29caf96a4d9c2e9f35a4297f (context), economic-law-code-2013/p-53110bd719699a94b92e2e54 (context), economic-law-code-2013/p-04d97f054147c365c6e1b04c (cited), economic-law-code-2013/p-64f691b2ad8da920974f14ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24334a23-aab9-4c0b-94d9-ae1450afe227","kind":"obligation","title":"Amicable collection of consumer debts for another's account, or of bought claims on consumers, requires prior registration with the FPS Economy, with professional liability insurance; lawyers, ministerial officers and judicial agents are exempt (Code of Economic Law art. XIX.6 with art. I.22/1)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-47778764151caf8cc7c8e06d","quote":"Geen enkele activiteit van minnelijke invordering van schulden kan worden uitgeoefend zonder voorafgaande inschrijving bij de FOD Economie."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-47778764151caf8cc7c8e06d","quote":"of gerechtelijke mandatarissen in de uitoefening van hun beroep of ambt zijn vrijgesteld van deze voorafgaande inschrijving."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-e2669a06c6dfe02ca721c345","quote":"activiteit van minnelijke invordering van schulden: elke door een onderneming uitgeoefende activiteit die bestaat in het minnelijk invorderen van onbetaalde schulden voor andermans rekening, dan wel het minnelijk invorderen van tegen betaling overgenomen schuldvorderingen;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"een attest, afgegeven door een verzekeringsonderneming, dat aantoont dat de onderneming"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"De FOD Economie stelt de lijst op van de ingeschreven ondernemingen die voldoen aan de voorwaarden bedoeld in dit artikel, en maakt deze lijst bekend op haar website."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"W 2024-05-03/21, art. 42, 135; Inwerkingtreding : 10-06-2024"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"dient langs elektronische weg bij de FOD Economie"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"haar identificatiegegevens en haar ondernemings-nummer;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"het bewijs dat de onderneming is ingeschreven in de Kruispuntbank van Ondernemingen of, indien ze gevestigd is in een andere lidstaat van de Europese Unie, in een vergelijkbaar register"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-e2669a06c6dfe02ca721c345","quote":"minnelijke invordering van schulden: iedere handeling of praktijk van een onderneming die tot doel heeft de consument ertoe aan te zetten een onbetaalde schuld te betalen, met uitzondering van iedere invordering op grond van een uitvoerbare titel;"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-e2669a06c6dfe02ca721c345","quote":"Voor de toepassing van boek XIX gelden de volgende definities:"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-04d97f054147c365c6e1b04c","quote":"TITEL 2. [1 - Minnelijke invordering van schulden van de consument]1"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"op vraag van de bevoegde ambtenaren van de FOD Economie, een uittreksel uit het strafregister"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":", of een derde die beantwoordt aan de door de Koning bepaalde voorwaarden,"},{"id":"e15","sourceId":"economic-law-code-2013","passageId":"p-720ebf5dd9790aa9f98c8654","quote":"(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>"}],"actor":{"text":"Undertaking carrying on an activity of amicable collection of consumer debts: amicably collecting, for another's account, unpaid debts that a consumer is to pay, or collecting claims bought for payment (art. I.22/1, 1° and 2°, definitions for Book XIX, whose title 2 concerns amicable collection of consumer debts).","evidenceIds":["e1","e3","e10","e11","e12"]},"action":{"text":"Registers with the FPS Economy before carrying on the activity, filing electronically a dossier that includes identification, professional contact details, proof of KBO (or equivalent) registration, on request of the competent FPS Economy officials a criminal-record extract of all directors, managers and attorneys-in-fact, and an insurer's certificate that the undertaking, or a third party meeting conditions set by the King, holds professional liability cover. The FPS Economy lists the registered undertakings that meet the conditions on its website.","evidenceIds":["e1","e4","e7","e8","e9","e13","e14","e5"]},"exceptions":[{"text":"Lawyers, ministerial officers and judicial agents acting in their profession or office are exempt from prior registration.","evidenceIds":["e2"]}],"timing":[{"text":"Art. XIX.6 was inserted by the law of 4 May 2023, in force 1 September 2023.","evidenceIds":["e15"]},{"text":"The dossier content was amended by the law of 3 May 2024, in force 10 June 2024.","evidenceIds":["e6"]}],"limitations":["Research package rq-6a09138403d9789dcb00d10c94785933 (art. XIX.6, passage p-47778764151caf8cc7c8e06d) and rq-2c5925c76f654398ce5038193e8dac94 (continuation, p-720ebf5dd9790aa9f98c8654). The definition in art. I.22/1, 2° (passage p-e2669a06c6dfe02ca721c345, labelled 'Art. I.22' by the index) is cited as context.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","On the definition, a construction company recovering its own invoices is not carrying on a collection 'activity', and collecting debts owed by enterprises is outside Book XIX, so the registration duty does not reach a business-to-business collection agency as such. A company that instructs an agency to collect from consumers should check that the agency is on the FPS Economy list (published on its website). This is an interpretation. The FPS Economy's own processing and retention of applicants' data (§§ 2-3) is not proposed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The royal decrees setting the registration conditions and rules, the third-party insurance conditions and the insurance conditions (art. XIX.6, § 4) are not archived and were not read.","LR5 improvement 2026-12-11: after reviews run-lr5-opus-p102-a and -b, the title and actor are limited to collection of consumer debts (art. I.22/1, 1°, the Book XIX definitions and the title 2 heading); the dossier now includes the criminal-record extract on request (§ 4, 4°) and the third-party insurance option (§ 4, 5°), both from the law of 3 May 2024; the FPS list publication moved from conditions to the action; the 1 September 2023 commencement was added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-10","evidenceIds":["e6"],"note":"Start of the present content of the registration file in Art. XIX.6 § 4, 4° and 5°, of the Code of Economic Law (Act of 3 May 2024). The duty to register itself applies from 1 September 2023. Transitional rules of the Acts of 4 May 2023 and 3 May 2024 are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d

- inputSha256: `38118484be441cc467156ac5810d5b74208c028651a95722506d2a9c9b811583`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e35ad3d33ff697a9944c7565 (context), economic-law-code-2013/p-553d4ab3628f061ff4b3e3c3 (cited), economic-law-code-2013/p-d119447efe3cdd8b4085ac34 (context), economic-law-code-2013/p-a87f52802d4aa10f5e07cfe3 (cited), economic-law-code-2013/p-3d3428f59f6ccf91b30eca45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d","kind":"obligation","title":"For each mode of exploitation, a copyright transfer or licence expressly sets the author's remuneration and the scope and duration of the transfer or licence, except for employee and qualifying commissioned works (Code of Economic Law art. XI.167 § 1, fourth paragraph)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"Voor elke exploitatiewijze moeten de vergoeding voor de auteur, de reikwijdte en de duur van de overdracht [2 of de licentie]2 uitdrukkelijk worden bepaald."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"In die gevallen zijn paragraaf 1, vierde tot zesde lid, en paragraaf 2 niet van toepassing."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-553d4ab3628f061ff4b3e3c3","quote":"(2)<W 2022-06-19/03, art. 4, 113; Inwerkingtreding : 01-08-2022>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"De artikelen XI.167 tot XI.167/5 zijn van dwingend recht."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a87f52802d4aa10f5e07cfe3","quote":"(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>"}],"actor":{"text":"The parties to a transfer or licence of an author's economic rights, in practice the acquiring company drafting the contract.","evidenceIds":["e1"]},"action":{"text":"Sets expressly, for each mode of exploitation, the author's remuneration and the scope and duration of the transfer or licence.","evidenceIds":["e1"]},"conditions":[{"text":"Arts. XI.167 to XI.167/5 are mandatory law (art. XI.167/6).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Not for works created under an employment contract or staff regulations (lk-f985e2d6-3b27-4d4d-9bf3-4854afcccf20) or on commission for a party in the non-cultural sector or advertising (lk-88cbc0f5-4bc4-4562-a179-8d6b48f53b71), where § 3 disapplies § 1, fourth to sixth paragraphs, and § 2.","evidenceIds":["e2"]}],"timing":[{"text":"Art. XI.167 was inserted by W 2014-04-19/60 (in force 1 January 2015) and its §§ 1-3 were amended or replaced by the Act of 19 June 2022 (W 2022-06-19/03, art. 4), in force 1 August 2022 according to the note; that Act's transitional provisions are not archived, so whether the 2022 wording applies to contracts concluded before 1 August 2022 is unknown.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-d626c736-0065-4664-bf0a-78f6a80de9c4; passages: p-553d4ab3628f061ff4b3e3c3, p-a87f52802d4aa10f5e07cfe3.","The consequence of a missing express term is not stated in the article and is not established here; together with the restrictive interpretation of § 1, third paragraph (lk-c8dd987b-551c-4930-bcc2-3ea594dae6a9), a mode of exploitation not expressly covered may be read as not transferred, but that is an interpretation.","Art. XI.167/6 (inserted by W 2022-06-19/03, in force 1 August 2022) makes arts. XI.167 to XI.167/5 mandatory law; arts. XI.167/1 to XI.167/4 (appropriate remuneration, transparency, contract adjustment, revocation) apply to exploitation contracts and are not stated here.","Special rules for computer programs and databases elsewhere in Book XI were not examined for this record.","For Flie: this concerns the company's own contracts with authors (plans, photographs, texts, logos); Flie has no function that depends on it.","Source: archived Justel consolidated Dutch text of the Code of Economic Law (economic-law-code-2013), copy updated to 4 August 2026; no versionId. Current force after 4 August 2026 and the French text were not checked.","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d626c736-0065-4664-bf0a-78f6a80de9c4, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. XI.167 § 1, fourth paragraph, express terms per mode of exploitation. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-08-01","evidenceIds":["e3","e5"],"note":"Start of the wording quoted in this record: the words \"of de licentie\" in Art. XI.167 § 1, the present § 3 and the insertion of Art. XI.167/6 of the Code of Economic Law by the Act of 19 June 2022, in force 1 August 2022. An earlier wording of Art. XI.167 applied from 1 January 2015. The transitional rules of the Act of 19 June 2022 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d626c736-0065-4664-bf0a-78f6a80de9c4","evidenceIds":["e1"],"note":"Atomic successor: the art. XI.167 § 1, fourth paragraph, express terms per mode of exploitation."}]}
```

## lk-286add53-0e76-4e5e-abb2-c91dffa6b62f

- inputSha256: `179bb0c5d7660c450f43c1ecfe1d3ebadbc54cdc86687c44270d4fb5983f7681`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-ce37a9f963e97323b24eb256 (context), economic-law-code-2013/p-e68f11b678cd511f4fdbb9cc (cited), economic-law-code-2013/p-51ecaaef5acdbec9cd5e5087 (context), economic-law-code-2013/p-5e14c876936f1aa7a406927a (context), economic-law-code-2013/p-569f04a18ce6833de7fe7511 (cited), economic-law-code-2013/p-1d6b6110c735a9e9f211518d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-286add53-0e76-4e5e-abb2-c91dffa6b62f","kind":"obligation","title":"A non-consumer that makes recurring transfers to a consumer's account (for example an employer paying wages) and is notified of the consumer's account switch must pay to the new account by the date the consumer indicated, or owe statutory interest for the delay (Code of Economic Law art. VII.62/7)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-e68f11b678cd511f4fdbb9cc","quote":"die geen consument zijn, de informatie hebben ontvangen zoals bedoeld in artikel VII.62/2"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-e68f11b678cd511f4fdbb9cc","quote":"dienen zij onverwijld, en uiterlijk op de door de consument aangeduide datum zoals bedoeld in artikel VII.62/2, hieraan gevolg te geven en de betalingen uit te voeren op de betaalrekening bij de ontvangende betalingsdienstaanbieder."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-e68f11b678cd511f4fdbb9cc","quote":"dienen deze betalers van terugkerende inkomende overschrijvingen aan de schuldeisers van rechtswege en onverwijld een vergoeding te betalen gelijk aan de wettelijke interestvoet voor de nalatigheidsperiode"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-e68f11b678cd511f4fdbb9cc","quote":"Deze aansprakelijkheid geldt niet in geval van overmacht."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-569f04a18ce6833de7fe7511","quote":"de in de toestemming vermelde betalers die terugkerende inkomende overschrijvingen naar een betaalrekening van een consument verrichten, in kennis stellen van de gegevens betreffende de betaalrekening van de consument bij de ontvangende betalingsdienstaanbieder"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-e68f11b678cd511f4fdbb9cc","quote":"(1)<Ingevoegd bij W 2017-12-22/14, art. 26, 057; Inwerkingtreding : 01-02-2018>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-e68f11b678cd511f4fdbb9cc","quote":"Desgevallend dienen deze begunstigden en betalers de kosten te dragen die rechtstreeks voortvloeien uit de niet naleving van het vorige lid."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-1d6b6110c735a9e9f211518d","quote":"(1)<Ingevoegd bij W 2017-12-22/14, art. 21, 057; Inwerkingtreding : 01-02-2018>"}],"actor":{"text":"A payer that is not a consumer and makes recurring incoming transfers to a consumer's payment account, notified by the receiving payment service provider of the consumer's new account details under the account-switching procedure.","evidenceIds":["e1","e5"]},"action":{"text":"Follows the notification without delay and at the latest on the date indicated by the consumer, making the payments to the account at the receiving payment service provider.","evidenceIds":["e2"]},"conditions":[{"text":"Otherwise the payer owes the creditor, by operation of law and without delay, compensation equal to the statutory interest rate for the period of default, and bears the costs directly resulting from the failure.","evidenceIds":["e3","e7"]}],"exceptions":[{"text":"No liability in case of force majeure.","evidenceIds":["e4"]}],"timing":[{"text":"In force from 1 February 2018 according to the amendment note.","evidenceIds":["e6"]}],"limitations":["Research package rq-fad2047128da1e82cbd9d162ca7566b2. The notification duty of the receiving payment service provider is art. VII.62/2 § 5 4° (in p-569f04a18ce6833de7fe7511, same package). The same article bars creditors of recurring direct debits who do not follow the switch from charging costs or interest; that branch is not summarised here.","That an employer paying wages by recurring transfer is such a payer is a reading of the text, not stated in it; wage-payment rules (Wage Protection Act of 12 April 1965) were not re-read.","For Flie: when a worker reports a new bank account, the payroll file Flie prepares should use the new account from the date given; Flie does not execute payments and the account details are personal data to be handled under the company's privacy rules.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-01","evidenceIds":["e6","e8"],"note":"Start that Justel shows for the insertion of Arts. VII.62/2 and VII.62/7 of the Code of Economic Law by the Act of 22 December 2017. The change of Art. VII.62/2 on 9 August 2018 concerns only § 6, which is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-293817a7-2025-43ff-afe7-94b0b78ba7a2

- inputSha256: `04faa381e36d3e5b4f03611b9f5823d4638a59437dad26b3cfbbbc6a5c6a7056`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-f71439c8a21fadc8a13bd4cd (context), economic-law-code-2013/p-64238afe197903fcd8e34bac (cited), economic-law-code-2013/p-a0da0b0bf1d9e0b20c4f4482 (cited), economic-law-code-2013/p-60c2d08ca5a4a477c4ca9aed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-293817a7-2025-43ff-afe7-94b0b78ba7a2","kind":"obligation","title":"Before an on-premises consumer contract, the enterprise gives clear information on the main characteristics, its identity with company number and address, the total price including taxes (or how it is calculated) and payment and execution terms (Code of Economic Law art. VI.2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"Vooraleer een consument wordt gebonden door een andere overeenkomst dan een overeenkomst op afstand of een buiten verkoopruimten gesloten overeenkomst"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam, het geografische adres waar zij gevestigd is en haar telefoonnummer"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"de totale prijs van het product, met inbegrip van alle belastingen"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"als door de aard van het product de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"desgevallend, de wijze van betaling, levering, uitvoering, de termijn waarbinnen de onderneming zich verbindt het product te leveren en het beleid van de onderneming inzake klachtenbehandeling"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"indien die informatie al niet duidelijk is uit de context"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-64238afe197903fcd8e34bac","quote":"de voornaamste kenmerken van het product"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-a0da0b0bf1d9e0b20c4f4482","quote":"(8)<W 2026-07-22/06, art. 5, 148; Inwerkingtreding : 27-09-2026>"}],"actor":{"text":"An enterprise contracting with a consumer other than at a distance or off its business premises (for a construction company: typically a contract concluded at its own office or showroom).","evidenceIds":["e1"]},"action":{"text":"Gives the consumer, clearly and comprehensibly and before the consumer is bound, at least the main characteristics of the product, its identity including company number, trade name, geographic address and telephone number, the total price including all taxes and, where relevant, the payment, delivery and execution terms, the delivery or performance deadline and the complaints policy.","evidenceIds":["e2","e3","e5","e7"]},"conditions":[{"text":"Information already clear from the context need not be repeated.","evidenceIds":["e6"]}],"exceptions":[{"text":"Where the nature of the product means the price cannot reasonably be calculated in advance, the manner in which the price will be calculated is given instead of a total price.","evidenceIds":["e4"]}],"timing":[{"text":"Before the consumer is bound by the contract or offer. The list was amended with effect from 27 September 2026 (conformity-guarantee notice, repairability score and related items).","evidenceIds":["e1","e8"]}],"limitations":["Research package rq-4e76a035358951e1333980724d68253d. The amendment notes (3) to (8) of art. VI.2 are in the following passage p-a0da0b0bf1d9e0b20c4f4482 (context). Distance and off-premises contracts have their own lists in arts. VI.45 and VI.64 (separate propositions).","Items 5 and 8 to 14 (legal conformity guarantee notice, digital elements, software updates, repairability score, spare parts, commercial durability guarantee, after-sales service) concern goods and digital products; they were not analysed item by item. The harmonised notice format comes from Implementing Regulation (EU) 2025/1960, referred to in art. VI.2/2 and not archived.","For Flie: a quotation or work order addressed to a private customer could show the company number, address, telephone number, total price including VAT and the payment and execution terms; Flie must not claim that a quotation fulfils art. VI.2. Whether a renovation or construction contract signed at the customer's home is instead an off-premises contract (art. VI.64) depends on the facts.","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-27","evidenceIds":["e8"],"note":"Start of the present list in Art. VI.2 of the Code of Economic Law, whose amendment the record mentions (Act of 22 July 2026). The items quoted here carry no later marker than the insertion of the article on 31 May 2014, so they already applied before; the list as a whole was different."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-34ddb63c-4703-4e0b-983a-14a533d74292

- inputSha256: `f9eb9831b02313c852362219d7a32813e21365a21dda7aef034e4809cbf2cd3b`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-8b43f218d3d168cc49142f7b (context), economic-law-code-2013/p-056ba9c16d13df368665ca9f (cited), economic-law-code-2013/p-cd63fd415bee3db57bd56079 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34ddb63c-4703-4e0b-983a-14a533d74292","kind":"obligation","title":"On termination of a qualified electronic archiving contract the provider has no retention right over the data, must ask by registered mail what to do with them, may destroy them after three months without answer, and must return or transfer them in a readable form (Code of Economic Law art. XII.38)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"kan de verlener van een gekwalificeerde elektronische archiveringsdienst tegenover de gebruiker van de dienst geen retentierecht op de gegevens aanvoeren."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"vraagt de verlener van een gekwalificeerde elektronische archiveringsdienst in een aangetekende zending, gericht aan de gebruiker van de dienst, wat er dient te gebeuren met de gegevens die hem werden toevertrouwd."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"Bij gebreke van antwoord van de gebruiker van de dienst binnen de drie maanden na de in het eerste lid bedoelde vraag, kan de dienstverlener overgaan tot vernietiging van de gegevens"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"behoudens uitdrukkelijk verbod van een gerechtelijke overheid of een bevoegd bestuur"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"binnen een redelijke termijn en in een leesbare en bruikbare vorm"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"Ingevoegd bij W 2016-07-21/40, art. 25, 037; Inwerkingtreding : 28-09-2016"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-056ba9c16d13df368665ca9f","quote":"onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector"}],"actor":{"text":"Provider of a qualified electronic archiving service whose contract with a user (for example a company archiving its records) ends for any reason.","evidenceIds":["e1","e2"]},"action":{"text":"May not claim a retention right over the data; asks the user by registered mail what must happen with the entrusted data and, on request, returns them or transfers them to another provider within a reasonable time in a readable and usable form agreed with the user.","evidenceIds":["e1","e2","e5"]},"exceptions":[{"text":"Destruction is excluded where a judicial or competent administrative authority expressly prohibits it, and subject to the public-sector archives rules.","evidenceIds":["e4","e7"]}],"timing":[{"text":"If the user does not answer within three months of the registered-mail question, the provider may destroy the data.","evidenceIds":["e3"]},{"text":"In force from 28 September 2016.","evidenceIds":["e6"]}],"limitations":["Research package rq-11c4b835759d407027c87cf02a655f4b. Art. XII.36 (cessation of a qualified provider's activity) in the same package was read but not proposed; it concerns the provider's duties towards the supervisory body.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","For a company using a qualified archive provider, the three-month window means an unanswered letter can lead to destruction of records still under a retention duty; the company's own retention obligations are not changed by this article. This is an interpretation.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-09-28","evidenceIds":["e6"],"note":"Start that Justel shows for the insertion of Art. XII.38 of the Code of Economic Law by the Act of 21 July 2016 (commencement by royal decree of 14 September 2016). The quoted parts carry no later marker. That Act and its transitional rules are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-34df206e-03fe-46a5-a774-3825e0055d61

- inputSha256: `60f5a27a114111e751c3854965e49f8f0b7338aea63df6c33e46ee2401059696`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-da731f6f2779a552d2467c27 (context), economic-law-code-2013/p-9aa71b45078ca770e08397ad (cited), economic-law-code-2013/p-d67c526ef7f6d5230d56ce18 (context), economic-law-code-2013/p-60e437bbe9db01a9118aaf24 (cited), economic-law-code-2013/p-bab0aa799dbf90193488db04 (cited), economic-law-code-2013/p-71dcf1325456ea3fb3f61659 (context), economic-law-code-2013/p-84b8fe1a2d2a46657e917a6c (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (context), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34df206e-03fe-46a5-a774-3825e0055d61","kind":"financial","title":"Breaching Book VI in bad faith is punished with a level-3 sanction, except for the provisions with their own penalties and art. VI.104 (Code of Economic Law art. XV.84)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-9aa71b45078ca770e08397ad","quote":"Met een sanctie van niveau 3 worden gestraft, zij die te kwader trouw de bepalingen van boek VI van dit Wetboek"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-9aa71b45078ca770e08397ad","quote":"met uitzondering van de inbreuken bedoeld in artikel VI. 104."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-9aa71b45078ca770e08397ad","quote":"XV.86 en XV.126"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-9aa71b45078ca770e08397ad","quote":"W 2023-11-05/07, art. 59, 123; Inwerkingtreding : 21-12-2023"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"de sanctie van niveau 3 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 25 000 euro of tot 6 % van de totale jaaromzet"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-bab0aa799dbf90193488db04","quote":"bedraagt het maximumbedrag van de geldboete 2 miljoen euro"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-60e437bbe9db01a9118aaf24","quote":"De bepalingen van Boek I van het Strafwetboek"},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1."},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek"},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald"},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1"}],"actor":{"text":"Any person who breaches Book VI of the Code or its implementing decrees in bad faith.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level-3 sanction.","evidenceIds":["e1"]},"exceptions":[{"text":"Excluded: provisions penalised by arts. XV.85, XV.85/1, XV.86 and XV.126, and infringements of art. VI.104 (unfair market practices between undertakings).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Current wording since the law of 5 November 2023, in force 21 December 2023.","evidenceIds":["e4"]}],"quantities":[{"text":"Nominal amount in the Code: level 3 is a criminal fine of EUR 26 to EUR 25,000 or, if higher, up to 6% of total annual turnover in the last closed financial year before the fine is imposed; where no turnover information is available the maximum is EUR 2 million (art. XV.70 §§ 1 and 2).","evidenceIds":["e5","e6","e7"]},{"text":"Reading under the Criminal Code from 1 September 2026 (art. XV.69 applies Book I of the Criminal Code to the Code's infringements): Criminal Code art. 78 § 1, first paragraph, 9° reads a special-law penalty whose maximum is a fine above EUR 25, where the penalty is not described as a level 1 to 8 penalty, as a level-1 penalty, and its second paragraph multiplies the minimum and maximum fine set in the special law by 8 unless the facts predate the Code's entry into force: EUR 208 to EUR 200,000 for facts from 1 September 2026 (own arithmetic). For earlier facts the amount is increased by the opdeciemen in force at the time of the facts (art. 1 of the Act of 5 March 1952). Under art. 78 § 6 the court imposes no heavier penalty than the special law sets. Whether the turnover-based maximum and the EUR 2 million cap are also multiplied is not stated and stays unknown.","evidenceIds":["e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-f6de294eaa8ee8abb8fbc0cecbf0356c. Art. XV.70 (passage p-bab0aa799dbf90193488db04, outside the package) is cited as context for the fine ranges; it was last replaced by the law of 8 May 2022, in force 28 May 2022.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Fine amounts: art. XV.70 gives the nominal amounts; Criminal Code art. 78 (Act of 29 February 2024 introducing Book I, in force 1 September 2026 under its art. 38) governs how a special-law fine is read and multiplied (see quantities). No archived text expressly says whether the Code of Economic Law's own 'sanctie van niveau' scale counts as a penalty 'omschreven als een straf van niveau 1 tot 8' in the sense of art. 78; unlike the Social Penal Code (art. 101/3), the Code of Economic Law has no archived provision equating its levels with the Criminal Code levels, and the Acts of 3 and 30 March 2026 harmonising legislation with the Criminal Code, as archived, do not amend art. XV.70. The art. 78 reading is therefore the text's reading, not a settled amount; do not display a payable amount. The opdeciemen applicable to facts before 1 September 2026 are not computed here. Whether an administrative fine or settlement (arts. XV.60/1 ff., XV.61) is used instead was not researched.","'Bad faith' is not defined in the passage. Art. XV.84 covers bad-faith breaches of Book VI and its implementing decrees generally, so on its wording a bad-faith breach of a provision listed in art. XV.83 falls under this level-3 sanction rather than the level-2 sanction of art. XV.83, subject only to the exclusions stated; that reading was not verified in case law.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w9-9ae3-a and -b, package lp-9ae33530616fa4a69898429a) found the fine stated as the nominal art. XV.70 amount although Criminal Code art. 78 applies from 1 September 2026; the quantity now states the nominal amount with the last-closed-financial-year basis and the EUR 2 million cap of art. XV.70 § 2, and separately the art. 78 reading (level 1, amounts times 8 for facts from 1 September 2026, opdeciemen for earlier facts), with the application to the Code's own level scale and to the turnover ceiling left unknown.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e13","e4"],"note":"Latest start among the parts this record states: the reading of the fine under Art. 78 of the new Criminal Code, in force from 1 September 2026 (Art. 38 of the Act of 29 February 2024). Art. XV.84 has its present wording since 21 December 2023. The fine amounts of Art. XV.70 apply since 28 May 2022, so the offence was already punishable with these nominal amounts before 1 September 2026. Art. 78 keeps the older surcharge for earlier facts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd

- inputSha256: `d7704bf747ac5e05f85cff93bd569868e3e815c70037e92adcff8a6044b7e2bd`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-d28563fbd22cdab8c909bdcd (context), economic-law-code-2013/p-4cd6bfec28816eb40214cf42 (cited), economic-law-code-2013/p-eecbf18074f3cb448e70b4e7 (context), economic-law-code-2013/p-b05c39d340e12e38068c6d59 (cited), economic-law-code-2013/p-dae2b42cdcf402eb7ff8b534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd","kind":"obligation","title":"Code of Economic Law, art. VII.134, § 1: how a mortgage credit agreement is signed, by hand or electronically, with an extra statement by the consumer for certain credits with a movable purpose","actor":{"text":"The lender, the consumer and any other party to a mortgage credit agreement.","evidenceIds":["e1"]},"action":{"text":"Conclude the credit agreement by the handwritten or electronic signature of all contracting parties, on a durable medium that contains all contract terms and the statements of the article.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An electronic signature is a qualified electronic signature or a qualified electronic seal within Regulation (EU) No 910/2014, or another electronic signature that ensures the identity of the parties, their consent to the content of the agreement and its integrity.","evidenceIds":["e3","e4"]},{"text":"In a dispute the lender proves that the other electronic signature actually does this.","evidenceIds":["e5"]},{"text":"For a credit line with a movable purpose that is subject to the right of withdrawal, the consumer writes before the signature \"Gelezen en goedgekeurd voor... euro op krediet\", with the amount of the credit.","evidenceIds":["e6"]},{"text":"For any other credit agreement with a movable purpose that is subject to the right of withdrawal, the consumer writes before the signature \"Gelezen en goedgekeurd voor... euro terug te betalen\", with the total amount to be repaid.","evidenceIds":["e7"]},{"text":"In both of these cases the consumer states the date and the exact address where the contract is signed.","evidenceIds":["e8"]},{"text":"Every contracting party with a distinct interest receives a copy of the agreement.","evidenceIds":["e9"]}],"timing":[{"text":"The present article applies from 1 December 2016 (Act of 22 April 2016). The wording on qualified signatures and other electronic signatures applies from 4 May 2017 (Act of 18 April 2017).","evidenceIds":["e10","e11"]}],"limitations":["The King may set criteria for the other electronic signature. No such royal decree was found in the texts read, so whether criteria exist is UNKNOWN.","Which credits are subject to the right of withdrawal was not examined.","This is a rule for mortgage credit. It is not a general rule for contracts or for the confirmation of works, and it does not show what the signature of a construction customer proves.","Read in the archived Dutch consolidation of the Code, updated to 4 August 2026. The Official Gazette texts and later amendments were not read.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE","regulatoryIds":["REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : \"Gelezen en goedgekeurd voor... euro op krediet.\""},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : \"Gelezen en goedgekeurd voor... euro terug te betalen.\""},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-4cd6bfec28816eb40214cf42","quote":"Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(2)<W 2017-04-18/03, art. 11, 046; Inwerkingtreding : 04-05-2017>"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-b05c39d340e12e38068c6d59","quote":"(3)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>"}],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-10-20","evidenceIds":["e10","e11","e12"],"note":"Start of the words \"duurzame gegevensdrager\" in Art. VII.134 § 1 of the Code of Economic Law, the latest marker in the quoted parts. The wording on electronic signatures applies from 4 May 2017 and the rest from 1 December 2016. Transitional rules of the amending Acts are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3f226855-2631-4a74-9d28-62ea568e3d9f

- inputSha256: `ea0e43cf48b9279a0884bf5d34d9a25cbab809efb1737426aed4e089e3213526`
- dependencyDigests: `{"lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080": "d36454f45e6d52cb4c3e5087aab6458af2445c97cbfc62accd0ac0e0da9fe1cd"}`
- passages: economic-law-code-2013/p-973bc229c44a534bfe2858a2 (context), economic-law-code-2013/p-6d8df4f7a057398820f3eded (cited), economic-law-code-2013/p-33928fffd760cb8a5204a764 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3f226855-2631-4a74-9d28-62ea568e3d9f","kind":"obligation","title":"From 1 May 2027, except for contracts of one month or less, the enterprise informs the consumer on a durable medium of the coming tacit renewal and the right to object, at the latest 15 days before the objection deadline (Code of Economic Law art. VI.91 § 1/1)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"de uiterste datum bedoeld in paragraaf 1, derde lid."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-6d8df4f7a057398820f3eded","quote":"(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>"}],"actor":{"text":"An enterprise whose fixed-term service contract (or sale of goods and services) with a consumer will be tacitly renewed.","evidenceIds":["e1","e3"]},"action":{"text":"Informs the consumer clearly, understandably and unambiguously of the coming tacit renewal and of the possibility to object, on a durable medium, at the latest fifteen days before the objection deadline stated in the clause under § 1, third paragraph.","evidenceIds":["e3","e4","e5"]},"exceptions":[{"text":"Not for contracts concluded for a duration of one month or less (the extraction renders the word 'een' as HTML entities, so the quote stops before it).","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the Act of 20 April 2026 (W 2026-04-20/10, art. 5), in force 1 May 2027 according to the note; not yet in force at the research date. That Act's transitional provisions are not archived, so whether the duty applies to contracts concluded before 1 May 2027 whose renewal falls after that date is unknown.","evidenceIds":["e6"]}],"quantities":[{"text":"At least 15 days before the objection deadline; contracts of one month or less excluded.","evidenceIds":["e4","e2"]}],"limitations":["Split in LR5 from lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830; passages: p-6d8df4f7a057398820f3eded.","Whether the King's power under § 3 to exempt from 'the obligations of §§ 1 and 2' also covers § 1/1 is not stated in the text and is unknown.","Art. VI.90/1 extends Chapter 9 to associations of co-owners with 75% or more non-professional lots (lk-a022330b-2e4e-42cc-8ede-127c68b6860f).","Depends on the objection deadline stated in the clause under § 1 (lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080).","For Flie: if Flie ever manages recurring maintenance contracts for private customers, it could show a reminder date from 1 May 2027; Flie has no such contract feature (not verified against the code).","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction renders two words of § 1/1 with HTML numeric entities ('&#1097;&#1097;n', 'v&#1107;&#1107;r'); quotes avoid them.","LR5 improvement 2026-12-16: split from the compound record lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.91 § 1/1 pre-renewal warning duty from 1 May 2027. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-05-01","evidenceIds":["e6"],"note":"Future rule: Justel shows 1 May 2027 as the start of Art. VI.91 § 1/1 of the Code of Economic Law, inserted by Art. 5 of the Act of 20 April 2026. The transitional rules of that Act are not archived, so its effect on running contracts is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-b2ef6fd4-3161-41b4-b65a-624d09ea7830","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.91 § 1/1 pre-renewal warning duty from 1 May 2027."},{"type":"DEPENDS_ON","target":"lk-d33cef2a-fe1b-4a6d-9b5b-9c1af271b080","evidenceIds":["e5"],"note":"The warning deadline is counted from the objection deadline stated in the clause under § 1, third paragraph."}]}
```

## lk-45e34c8b-b8c5-4724-9d99-3c41b88f3a6e

- inputSha256: `0590b15e0d2a76196995b8b313506162041a52b448572a32e1d5cefbad19593e`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-df7891456b66d9c743503c8b (context), economic-law-code-2013/p-a8624e503fbdbb5b122e4668 (cited), economic-law-code-2013/p-47778764151caf8cc7c8e06d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45e34c8b-b8c5-4724-9d99-3c41b88f3a6e","kind":"prohibition","title":"Amicable collection of a debt by an undertaking from a person who is not the debtor is prohibited (Code of Economic Law art. XIX.5)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-a8624e503fbdbb5b122e4668","quote":"is de minnelijke invordering van schulden door een onderneming bij een persoon die niet de schuldenaar is, verboden."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-a8624e503fbdbb5b122e4668","quote":"Onverminderd de artikelen VI.92 tot VI.103"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a8624e503fbdbb5b122e4668","quote":"W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023"}],"actor":{"text":"Undertaking recovering a consumer debt amicably (without court proceedings).","evidenceIds":["e1"]},"action":{"text":"Does not pursue amicable recovery of the debt from a person who is not the debtor, for example a family member or the occupant of the renovated home who did not contract.","evidenceIds":["e1"]},"conditions":[{"text":"Applies without prejudice to the unfair commercial practices rules of arts. VI.92 to VI.103.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 September 2023.","evidenceIds":["e3"]}],"limitations":["Research package rq-6a09138403d9789dcb00d10c94785933.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","Book XIX title 1 was inserted by the law of 4 May 2023 and applies from 1 September 2023; transitional rules for debts or contracts predating that date were not located in this batch.","Placed in Book XIX title 2 (amicable collection of consumer debts); the article's wording is not limited to professional collectors. Guarantors and co-debtors who are themselves debtors are outside the prohibition on its wording; this was not verified in case law.","Penalty: level 4 (art. XV.125/2/2); civil sanction: consumer freed from the damages clause (art. XIX.15).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e3"],"note":"Start that Justel shows for the insertion of Art. XIX.5 of the Code of Economic Law by the Act of 4 May 2023; the quoted parts carry no later marker. For contracts or debts from before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The approved record lk-a649bfb5-04e6-4069-b7da-637f90ad5b64 reports, from the Chamber text of the bill, a later start of 1 December 2023 for contracts concluded earlier; not checked here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47096dfb-4378-4964-9d74-22a0592bdea5

- inputSha256: `847294fba3364cc9b6ec0a221f344d56190ed46ea1fe2540584d55f5b8a06ee8`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-1e12d050dea5da0f095509d8 (context), economic-law-code-2013/p-a40a20fe3610be396ca8f5f3 (cited), economic-law-code-2013/p-ff61b3eb2a97056e4bad30b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47096dfb-4378-4964-9d74-22a0592bdea5","kind":"definition","title":"Chapter 6 of Book VI Title 3 (unfair terms in consumer contracts) also applies to contracts between an enterprise and an association of co-owners whose common-part shares are 75% or more allotted to lots that cannot have a professional use (Code of Economic Law art. VI.81/1, from 31 March 2024)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-a40a20fe3610be396ca8f5f3","quote":"Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-a40a20fe3610be396ca8f5f3","quote":"bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-a40a20fe3610be396ca8f5f3","quote":"waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-a40a20fe3610be396ca8f5f3","quote":"HOOFDSTUK 6. - [1 Onrechtmatige bedingen"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-a40a20fe3610be396ca8f5f3","quote":"(1)<Ingevoegd bij W 2024-02-09/19, art. 19, 129; Inwerkingtreding : 31-03-2024>"}],"actor":{"text":"Scope rule, not a duty: it concerns an enterprise contracting with an association of co-owners (vereniging van mede-eigenaars, Civil Code art. 3.86) of a building or group of buildings in forced co-ownership.","evidenceIds":["e1","e2"]},"action":{"text":"Chapter 6 of Title 3 (unfair terms, arts. VI.82 to VI.87) also applies to contracts between an enterprise and such an association where 75% or more of its shares in the common parts are allotted to lots that, under the statutes of the co-ownership, cannot have a professional use.","evidenceIds":["e1","e4","e3"]},"timing":[{"text":"Inserted by the Act of 9 February 2024 (W 2024-02-09/19), in force 31 March 2024 according to the note; that Act's transitional provisions are not archived, so whether the extension applies to contracts concluded (or renewed) before 31 March 2024 is unknown.","evidenceIds":["e5"]}],"quantities":[{"text":"75% or more of the shares in the common parts allotted to lots that cannot have a professional use.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717; passages: p-a40a20fe3610be396ca8f5f3.","The text extends only Chapter 6; it does not treat the association as a consumer for other chapters. The parallel extension of Chapter 9 (tacit renewal, art. VI.90/1) is lk-a022330b-2e4e-42cc-8ede-127c68b6860f, and the business-to-business Title 3/1 for associations with more than 25% professional lots (art. VI.91/1 § 3) is lk-f3a2e667-6616-4dfa-9879-69300bb46639. On their wording the 75% and 25% thresholds appear complementary; that reading is not confirmed by other sources.","Whether a lot 'cannot have a professional use' follows from the statutes of the co-ownership (overeenkomstig de statuten); Flie must not derive the classification automatically. A customer record for an association of co-owners could hold the company's own classification to choose the applicable contract template.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","LR5 improvement 2026-12-16: split from the compound record lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.81/1 extension of the consumer unfair-terms chapter to associations of co-owners. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-31","evidenceIds":["e5"],"note":"Start that Justel shows for the insertion of Art. VI.81/1 of the Code of Economic Law. The transitional rules of the Act of 9 February 2024 are not archived, so its effect on contracts concluded earlier is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a9ce7f43-bdbe-4444-aef8-95df8cf1c717","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.81/1 extension of the consumer unfair-terms chapter to associations of co-owners."}]}
```

## lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca

- inputSha256: `451c62eaebfd6c4570465e3b283a67ffe5c0dcb54247d00ec9e434e61776a4df`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0328e412d586d75d3085e1a5 (cited), economic-law-code-2013/p-bad31b9a2d3d16c2d9c6bc5b (context), economic-law-code-2013/p-c637d7f881f5609fff16edad (context), economic-law-code-2013/p-3f6edba020192e7c75d858ca (cited), economic-law-code-2013/p-05679021c8c8cf0f052094e5 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-d630480dd0da528a6e4ae49d (context), economic-law-code-2013/p-71961c3fd561e5e2a55f1a68 (cited), economic-law-code-2013/p-1cd3f7e6f685614647c23874 (context), economic-law-code-2013/p-f07e36a688759bc5362bcd32 (cited), economic-law-code-2013/p-3c1f283ae12edd36b6b863a0 (context), email-advertising-royal-decree-2003-04-04/p-b6a8293c03a3e6aae6091354 (context), email-advertising-royal-decree-2003-04-04/p-945a93915a0e24d5fe9c346b (cited), email-advertising-royal-decree-2003-04-04/p-861aea5805f23d9f547c7603 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca","kind":"prohibition","title":"Using electronic mail for advertising is prohibited without the addressee's prior, free, specific and informed consent, save for exceptions the King provides (Code of Economic Law art. XII.13, par. 1)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Het gebruik van elektronische post voor reclame is verboden zonder de voorafgaande, vrije, specifieke"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"toestemming van de geadresseerde van de boodschappen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid."},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII gelden de volgende definities :"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"elektronische post : tekst-, spraak, geluids- of beeldbericht dat over een openbaar communicatienetwerk wordt verzonden en in het netwerk of in de eindapparatuur van de ontvanger kan worden opgeslagen tot het door de afnemer wordt opgehaald;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"reclame : elke vorm van communicatie bestemd voor het direct of indirect promoten van de goederen, diensten of het imago van een onderneming, organisatie of persoon"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"Voor de toepassing van Boek XII vormt het volgende op zich geen reclame :"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"informatie die rechtstreeks toegang geeft tot de activiteit van een onderneming, organisatie of persoon, in het bijzonder een domeinnaam of een elektronisch postadres;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-3f6edba020192e7c75d858ca","quote":"mededelingen die onafhankelijk en in het bijzonder zonder financi"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"Zij is niet van toepassing op :"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-71961c3fd561e5e2a55f1a68","quote":"Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi"},{"id":"e14","sourceId":"economic-law-code-2013","passageId":"p-f07e36a688759bc5362bcd32","quote":"op de toelating van ongevraagde reclame via elektronische post."},{"id":"e15","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :"},{"id":"e16","sourceId":"email-advertising-royal-decree-2003-04-04","passageId":"p-945a93915a0e24d5fe9c346b","quote":"eerste lid van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij"},{"id":"e17","sourceId":"economic-law-code-2013","passageId":"p-0328e412d586d75d3085e1a5","quote":"Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014"}],"actor":{"text":"Anyone who uses electronic mail for advertising, in practice the sender of the advertising, for example a company e-mailing customers or prospects about its services; the prohibition is worded impersonally.","evidenceIds":["e1"]},"action":{"text":"Does not use electronic mail for advertising without the prior, free, specific and informed consent of the addressee of the messages.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Definitions for Book XII (art. I.18): electronic mail is any text, voice, sound or image message sent over a public communications network that can be stored in the network or in the recipient's terminal equipment until collected (which on its wording covers SMS); advertising is any form of communication intended to promote, directly or indirectly, the goods, services or image of an undertaking, organisation or person pursuing a commercial, industrial or craft activity or a regulated profession; information giving direct access to the activity (such as a domain name or e-mail address) and communications compiled independently, in particular without financial consideration, are not in themselves advertising.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Scope: art. XII.13 sits in Book XII, Title 1, Chapter 4 (advertising). Title 1 regulates certain legal aspects of information-society services and does not apply to taxes, to questions concerning those services that are governed by the legislation protecting privacy and the processing of personal data, to cartel law, nor to the notarial, court-representation and gambling services listed in art. XII.1, par. 2.","evidenceIds":["e10","e11","e12"]},{"text":"A service provider established in Belgium must meet the requirements applicable in Belgium (art. XII.3, first paragraph). The internal-market clause of art. XII.3 does not apply to the permissibility of unsolicited advertising by electronic mail (art. XII.4, third paragraph, 5°; the archive extraction labels that passage XII.3).","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"The King may, on the joint proposal of the Minister and the Minister of Justice, provide exceptions to this prohibition (art. XII.13, par. 1, second paragraph). The royal decree of 4 April 2003, art. 1, exempts a service provider from asking prior consent (1°) from its own customers under three cumulative conditions and (2°) from legal persons whose electronic contact details used are impersonal; each exception is a separate proposition (lk-7d95b2a1-8ba1-4ef1-98e1-3ab652d761e0, lk-5a83f675-4851-4c11-aed6-c6a4abcb4245) linked to this record. The decree derogates from art. 14, par. 1, first paragraph of the Act of 11 March 2003; its continued effect under art. XII.13 is unknown.","evidenceIds":["e3","e15","e16"]}],"timing":[{"text":"Art. XII.13 was inserted by the Act of 15 December 2013 (art. 3) and is in force from 31 May 2014.","evidenceIds":["e17"]}],"limitations":["Research package rq-ddb773a439f7cab7b071586ca91b4b58 (art. XII.13); scope, definition and internal-market passages added in the LR5 improvement.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date and any later amendment were not verified against the Belgian Official Gazette. The Justel markers show art. XII.13 unchanged since its insertion by the Act of 15 December 2013.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-word. Read the original article before relying on the wording.","Transitional rules: art. XII.13 was inserted by art. 3 of the Act of 15 December 2013 and applies from 31 May 2014; it took over the rules of art. 14 of the Act of 11 March 2003 on certain legal aspects of information-society services. Neither that Act nor the Act of 15 December 2013 (with any transitional provision on existing consents, address lists and implementing decrees) is archived, so how consents or lists gathered before 31 May 2014 are treated is unknown.","The per-message objection information and electronic means (par. 2), the sending prohibitions (par. 3) and the provider's burden of proving that advertising was requested (par. 4) are separate propositions (lk-98f548ef-e087-42a9-be2a-eb7784e582bd, lk-cdedd3e8-1a01-49f4-8ca3-d94ba36a985e, lk-973f755b-4cb3-4152-bdb0-efc242572835).","The text addresses the dienstverlener (art. I.18, 3°: a natural or legal person providing an information-society service, defined in I.18, 1°). Art. XII.12 speaks of advertising that forms part of or itself constitutes an information-society service, and art. XV.120 punishes 'those who send advertising by electronic mail' in breach of art. XII.13; treating any undertaking, such as a construction company, that e-mails its own advertising as covered is an interpretation, not stated in so many words.","Sanctions (context, not part of this rule): art. XV.120 (p-68957417207ae746d1e8a67b) punishes with a level 3 sanction those who send advertising by electronic mail in breach of art. XII.13, and art. XV.121 (p-e01e7e8d83b1b67a5008a34a) with a level 4 sanction those who breach art. XII.13 in bad faith; the levels are defined in art. XV.70. Enforcement practice was not researched.","Art. XII.1, par. 1 says Chapter 4 (which holds art. XII.13) partly transposes Directive 2009/136/EC, which amended Directive 2002/58/EC; art. XII.1, par. 2, 2° excludes from Title 1 questions governed by the privacy and data-protection legislation. How this exclusion bears on art. XII.13, and the overlap with the GDPR and the Data Protection Authority's guidance, were not researched.","For Flie: any customer or prospect mailing feature would need recorded consent or a documented exception. Whether a given message is advertising is judged against art. I.18, 6° and its listed non-advertising communications; borderline service messages remain the company's interpretation.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa, which two blind Opus initial reviews (run-lr5-opus-w7-01ed-a and -b, package lp-01ed28393ed2074e575c474c) found bundled independently amendable rules; this record states one of them (the prior-consent prohibition of par. 1). The definitions of art. I.18 for Book XII, the Title 1 scope and exclusions of art. XII.1, par. 2 and the transitional position are now stated. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e17"],"note":"Start that Justel shows for the insertion of Art. XII.13 of the Code of Economic Law by the Act of 15 December 2013, and of the quoted definitions and scope articles of Book XII. No later marker touches the quoted parts. That Act and its transitional rules are not archived; an earlier Act (11 March 2003) held similar rules before. The royal decree of 4 April 2003 quoted for the exceptions is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ca8c131-3ff0-4e49-a2a0-ffcbd489e3fa","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived texts."}]}
```

## lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd

- inputSha256: `a22aab68375116f8822635af275ca291938b0e8676c9a2ce030653e309a64084`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-be812b72efb768f28ca6592f (context), economic-law-code-2013/p-13b574d039c612fb065158b5 (cited), economic-law-code-2013/p-36679ab9f80306b404152745 (context), economic-law-code-2013/p-1440707e4810ba6952d54a3a (context), economic-law-code-2013/p-3e8bd2af7a4476542a7e9c99 (cited), economic-law-code-2013/p-de8b9c97e706f460659482d3 (context), economic-law-code-2013/p-0c49b71a6b22508942b38e51 (context), economic-law-code-2013/p-43d183af5b03b7124d602785 (cited), economic-law-code-2013/p-e2df9b101c169d0446a54fd0 (context), economic-law-code-2013/p-d630480dd0da528a6e4ae49d (context), economic-law-code-2013/p-71961c3fd561e5e2a55f1a68 (cited), economic-law-code-2013/p-1cd3f7e6f685614647c23874 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd","kind":"obligation","title":"An information society service provider must make the contract terms and general conditions available to the client in a way that lets the client store and reproduce them; no derogation between non-consumers or exclusion for e-mail-only contracts is listed for this duty (Code of Economic Law art. XII.7 § 2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-13b574d039c612fb065158b5","quote":"De contractuele bepalingen en de algemene voorwaarden van het contract moeten de afnemer op een zodanige wijze ter beschikking worden gesteld dat hij deze kan opslaan en weergeven."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-3e8bd2af7a4476542a7e9c99","quote":"Ten aanzien van de consumenten heeft de dienstverlener de plicht te bewijzen dat aan de eisen voorzien in de artikelen XII.6 tot XII.9 is voldaan."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-13b574d039c612fb065158b5","quote":"Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"belastingen;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"kwesties in verband met overeenkomsten of praktijken die onder het kartelrecht vallen;"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"de activiteiten van notarissen, voor zover die een direct specifiek verband met de uitoefening van de publieke taken inhouden;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"en de verdediging van zijn belangen voor het gerecht;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-43d183af5b03b7124d602785","quote":"gokactiviteiten waarbij een geldbedrag wordt ingezet, met inbegrip van de loterijen en weddenschappen."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-71961c3fd561e5e2a55f1a68","quote":"Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-71961c3fd561e5e2a55f1a68","quote":"Het vrije verkeer van diensten van de informatiemaatschappij op Belgisch grondgebied, verricht door een in een andere lidstaat gevestigde dienstverlener, is niet beperkt door de vereisten toepasselijk in Belgi"}],"actor":{"text":"Information society service provider that concludes a contract with a client electronically.","evidenceIds":["e1"]},"action":{"text":"Makes the contractual provisions and general conditions of the contract available to the client in such a way that the client can store and reproduce them.","evidenceIds":["e1"]},"conditions":[{"text":"Towards consumers, the provider bears the burden of proving compliance with arts. XII.6 to XII.9.","evidenceIds":["e2"]}],"exceptions":[{"text":"Title 1 of Book XII does not apply to taxation, to matters of information society services governed by the rules on privacy and the processing of personal data, to matters relating to agreements or practices governed by cartel law, or to the activities of notaries insofar as directly and specifically connected with the exercise of public authority, the representation of a client and defence of its interests before the courts, and gambling activities involving a money stake, including lotteries and betting (art. XII.1 § 2).","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Art. XII.7 is in force from 31 May 2014.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-a7b88b57-87c7-49d5-b499-29df14425f3e; passages: p-13b574d039c612fb065158b5 (art. XII.7), p-1440707e4810ba6952d54a3a (art. XII.10, read), p-3e8bd2af7a4476542a7e9c99 (art. XII.11), p-43d183af5b03b7124d602785 (art. XII.1), p-71961c3fd561e5e2a55f1a68 and p-f07e36a688759bc5362bcd32 (art. XII.3).","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived; its title note gives text updates to 4 August 2026 and the archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID, so force on the review date (16 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence or mid-word. Read the original article before relying on the wording.","Art. XII.10 (passage p-1440707e4810ba6952d54a3a) lists only § 1 of art. XII.7 as open to derogation by agreement between non-consumers and as not applicable to contracts concluded exclusively by e-mail; § 2 is not listed, so on the text it applies in both cases. The art. XII.7 § 1 pre-order information duty is stated in lk-89492044-cf59-4950-ad4c-6e02e4cc9337.","Country of origin: under art. XII.3 an information society service provider established in Belgium must meet the Belgian requirements, and the free movement of such services from a provider established in another Member State is not restricted by Belgian requirements; art. XII.3 does not apply, among other things, to the parties' freedom to choose the applicable law or to contractual obligations concerning consumer contracts (passage p-f07e36a688759bc5362bcd32). Its effect for a given provider was not analysed.","Book VI rules on distance and off-premises contracts with consumers (arts. VI.44/2 ff. and VI.64 ff.) add further pre-contractual information and withdrawal rights and were not read here.","Transitional rules: arts. XII.6 to XII.11 were inserted by the Act of 15 December 2013 from 31 May 2014; no transitional article for them was found in the archived Code. A search is not proof.","For Flie: if a client accepts a quote or terms in Flie, the terms would need to be offered in a storable, reproducible form (for example a downloadable document); Flie's sign-off scope (REG-50f8ba6a) was not compared with this article.","LR5 improvement 2026-12-16 (Opus, run-lr5-opus-w7-1b18-imp, after blind initial reviews run-lr5-opus-w7-1b18-a and -b, package lp-1b18d5372212e535e9a58d02): split from the compound record lk-a7b88b57-87c7-49d5-b499-29df14425f3e; this record states art. XII.7 § 2 (storable contract terms) only, with the art. XII.1 § 2 scope exclusions, the art. XII.3 country-of-origin rule and the commencement. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","evidenceIds":["e10","e11"],"limits":"Applies to providers established in Belgium; free movement of services from providers established in other Member States is not restricted by Belgian requirements (art. XII.3), subject to the exclusions of art. XII.3, second paragraph."},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e3"],"note":"Start that Justel shows for the insertion of Art. XII.7 of the Code of Economic Law by the Act of 15 December 2013, and of the quoted definitions and scope articles of Book XII. No later marker touches the quoted parts. That Act and its transitional rules are not archived; an earlier Act (11 March 2003) held similar rules before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a7b88b57-87c7-49d5-b499-29df14425f3e","evidenceIds":["e1"],"note":"Successor of the compound record for art. XII.7 § 2, from the same archived text."}]}
```

## lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89

- inputSha256: `67d529aa7570cb98ce5b03c2db9f1ade89b2b255f6032b8f49c28925e1c9f4e2`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-9517a33afd09e11e1202c24c (context), economic-law-code-2013/p-1ff382764ddf5e40080201cd (cited), economic-law-code-2013/p-cafb195a298b48d13fa37841 (context), economic-law-code-2013/p-17f8957966b486b82b52c300 (context), economic-law-code-2013/p-f2ccda100b61b2295dc41bb2 (cited), economic-law-code-2013/p-be44200b36f47bfd476261bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89","kind":"obligation","title":"Legal units of measurement must be used in professional writings, in pricing services and in invoices (Code of Economic Law art. VIII.39)","actor":{"text":"Anyone drawing up private deeds or writings in the exercise of a profession, business or trade, for example a construction company's quotes, work orders, measurement statements and invoices.","evidenceIds":["e1"]},"action":{"text":"Uses the legal units of measurement in those writings, and uses no other units to express the quantity of goods or the extent of services in commercial transactions, when fixing the fee or price of services, and in invoices, posters, announcements and advertising.","evidenceIds":["e1","e2","e3","e4","e8"]},"conditions":[{"text":"The King may extend the § 2 ban to other specifications than the quantity of goods or the extent of a service.","evidenceIds":["e7"]}],"exceptions":[{"text":"The rules of §§ 1 to 3 do not apply to writings used in relations with other countries, or to writings about goods located outside the Kingdom.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-9aea75221d6e055c2e0c00226b8b9723. The legal units themselves are defined in arts. VIII.34 and VIII.35 (base units such as the metre, kilogram and second, passage p-e4e6c2a9182ddea89ed8299c); those articles and any royal decree under § 3 were not reviewed in detail.","Whether a non-legal unit may be shown alongside the legal unit (for example in an imported product description) was not researched.","Context, not proposed: art. VIII.43 (p-c45d9e905b01434f78c75416, package outside this batch) requires measurements in economic transactions that determine the quantity of goods or the extent of a service to be made with verified (geijkte) measuring instruments; art. VIII.44 in this package bans renting or selling unverified instruments.","For Flie: quantities, distances (kilometres) and durations shown on quotes, work orders, mileage records and invoice lines should use legal units (for example m, m², m³, kg, km, h). This is a display concern for the frontend; Flie must not claim a document is compliant.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026; it already shows amendments by the Act of 20 July 2026 with later commencement dates). The passage has no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"De wettelijke meeteenheden moeten gebruikt worden in de authentieke akten, in de akten uitgaande van de openbare machten, in de onderhandse akten, alsmede in de geschriften opgemaakt in de uitoefening van een beroep, een bedrijf of een handel."},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"Het is verboden andere dan de wettelijke meeteenheden te gebruiken voor het uitdrukken van de hoeveelheid van goederen of van de hoegrootheid van diensten :"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"bij de bepaling van de vergoeding of van de prijs van diensten;"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"in facturen, aanplakbiljetten, aankondigingen en reclames;"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"gebruikt in de betrekkingen met andere landen;"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"betreffende de goederen die zich buiten het Koninkrijk bevinden."},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"De Koning kan de bepaling van paragraaf 2 uitbreiden"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-1ff382764ddf5e40080201cd","quote":"bij de handelsverrichtingen of bij het leveren van goederen wanneer deze leveringen gewoonlijk gebeuren;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-f2ccda100b61b2295dc41bb2","quote":"Inwerkingtreding : 12 december 2013"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-12-12","evidenceIds":["e9"],"note":"Justel shows 12 December 2013 as the entry into force of the Act of 28 February 2013 that created the Code of Economic Law. Art. VIII.39 carries no amendment marker and no start date of its own, so it is read as original text of that Act. The commencement decree for Book VIII is not archived; an older Act may have held the same rule before. The list of legal units in other articles of Book VIII was changed later and is not part of this record."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4ebfbfe8-0876-4295-959d-731932469161

- inputSha256: `346efe6a11a18bee1d779af65dd327e31babd0fed965fd05346f9569909324f2`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e0835eda27c306e9750c28c2 (context), economic-law-code-2013/p-91942ed99eb83887d2f38389 (cited), economic-law-code-2013/p-2db3473d45141bba673a6c93 (context), economic-law-code-2013/p-d5328bcd4f3cf5cd8b1f8b62 (context), economic-law-code-2013/p-46630e795877f465f9b9234d (cited), economic-law-code-2013/p-5466b2c4795067f9c8ec6b9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ebfbfe8-0876-4295-959d-731932469161","kind":"deadline","title":"Actions arising from a contract of carriage of goods are time-barred after six months for domestic and one year for international carriage, running from the agreed carriage day, the handover or the payment; not for carriage of sick persons or actions from a criminal offence (Code of Economic Law art. X.49, first and second paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"Alle rechtsvorderingen, ontstaan uit de overeenkomst van goederenvervoer"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"verjaren door verloop van zes maanden ten aanzien van binnenlands vervoer en door verloop van een jaar ten aanzien van internationaal vervoer"},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"met uitzondering van het ziekenvervoer en van die welke volgen uit een strafbaar feit"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"in geval van totaal verlies of van vertraging, van de dag waarop het vervoer had moeten plaatshebben"},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"in geval van gedeeltelijk verlies of van beschadiging, van de dag der afgifte van de goederen"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"loopt de verjaring van de dag der betaling"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-46630e795877f465f9b9234d","quote":"Titel 4. [1 - Vervoersovereenkomst]1"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"(1)<Ingevoegd bij W 2018-04-15/14, art. 182, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Any party bringing an action arising from a contract of carriage of goods under Title 4 of Book X (for a construction company, a claim against a carrier for lost, damaged or late materials or equipment, or a carrier's claim against the company).","evidenceIds":["e1","e11"]},"action":{"text":"Brings the action before the limitation period expires; afterwards the action is time-barred.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Excluded: actions concerning the carriage of sick persons ('ziekenvervoer') and actions arising from a criminal offence.","evidenceIds":["e3"]}],"timing":[{"text":"Total loss or delay: the period runs from the day the carriage should have taken place.","evidenceIds":["e4"]},{"text":"Partial loss or damage: from the day the goods were handed over.","evidenceIds":["e5"]},{"text":"Irregular application of the tariff or errors in calculating carriage and ancillary costs: from the day of payment.","evidenceIds":["e6"]},{"text":"In force since 1 November 2018 (inserted by the Act of 15 April 2018, art. 182).","evidenceIds":["e12"]}],"quantities":[{"text":"Six months (domestic carriage of goods); one year (international carriage of goods).","evidenceIds":["e2"]}],"limitations":["Scope: art. X.49 sits in Title 4 of Book X ('Vervoersovereenkomst', contract of carriage), which has no separate scope or exclusion article; art. X.41 makes its consignment-note rule subject to art. 29 § 1 of the Act of 15 July 2013 on road haulage and arts. 5 and 6 of the CMR Convention. How the CMR Convention's own limitation rules (international road carriage) and the Act of 15 July 2013 (domestic road haulage) relate to this period was not checked and stays unknown.","Transition: art. X.49 was inserted by the Act of 15 April 2018 (art. 182), in force 1 November 2018 according to the Justel note; the transitional provisions of that Act for contracts concluded or actions arisen before that date are not archived and stay unknown.","The passenger-carriage period and the recourse-action term of the same article are separate records (successors of lk-84bb6072-3bca-4d6e-ab85-2b163eb4f891).","For Flie: only relevant if a delivery or damage record is kept with a work order; Flie would show dates, not compute limitation periods.","Source: archived Justel consolidated Dutch text of the Code of Economic Law of 28 February 2013 (economic-law-code-2013); the copy's header records text updates to 4 August 2026 and a pending Act of 20 July 2026 (in force 20 November 2026) whose amendments in this copy concern other books; no amendment by that Act is noted in the cited articles. The HTML copy has no version identifiers, so versionId is empty. Current force after 4 August 2026 and the French text were not checked.","LR5 improvement 2026-12-16: split from the compound record lk-84bb6072-3bca-4d6e-ab85-2b163eb4f891, which a blind Opus initial review (run-lr5-opus-w9-9ae3-b, package lp-9ae33530616fa4a69898429a) found joined three limitation rules with distinct triggers; this record states the goods-carriage period. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e12"],"note":"Start that Justel shows for the insertion of Art. X.49 of the Code of Economic Law by the Act of 15 April 2018. The change of 21 December 2023 concerns only the carriage of persons. The transitional rules for earlier contracts and claims are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-84bb6072-3bca-4d6e-ab85-2b163eb4f891","evidenceIds":["e1"],"note":"Atomic successor: art. X.49, first and second paragraphs (carriage of goods)."}]}
```

## lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10

- inputSha256: `3abaa907f43fb64c13bc9418aa50a1cdfe79f652a0239867a3c588cdf5509df2`
- dependencyDigests: `{"lk-a44e4890-285f-4c21-b672-bd07dcd46028": "4390cf87799506122578bca4522f2789b503578eb26c5ae0f75461118e80995f"}`
- passages: economic-law-code-2013/p-9705091efaebe8b9f3f9b9b6 (context), economic-law-code-2013/p-8e598df035314ef254f43f61 (cited), economic-law-code-2013/p-1ec90dd67be181151bc14ea9 (context), economic-law-code-2013/p-819cbbcc8e4520ada908e9fb (context), economic-law-code-2013/p-65502869e973baea7c45e924 (cited), economic-law-code-2013/p-1c4549321d079c17dc2a3431 (context), economic-law-code-2013/p-19a6cad51a92b5b1c757de61 (context), economic-law-code-2013/p-eb21379f0360e6394b80a747 (cited), economic-law-code-2013/p-ef3e957016008f2336def534 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10","kind":"exception","title":"A consumer cannot withdraw from an off-premises contract for the construction of new buildings or the substantial conversion of existing buildings (Code of Economic Law art. VI.73, 14°)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-8e598df035314ef254f43f61","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"Vallen niet onder de toepassing van dit hoofdstuk:"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de verzekeringsovereenkomsten;"},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-eb21379f0360e6394b80a747","quote":"de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-65502869e973baea7c45e924","quote":"(1)<Ingevoegd bij W 2018-04-15/14, art. 95, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"A consumer who concluded an off-premises contract (for example signed at home) with a construction company.","evidenceIds":["e1"]},"action":{"text":"Cannot exercise the art. VI.67 withdrawal right for contracts concerning the construction of new buildings and the substantial conversion of existing buildings.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Chapter 3 (off-premises contracts) does not apply to contracts drawn up by a notary or bailiff as public officer or to legal assistance by a lawyer (art. VI.63/1), nor to the contracts listed in art. VI.66 § 1 (daily household deliveries on regular rounds, insurance contracts, charitable sales up to 50 euro, credit agreements under Book VII).","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"Item 14° carries no amendment marker and dates from the insertion of art. VI.73 by W 2013-12-21/23, in force 31 May 2014 according to the note.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-d88fc745-93ff-4101-8a8c-4db10ba9586f; passages: p-8e598df035314ef254f43f61, p-65502869e973baea7c45e924, p-eb21379f0360e6394b80a747.","'Ingrijpende verbouwing' (substantial conversion) is not defined in the passages read; whether ordinary renovation, a kitchen or bathroom refit, roofing or energy works qualify is unknown and is decided by the company with its advisor. Directive 2011/83/EU (recital 26) was not archived.","For Flie: an off-premises quotation could carry a company-chosen flag 'no withdrawal right (new construction or substantial conversion)' with the no-withdrawal notice; Flie must not decide the qualification itself.","The enterprise must state in the pre-contract information that no withdrawal right exists or the circumstances in which it is lost (art. VI.64 § 1, 10°; lk-c2bbe524-2668-4e03-b520-33d2b4285f01); that is a separate duty, not a condition of this exception.","Applies to contracts between an enterprise and a consumer; whether a given customer (for example a private homeowner acting partly for a business) is a consumer under arts. I.1 and I.8 is not established here.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (economic-law-code-2013; copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","The extraction replaces the section sign, the degree sign and some accented letters with a replacement character; quotes stop before those characters, so some end mid-word.","LR5 improvement 2026-12-16: split from the compound record lk-d88fc745-93ff-4101-8a8c-4db10ba9586f, which two blind Opus initial reviews (run-lr5-opus-w10-4dfc-a and -b, package lp-4dfc75d572da257e1bc43f7f) found bundled separately amendable rules; this record states the art. VI.73, 14° exclusion for new construction and substantial conversion. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-11-01","evidenceIds":["e3","e9"],"note":"Latest start among the parts this record states: the exclusion of notaries, bailiffs and lawyers in Art. VI.63/1 of the Code of Economic Law, inserted from 1 November 2018. The rule on construction and substantial conversion in Art. VI.73, 14° applies from 31 May 2014. The exclusion of credit agreements in Art. VI.66 § 1, 4° has its present wording since 1 December 2016. Earlier wording of the exclusions may have applied before 1 November 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d88fc745-93ff-4101-8a8c-4db10ba9586f","evidenceIds":["e1"],"note":"Atomic successor: the art. VI.73, 14° exclusion for new construction and substantial conversion."},{"type":"EXCEPTION_TO","target":"lk-a44e4890-285f-4c21-b672-bd07dcd46028","evidenceIds":["e1","e2"],"note":"Excludes the art. VI.67 withdrawal right for new construction and substantial conversion."}]}
```

## lk-5133103e-37c6-42b1-a2eb-832f04219a5a

- inputSha256: `e7eb2e08d232a60c1474f22e5c98b02d5b6eb1878b1731f6d0ea5f9f8b3526d4`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-52cb17aa16bbeafec4d2bc2a (cited), economic-law-code-2013/p-98704a4e28669156ae1323a6 (cited), economic-law-code-2013/p-8ea2aea5bc2b7ddec7aedc40 (context), economic-law-code-2013/p-f80707856c3d5d44ef3d2d2e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5133103e-37c6-42b1-a2eb-832f04219a5a","kind":"financial","title":"Civil sanctions in consumer debt recovery: a consumer is freed by law from the damages clause if the creditor breaches arts. XIX.2, XIX.4 or XIX.5, and a court may treat unlawfully obtained payments as valid payments of the debt and order them repaid (Code of Economic Law arts. XIX.14 and XIX.15)","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-98704a4e28669156ae1323a6","quote":"In geval van niet-naleving door de onderneming van de verplichtingen die voortvloeien uit de artikelen XIX.2, XIX.4 en XIX.5"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-98704a4e28669156ae1323a6","quote":"is de consument van rechtswege vrijgesteld van de betaling van het schadebeding."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-98704a4e28669156ae1323a6","quote":"Het eerste lid is niet van toepassing op artikel XIX.2"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-52cb17aa16bbeafec4d2bc2a","quote":"bevelen dat elke betaling verkregen in strijd met de bepalingen van de artikelen XIX.2, XIX.4 tot XIX.8 en XIX.10 wordt beschouwd als een geldige betaling door de consument aan de schuldeiser, en moet worden terugbetaald aan de consument door degene die de betaling heeft ontvangen."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-52cb17aa16bbeafec4d2bc2a","quote":"vermeerderd met de verwijlinteresten vanaf de datum van betaling."},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-98704a4e28669156ae1323a6","quote":"W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023"}],"actor":{"text":"Undertaking (creditor) or collector recovering a consumer debt.","evidenceIds":["e1","e4"]},"action":{"text":"If the undertaking breaches arts. XIX.2, XIX.4 or XIX.5, the consumer is by law exempt from paying the damages clause; a court may order that any payment obtained in breach of arts. XIX.2, XIX.4 to XIX.8 or XIX.10 counts as a valid payment to the creditor and must be repaid to the consumer by whoever received it.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where an undue amount was collected, the court may order repayment with late interest from the date of payment.","evidenceIds":["e5"]}],"exceptions":[{"text":"The automatic exemption does not apply to breaches of the content requirements of art. XIX.2 § 3, 1° to 4°.","evidenceIds":["e3"]}],"timing":[{"text":"In force from 1 September 2023.","evidenceIds":["e6"]}],"limitations":["Research package rq-2c5925c76f654398ce5038193e8dac94.","Source: Code of Economic Law of 28 February 2013 (economic-law-code-2013), Justel consolidated Dutch text as archived. The archive carries amendments up to at least the law of 20 July 2026 (in force 20 November 2026). The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and any later amendment were not verified against the Belgian Official Gazette.","The extracted text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-sentence. Read the original article before relying on the wording.","These civil sanctions apply without prejudice to ordinary-law sanctions and to the criminal penalties of arts. XV.125/2/1-2.","For Flie: an invoicing or payment-follow-up feature for private clients would need to respect these rules; Flie's current scope (REG-019a5498) was not compared. Whether a given client is a consumer is a fact the company must establish.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e6"],"note":"Start that Justel shows for the insertion of Arts. XIX.14 and XIX.15 of the Code of Economic Law by the Act of 4 May 2023; the quoted parts carry no later marker. For contracts or debts from before that date the start is not verified: the transitional article of the Act of 4 May 2023 is not archived. The approved record lk-a649bfb5-04e6-4069-b7da-637f90ad5b64 reports, from the Chamber text of the bill, a later start of 1 December 2023 for contracts concluded earlier; not checked here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-541aa75a-d7a3-4e80-b59a-50530cb259b4

- inputSha256: `586c009471090732555ef0fdce8655d2b35819fde0882738b03139fde85b507b`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-e0835eda27c306e9750c28c2 (context), economic-law-code-2013/p-91942ed99eb83887d2f38389 (cited), economic-law-code-2013/p-2db3473d45141bba673a6c93 (context), economic-law-code-2013/p-d5328bcd4f3cf5cd8b1f8b62 (context), economic-law-code-2013/p-46630e795877f465f9b9234d (cited), economic-law-code-2013/p-5466b2c4795067f9c8ec6b9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-541aa75a-d7a3-4e80-b59a-50530cb259b4","kind":"deadline","title":"Actions arising from a contract of carriage of persons, other than actions from a criminal offence, are time-barred after two years from the day of the fact giving rise to the action (Code of Economic Law art. X.49, third and fourth paragraphs; two years since 21 December 2023)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"De rechtsvorderingen ontstaan uit de overeenkomst van personenvervoer, met uitzondering van die welke volgen uit een strafbaar feit, verjaren door verloop van [2 twee jaren]2."},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"(2)<W 2023-11-05/07, art. 25, 123; Inwerkingtreding : 21-12-2023>"},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"De verjaring loopt van de dag waarop het feit dat tot de rechtsvordering aanleiding geeft, zich heeft voorgedaan."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-46630e795877f465f9b9234d","quote":"Titel 4. [1 - Vervoersovereenkomst]1"},{"id":"e12","sourceId":"economic-law-code-2013","passageId":"p-91942ed99eb83887d2f38389","quote":"(1)<Ingevoegd bij W 2018-04-15/14, art. 182, 059; Inwerkingtreding : 01-11-2018>"}],"actor":{"text":"Any party bringing an action arising from a contract of carriage of persons under Title 4 of Book X (for a construction company, for example a claim arising from contracted transport of its workers).","evidenceIds":["e7","e11"]},"action":{"text":"Brings the action within two years; afterwards the action is time-barred.","evidenceIds":["e7"]},"exceptions":[{"text":"Excluded: actions arising from a criminal offence.","evidenceIds":["e7"]}],"timing":[{"text":"The period runs from the day the fact giving rise to the action occurred.","evidenceIds":["e10"]},{"text":"Two years since the amendment by the Act of 5 November 2023 (art. 25), in force 21 December 2023; the rule was inserted by the Act of 15 April 2018 (art. 182), in force 1 November 2018. The previous period and any transitional rule of the Act of 5 November 2023 for actions that arose before 21 December 2023 were not read and stay unknown.","evidenceIds":["e9","e12"]}],"quantities":[{"text":"Two years.","evidenceIds":["e7"]}],"limitations":["Scope: art. X.49 sits in Title 4 of Book X ('Vervoersovereenkomst', contract of carriage), which has no separate scope or exclusion article. Whether other passenger-transport regimes (for example international conventions or EU passenger-rights regulations) set their own periods for particular carriage was not checked and stays unknown.","Transition: art. X.49 was inserted by the Act of 15 April 2018 (art. 182), in force 1 November 2018 according to the Justel note; the transitional provisions of that Act for contracts concluded or actions arisen before that date are not archived and stay unknown.","For Flie: only relevant if a delivery or damage record is kept with a work order; Flie would show dates, not compute limitation periods.","Source: archived Justel consolidated Dutch text of the Code of Economic Law of 28 February 2013 (economic-law-code-2013); the copy's header records text updates to 4 August 2026 and a pending Act of 20 July 2026 (in force 20 November 2026) whose amendments in this copy concern other books; no amendment by that Act is noted in the cited articles. The HTML copy has no version identifiers, so versionId is empty. Current force after 4 August 2026 and the French text were not checked.","LR5 improvement 2026-12-16: split from the compound record lk-84bb6072-3bca-4d6e-ab85-2b163eb4f891, which a blind Opus initial review (run-lr5-opus-w9-9ae3-b, package lp-9ae33530616fa4a69898429a) found joined three limitation rules with distinct triggers; this record states the passenger-carriage period. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-12-21","evidenceIds":["e9"],"note":"Start of the two-year period in Art. X.49, third paragraph, of the Code of Economic Law (Act of 5 November 2023). Another period applied from 1 November 2018. How the change affects claims that arose earlier is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-84bb6072-3bca-4d6e-ab85-2b163eb4f891","evidenceIds":["e7"],"note":"Atomic successor: art. X.49, third and fourth paragraphs (carriage of persons)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### economic-law-code-2013 p-a8624e503fbdbb5b122e4668 (cited by lk-24334a23-aab9-4c0b-94d9-ae1450afe227, lk-45e34c8b-b8c5-4724-9d99-3c41b88f3a6e)

```text
Art. XIX.5. [1 Onverminderd de artikelen VI.92 tot VI.103 is de minnelijke invordering van schulden door een onderneming bij een persoon die niet de schuldenaar is, verboden.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Activiteit van minnelijke invordering van schulden]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
Afdeling 1. [1 Voorafgaande inschrijving]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-47778764151caf8cc7c8e06d (cited by lk-24334a23-aab9-4c0b-94d9-ae1450afe227, lk-45e34c8b-b8c5-4724-9d99-3c41b88f3a6e)

```text
Art. XIX.6.[1 � 1. Geen enkele activiteit van minnelijke invordering van schulden kan worden uitgeoefend zonder voorafgaande inschrijving bij de FOD Economie.
Advocaten, ministeri�le ambtenaren of gerechtelijke mandatarissen in de uitoefening van hun beroep of ambt zijn vrijgesteld van deze voorafgaande inschrijving.
� 2. De FOD Economie, als verwerkingsverantwoordelijke, zorgt ervoor dat de voorafgaande inschrijving gebeurt op een manier die de vertrouwelijkheid, de integriteit en de beschikbaarheid van de verrichte verwerkingen garanderen.
In het kader van de aanvraag tot voorafgaande inschrijving, behandelt de FOD Economie de volgende categorie�n van persoonsgegevens:
1� de identificatiegegevens van natuurlijke personen, in voorkomend geval;
2� het voor beroepsdoeleinden gebruikte telefoonnummer en e-mailadres van natuurlijke personen, in voorkomend geval;
3� een uittreksel uit het strafregister, verstrekt overeenkomstig artikel 596, eerste lid, van het Wetboek van strafvordering, van alle bestuurders, zaakvoerders, directeurs of gevolmachtigden van de onderneming, waarmee kan worden nagegaan of alle bestuurders, zaakvoerders, directeurs of gevolmachtigden van de onderneming bekwaam zijn om een activiteit van minnelijke invordering van schulden uit te oefenen, wat betekent:
a) niet ontzet zijn of zijn geweest van de burgerlijke en politieke rechten;
b) niet in staat van faillissement zijn of verklaard zijn geweest zonder eerherstel te hebben gekregen;
c) niet veroordeeld zijn tot een gevangenisstraf, zelfs voorwaardelijk, van ten minste drie maanden op grond van de volgende Belgische regelgeving of buitenlandse bepalingen die hetzelfde voorwerp hebben:
i. een inbreuk op het Wetboek van economisch recht en zijn uitvoeringsbesluiten;
ii. een inbreuk op de fiscale wetgeving;
d) niet veroordeeld zijn tot een criminele straf;
e) niet veroordeeld zijn voor een inbreuk op artikel 140, 140septies, 141 of 505, eerste lid, 2�, 3� en 4�, van het Strafwetboek of buitenlandse bepalingen die hetzelfde voorwerp hebben;
f) niet veroordeeld zijn tot een strafrechtelijke geldboete wegens een inbreuk op de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten en op haar uitvoeringsbesluiten, of buitenlandse bepalingen die hetzelfde voorwerp hebben.
De persoonsgegevens betreffende strafrechtelijke veroordelingen mogen enkel verwerkt worden onder toezicht van de overheid en met inachtneming van passende waarborgen voor de rechten en vrijheden van de betrokkenen. Bovendien kunnen de persoonsgegevens enkel het voorwerp uitmaken van een verwerking in het kader van de voorafgaande inschrijving met het oog op de uitvoering van een activiteit van minnelijke invordering van schulden, en de schrapping van deze inschrijving. Deze gegevens worden niet aan derden overgemaakt.
De gegevens worden door de FOD Economie verwerkt met het oog op de uitvoering van een wettelijke verplichting waarvan de doeleinden de volgende zijn:
1� het identificeren van de natuurlijke personen en rechtspersonen die een activiteit van minnelijke invordering van schulden wensen uit te oefenen;
2� het nagaan of die natuurlijke personen en rechtspersonen beschikken over de nodige bekwaamheden om een activiteit van minnelijke invordering van schulden te kunnen uitoefenen;
3� het behandelen van de aanvraag tot voorafgaande inschrijving en de schrapping van die inschrijving.
```

### economic-law-code-2013 p-720ebf5dd9790aa9f98c8654 (cited by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
� 3. De persoonsgegevens behandeld door de FOD Economie worden bijgehouden zolang dat nodig is om de doeleinden door of krachtens dit boek te behalen en maximaal gedurende drie jaar te rekenen vanaf de schrapping van de inschrijving.
In afwijking van het eerste lid worden de persoonsgegevens op het uittreksel uit het strafregister van de bestuurders, zaakvoerders, directeurs of gevolmachtigden van de onderneming bewaard gedurende maximaal drie jaar vanaf de inzameling van die gegevens. Als de FOD Economie dat nodig acht, kan er elke drie jaar worden gevraagd om een nieuw uittreksel uit het strafregister van de bestuurders, zaakvoerders, directeurs of gevolmachtigden van de onderneming waarvan de inschrijving wordt behouden in het kader van de minnelijke invordering van schulden.
� 4. De onderneming die een activiteit van minnelijke schuldinvordering wenst uit te oefenen dient langs elektronische weg bij de FOD Economie, volgens de door de Koning bepaalde voorwaarden en nadere regels, een aanvraag tot inschrijving in en voegt bij haar aanvraag een dossier dat ten minste de volgende gegevens en documenten bevat:
1� haar identificatiegegevens en haar ondernemings-nummer;
2� haar voor beroepsdoeleinden gebruikte telefoonnummer alsook een voor beroepsdoeleinden gebruikt e-mailadres waarnaar de agenten van de FOD Economie al hun mededelingen kunnen versturen;
3� het bewijs dat de onderneming is ingeschreven in de Kruispuntbank van Ondernemingen of, indien ze gevestigd is in een andere lidstaat van de Europese Unie, in een vergelijkbaar register dat toelaat de schuldinvorderaar en de natuurlijke personen en rechtspersonen die voor haar kunnen optreden te identificeren;
4� [2 op vraag van de bevoegde ambtenaren van de FOD Economie, een uittreksel uit het strafregister, verstrekt overeenkomstig artikel 596, eerste lid, van het Wetboek van strafvordering, van alle bestuurders, zaakvoerders, directeurs of gevolmachtigden van de onderneming, bestemd voor een openbaar bestuur, of een in het buitenland afgeleverd gelijkwaardig document, dat niet ouder is dan drie maanden;]2
5� een attest, afgegeven door een verzekeringsonderneming, dat aantoont dat de onderneming [2 , of een derde die beantwoordt aan de door de Koning bepaalde voorwaarden,]2 een verzekeringsovereenkomst heeft afgesloten die haar beroepsaansprakelijkheid dekt overeenkomstig de voorwaarden bepaald door de Koning. Dit attest, dat in ��n van de landstalen van Belgi� of in het Engels is opgesteld, vermeldt met name het ondernemingsnummer en de naam van de verzekeringsonderneming, het nummer van de verzekeringsovereenkomst alsook de begin- en einddatum van de verzekeringsdekking.
De FOD Economie stelt de lijst op van de ingeschreven ondernemingen die voldoen aan de voorwaarden bedoeld in dit artikel, en maakt deze lijst bekend op haar website.
De Koning bepaalt de bijkomende voorwaarden en bijkomende nadere regels van de voorafgaande inschrijving bij de FOD Economie.
De Koning kan eveneens de bijkomende voorwaarden en bijkomende nadere regels van de voorafgaande inschrijving van ondernemingen gevestigd in een derde land bepalen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
(2)<W 2024-05-03/21, art. 42, 135; Inwerkingtreding : 10-06-2024>
Afdeling 2. [1 Modaliteiten van uitoefening van de activiteit van minnelijke invordering van schulden]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-33f55df96b159d4da5a578cd (context by lk-24334a23-aab9-4c0b-94d9-ae1450afe227; excerpt; retrieve the complete passage with source.passages)

```text
Art. I.22.[1 Voor de toepassing van Boek XVII, Titel 3, gelden de volgende definities:
1� "inbreuk op het mededingingsrecht": een inbreuk op artikel 101 of 102 van het Verdrag betreffende de werking van de Europese Unie (hierna "VWEU") [3 en/of op artikel IV.1, op artikel IV.2 of op artikel IV.2/1]3;
2� "inbreukpleger": de onderneming of de ondernemingsvereniging die een inbreuk op het mededingingsrecht heeft begaan;
3� "rechtsvordering tot schadevergoeding": een uit hoofde van artikel XVII.72 ingestelde vordering waarbij een schadevordering voor een rechterlijke instantie wordt gebracht door een partij die zich benadeeld acht of door iemand die optreedt namens een of meer partijen die zich benadeeld achten, of door een natuurlijk persoon of een rechtspersoon op wie de rechten zijn overgegaan van de partij die zich benadeeld acht, daaronder begrepen de persoon die de schadevordering heeft verworven;
4� "schadevordering": een vordering tot vergoeding van de door een inbreuk op het mededingingsrecht ontstane schade;
5� "benadeelde partij": een persoon die schade heeft geleden die is ontstaan door een inbreuk op het mededingingsrecht;
6� "nationale mededingingsautoriteit": de Belgische Mededingingsautoriteit of een andere autoriteit die bevoegd is om de artikelen 101 en 102 VWEU toe te passen, aangewezen door een lidstaat op grond van artikel 35 van de verordening (EG) nr. 1/2003 van de Raad van 16 december 2002 betreffende de uitvoering van de mededingingsregels bedoeld in de artikelen 101 en 102 VWEU;
7� "mededingingsautoriteit": de Europese Commissie of een nationale mededingingsautoriteit, of beiden, indien de omstandigheden dit vereisen;
8� "nationale rechterlijke instantie": een rechterlijke instantie van een lidstaat in de zin van artikel 267 VWEU;
9� [2 beroepsinstantie: het Gerecht van de Europese Unie dat uitspraak doet over een beroep tegen een beslissing van de Europese Commissie betreffende een procedure op grond van artikel 101 en/of 102 van het VWEU, of, in voorkomend geval, het Hof van Justitie van de Europese Unie dat uitspraak doet over een beroep tegen het arrest van het Gerecht conform artikel 256 van het VWEU of een nationale rechterlijke instantie die bevoegd is kennis te nemen van met de gangbare middelen ingestelde beroepen tegen besluiten van een nationale mededingingsautoriteit of tegen uitspraken in beroep tegen deze beslissing ongeacht de vraag of deze rechterlijke instantie al dan niet bevoegd is om een inbreuk op het mededingingsrecht vast te stellen;]2
10� "inbreukbeslissing": een beslissing op grond waarvan het bestaan van een inbreuk op het mededingingsrecht wordt vastgesteld, uitgesproken door een mededingingsautoriteit of door een beroepsinstantie;
11� "definitieve inbreukbeslissing": een beslissing op grond waarvan het bestaan van een inbreuk op het mededingingsrecht wordt vastgesteld waartegen op grond van gangbare rechtsmiddelen geen of niet langer meer beroep open staat;
12� "kartel": een overeenkomst of onderling afgestemde feitelijke gedraging tussen twee of meer concurrerende ondernemingen en/of ondernemingsverenigingen - met desgevallend ��n of meer andere niet-concurrerende ondernemingen en/of ondernemingsverenigingen - met als doel hun concurrentiegedrag op de markt te co�rdineren of de relevante parameters van mededinging te be�nvloeden via praktijken zoals onder meer, doch niet uitsluitend, het bepalen of co�rdineren van aan- of verkoopprijzen of andere contractuele voorwaarden, onder meer met betrekking tot intellectuele-eigendomsrechten, de toewijzing van productie- of verkoopquota, de verdeling van markten en klanten, met inbegrip van offertevervalsing, het beperken van import of export of mededingingsverstorende maatregelen tegen andere concurrenten;
13� [4 clementieregeling: een regeling met betrekking tot de toepassing van artikel IV.1 en/of van artikel 101 VWEU, op basis waarvan een deelnemer aan een geheim kartel, onafhankelijk van de andere bij het kartel betrokken ondernemingen en/of ondernemingsverenigingen, meewerkt aan een onderzoek van de mededingingsautoriteit door vrijwillig informatie te verschaffen over de kennis die deze deelnemer heeft van het kartel en de rol die hij daarin speelt, in ruil waarvoor de deelnemer, op grond van een beslissing, geniet van volledige of gedeeltelijke vrijstelling van geldboeten voor zijn deelname aan het kartel. Deze regeling heeft ook betrekking op de immuniteit die aan de in artikel IV.1, � 4, bedoelde natuurlijke persoon kan worden verleend;]4
14� [4 clementieverklaring: een vrijwillig door of namens een onderneming, een ondernemingsvereniging of een natuurlijke persoon ten overstaan van een mededingingsautoriteit afgelegde mondelinge of schriftelijke verklaring of een opname daarvan, waarin de onderneming, de ondernemingsvereniging of de natuurlijke persoon mededeelt wat zij of hij weet over een geheim kartel en wat haar of zijn rol daarin was, en die speciaal ten behoeve van die autoriteit is opgesteld met het oog op het krijgen van volledige of gedeeltelijke vrijstelling van geldboeten of immuniteit in het kader van een clementieregeling. Reeds bestaande informatie wordt hiervan uitgesloten, met name het bewijsmateriaal dat los van de procedure van een mededingingsautoriteit bestaat ongeacht of dit zich al dan niet in het dossier van een mededingingsautoriteit bevindt;]4
15� "begunstigde van een volledige vrijstelling van geldboeten": een onderneming of een ondernemingsvereniging waaraan door een mededingingsautoriteit in het kader van een clementieregeling volledige vrijstelling van geldboeten is verleend;
16� [4 schikkingsverklaring: een vrijwillige verklaring door een onderneming of een ondernemingsvereniging of namens deze onderneming of ondernemingsvereniging, ten overstaan van een mededingingsautoriteit waarin de onderneming of ondernemingsvereniging haar betrokkenheid aan een inbreuk op het mededingingsrecht en haar aansprakelijkheid voor die inbreuk op het mededingingsrecht erkent o
[... 793 more characters]
```

### economic-law-code-2013 p-e2669a06c6dfe02ca721c345 (cited by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
20� "directe afnemer": een natuurlijk persoon of een rechtspersoon die rechtstreeks van een inbreukpleger producten heeft verworven die het voorwerp waren van een inbreuk op het mededingingsrecht;
21� "indirecte afnemer": een natuurlijk persoon of een rechtspersoon die niet van de inbreukpleger maar van een directe afnemer of van een volgende afnemer producten heeft verworven die het voorwerp waren van een inbreuk op het mededingingsrecht, of producten waarin deze zijn verwerkt of die daarvan zijn afgeleid.]1
----------
(1)<Ingevoegd bij W 2017-06-06/02, art. 3, 047; Inwerkingtreding : 22-06-2017>
(2)<W 2018-07-30/47, art. 3, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2019-04-04/53, art. 3, 080; Inwerkingtreding : 01-06-2020>
(4)<W 2022-02-28/02, art. 4, 104; Inwerkingtreding : 17-03-2022>
HOOFDSTUK 13/1. [1 - Definities eigen aan boek XIX.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 2, 121; Inwerkingtreding : 01-09-2023>
Art. I.22/1. [1 Voor de toepassing van boek XIX gelden de volgende definities:
1� minnelijke invordering van schulden: iedere handeling of praktijk van een onderneming die tot doel heeft de consument ertoe aan te zetten een onbetaalde schuld te betalen, met uitzondering van iedere invordering op grond van een uitvoerbare titel;
2� activiteit van minnelijke invordering van schulden: elke door een onderneming uitgeoefende activiteit die bestaat in het minnelijk invorderen van onbetaalde schulden voor andermans rekening, dan wel het minnelijk invorderen van tegen betaling overgenomen schuldvorderingen;
3� schuldinvorderaar: elke onderneming die een activiteit van minnelijke invordering van schulden uitoefent;
4� onderneming: iedere natuurlijke persoon of rechtspersoon die op duurzame wijze een economisch doel nastreeft, alsmede zijn verenigingen.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 3, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 14. [1 - Definities eigen aan boek XX.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 2, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-e9c47bad82c413c85876dcf0 (context by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
Art. I.23.[1 Voor de toepassing van boek XX gelden de volgende definities:
1� insolventieprocedure: een procedure van minnelijk akkoord buiten gerechtelijke reorganisatie, een procedure van openbare of besloten gerechtelijke reorganisatie, een procedure van overdracht onder gerechtelijk gezag, een procedure van besloten voorbereiding van het faillissement of een faillissementsprocedure;
2� hoofdinsolventieprocedure: hoofdprocedure zoals bepaald in artikel 3 van de Verordening (EU) 2015/848 van het Europees Parlement en de Raad van 20 mei 2015 betreffende insolventieprocedures;
3� beslissing tot opening van een insolventieprocedure: de beslissing van een rechterlijke instantie tot opening van een insolventieprocedure of tot bevestiging van de opening van een dergelijke procedure;
4� insolventierechtbank: de ondernemingsrechtbank bevoegd om een insolventieprocedure te openen, of die ze geopend heeft;
5� tijdstip waarop de procedure is geopend: het tijdstip waarop de beslissing tot opening van een insolventieprocedure rechtsgevolgen heeft, onafhankelijk van de vraag of de beslissing nog voor rechtsmiddelen vatbaar is;
6� register: het Centraal Register Solvabiliteit is de ge�nformatiseerde gegevensbank waar de dossiers betreffende de minnelijke akkoorden, de procedures van gerechtelijke reorganisatie, de procedures van overdracht onder gerechtelijk gezag of faillissement worden opgeslagen en bewaard;
7� vereffeningsdeskundige: een gerechtsmandataris waarvan de taak, mede op tussentijdse basis, erin bestaat, een of meer van de volgende taken te vervullen:
i) de in het kader van een insolventieprocedure ingediende vorderingen verifi�ren en aanvaarden;
ii) het collectieve belang van de schuldeisers behartigen;
iii) het geheel of een deel van de goederen waarover de schuldenaar het beheer en de beschikking werd ontzegd, beheren;
iv) de onder iii) bedoelde goederen vereffenen en in voorkomend geval de opbrengst verdelen onder de schuldeisers; of
v) toezien op het beheer van de onderneming van de schuldenaar;
7� /01 herstructureringsdeskundige: een gerechtsmandataris die door de insolventierechtbank is aangesteld om, met name, een of meer van de volgende taken uit te voeren:
i) de schuldenaar of de schuldeisers assisteren bij het opstellen van of het onderhandelen over een reorganisatieplan;
ii) toezicht houden op de activiteiten van de schuldenaar tijdens de onderhandelingen over een reorganisatieplan, en verslag uitbrengen aan een rechterlijke instantie;
iii) zonder buitenbezitstelling de gedeeltelijke controle uitoefenen over de activa of zaken van de schuldenaar voor of tijdens de onderhandelingen over een gerechtelijke reorganisatie;
7� /02 gerechtsmandatarissen: een vereffeningsdeskundige, een herstructureringsdeskundige of een voorlopige bewindvoerder aangesteld door een rechterlijke instantie;
7� /1 onderneming: een onderneming in de zin van artikel I.1, eerste lid, 1�, van dit boek;
8� schuldenaar: een onderneming met uitzondering van iedere publiekrechtelijke rechtspersoon;
```

### economic-law-code-2013 p-29caf96a4d9c2e9f35a4297f (context by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
Art. XIX.7.[1 � 1. Iedere activiteit van minnelijke invordering begint met de controle door de schuldinvorderaar, van het naleven van artikel XIX.4 met betrekking tot de bedragen die van de consument worden ge�ist.
Er mag geen ingebrekestelling worden gestuurd naar de consument indien de schuldinvorderaar vaststelt dat artikel XIX.4 niet nageleefd is.
� 2. Onverminderd de artikelen XIX.8 en XIX.9 mag geen maatregel of handeling van minnelijke invordering worden verwezenlijkt v��r de ingebrekestelling van de consument.
De aan de consument op duurzame drager gerichte ingebrekestelling, die duidelijk en bevattelijk is opgesteld, bevat minstens de volgende vermeldingen:
1� de identiteit, het ondernemingsnummer, het adres, het telefoonnummer, de hoedanigheid en het eventuele e-mailadres van de oorspronkelijke schuldeiser. In geval van overdracht van de schuldvordering worden eveneens de gegevens van de nieuwe schuldeiser vermeld;
2� de naam of de benaming, het adres, het ondernemingsnummer en de contactgegevens van de onderneming die tot minnelijke invordering overgaat, evenals de gegevens van het bevoegd toezichthoudend bestuur bij de FOD Economie;
3� een precieze beschrijving van het product [2 dat]2 de schuld heeft doen ontstaan, alsook diens vervaldatum;
4� een precieze en gedetailleerde beschrijving van de bedragen die van de schuldenaar ge�ist worden overeenkomstig de artikelen XIX.4 en XIX.8;
5� de volgende tekst, in een afzonderlijke alinea, in het vet gedrukt en in een ander lettertype, ingeval de invordering gebeurt door een advocaat, een ministerieel ambtenaar of een gerechtelijke mandataris:
"Deze brief betreft GEEN dagvaarding voor de rechtbank of beslag. Het gaat niet om een procedure van gerechtelijke invordering.";
6� de vermelding dat de consument, op zijn eigen verzoek, alle stukken ter verantwoording van de schuld kan verkrijgen;
7� de vermelding van de te volgen procedure indien de schuld wordt betwist door de consument;
8� de vermelding dat de consument kan verzoeken om betalingsfaciliteiten, indien hij niet in staat is het verschuldigde bedrag in ��n keer te betalen;
9� de vermelding dat er, bij gebrek aan een reactie binnen de termijn bepaald in artikel XIX.9, � 1, kan worden overgegaan tot andere maatregelen of handelingen van minnelijke invordering.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
(2)<W 2024-05-03/21, art. 43, 135; Inwerkingtreding : 10-06-2024>
```

### economic-law-code-2013 p-53110bd719699a94b92e2e54 (context by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
Art. XIX.2-XIX.3
HOOFDSTUK 3. [1 - Schadebedingen]1
```

### economic-law-code-2013 p-04d97f054147c365c6e1b04c (cited by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
Art. XIX.4
TITEL 2. [1 - Minnelijke invordering van schulden van de consument]1
HOOFDSTUK 1. [1 - Minnelijke invordering van schulden van de consument]1
```

### economic-law-code-2013 p-64f691b2ad8da920974f14ce (context by lk-24334a23-aab9-4c0b-94d9-ae1450afe227)

```text
Art. XIX.5
HOOFDSTUK 2. [1 - Activiteit van minnelijke invordering van schulden]1
Afdeling 1. [1 Voorafgaande inschrijving]1
```

### economic-law-code-2013 p-e35ad3d33ff697a9944c7565 (context by lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d)

```text
Art. XI.166. [1 � 1. Na het overlijden van de auteur blijft het auteursrecht gedurende zeventig jaar bestaan ten voordele van de persoon die hij daartoe heeft aangewezen of, indien dat niet is gebeurd, ten voordele van zijn erfgenamen, overeenkomstig artikel XI.171.
� 2. Onverminderd het tweede en het derde lid van deze paragraaf, wanneer een werk door twee of meer personen samen is gemaakt, genieten al hun rechtverkrijgenden het auteursrecht tot zeventig jaar na de dood van de langstlevende der auteurs.
De beschermingstermijn van een audiovisueel werk verstrijkt zeventig jaar na de dood van de langstlevende van de volgende personen : de hoofdregisseur, de scenarioschrijver, de tekstschrijver en de auteur van muziekwerken met of zonder woorden die speciaal voor het werk zijn gemaakt.
De beschermingstermijn van een muziekwerk met tekst bedraagt zeventig jaar na de dood van de langstlevende van de volgende personen, ongeacht of zij al dan niet als coauteur zijn aangewezen : de tekstschrijver en de componist van het muziekwerk, mits hun beider bijdragen specifiek zijn gecre�erd voor het respectieve muziekwerk met tekst.
� 3. Voor anonieme of pseudonieme werken bedraagt de duur van de rechten van de auteur zeventig jaar vanaf het tijdstip waarop het werk op geoorloofde wijze voor het publiek toegankelijk is gemaakt.
Indien evenwel het door de auteur aangenomen pseudoniem geen enkele twijfel over zijn identiteit laat of de auteur zijn identiteit tijdens de in het eerste lid vermelde termijn kenbaar maakt, geldt de in paragraaf 1 vastgestelde beschermingstermijn.
Voor anonieme of pseudonieme werken die niet binnen zeventig jaar na hun totstandkoming op geoorloofde wijze voor het publiek toegankelijk zijn gemaakt, vervalt de bescherming bij de uitputting van die termijn.
� 4. Voor werken die in verschillende banden, delen, nummers of afleveringen gepubliceerd zijn en waarvan de termijn van zeventig jaar ingaat op het tijdstip waarop het werk voor het publiek toegankelijk is gemaakt, loopt de beschermingstermijn voor elk onderdeel afzonderlijk.
� 5. De beschermingstermijn van foto's die oorspronkelijk zijn, in de zin dat zij een eigen intellectuele schepping van de auteur zijn, wordt vastgesteld overeenkomstig de voorgaande paragrafen.
� 6. Een ieder die na het verstrijken van de auteursrechtelijke bescherming een niet eerder gepubliceerd werk voor het eerst op geoorloofde wijze publiceert of op geoorloofde wijze aan het publiek meedeelt, geniet een bescherming die gelijkwaardig is met die van de vermogensrechten van de auteur. De beschermingstermijn van deze rechten bedraagt vijfentwintig jaar vanaf het tijdstip waarop het werk voor het eerst op geoorloofde wijze gepubliceerd of op geoorloofde wijze aan het publiek meegedeeld is.
� 7. De in dit artikel gestelde termijnen worden berekend vanaf 1 januari van het jaar dat volgt op het feit dat de rechten doet ontstaan.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
```

### economic-law-code-2013 p-553d4ab3628f061ff4b3e3c3 (cited by lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d)

```text
Art. XI.167.[1 � 1. De vermogensrechten zijn roerende rechten die overgaan bij erfopvolging en vatbaar zijn voor gehele of gedeeltelijke overdracht, volgens de bepalingen van het Burgerlijk Wetboek. Zij kunnen onder meer worden [2 overgedragen]2 of in een gewone of exclusieve licentie worden ondergebracht.
Ten aanzien van de auteur worden alle contracten schriftelijk bewezen.
De contractuele bedingen met betrekking tot het auteursrecht en de exploitatiewijzen ervan moeten restrictief worden ge�nterpreteerd. De overdracht van het voorwerp dat een werk omvat, leidt niet tot het recht om het werk te exploiteren; met het oog op de uitoefening van zijn vermogensrechten moet de auteur op een redelijke manier toegang tot zijn werk behouden.
Voor elke exploitatiewijze moeten de vergoeding voor de auteur, de reikwijdte en de duur van de overdracht [2 of de licentie]2 uitdrukkelijk worden bepaald.
[2 De persoon aan wie de rechten werden overgedragen of de licentienemer]2 moet het werk overeenkomstig de eerlijke beroepsgebruiken exploiteren.
[2 De overdracht van de rechten of de verlening van een licentie betreffende nog onbekende exploitatievormen is nietig, niettegenstaande enige daarmee strijdige bepaling.]2
� 2. [2 De overdracht of de licentie van de vermogensrechten betreffende toekomstige werken geldt slechts voor een beperkte tijd en voor zover het genre van de werken waarop de overdracht of de licentie betrekking heeft, bepaald is.]2
� 3. [2 Wanneer een auteur werken tot stand brengt ter uitvoering van een arbeidsovereenkomst of een statuut, kunnen de vermogensrechten worden overgedragen of in licentie gegeven aan de werkgever voor zover uitdrukkelijk in die overdracht of licentieverlening van rechten is voorzien en voor zover de creatie van het werk binnen het toepassingsgebied van de overeenkomst of het statuut valt.
Wanneer een auteur werken tot stand brengt ter uitvoering van een bestelling, kunnen de vermogensrechten worden overgedragen of in licentie gegeven aan degene die de bestelling heeft geplaatst voor zover deze laatste een activiteit uitoefent in de niet-culturele sector of in de reclamewereld, voor zover het werk bestemd is voor die activiteit en uitdrukkelijk in die overdracht of licentieverlening van rechten is voorzien.
In die gevallen zijn paragraaf 1, vierde tot zesde lid, en paragraaf 2 niet van toepassing.]2]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2022-06-19/03, art. 4, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/1. [1 Wanneer een auteur zijn exclusieve rechten voor de exploitatie van zijn werken heeft overgedragen of in licentie heeft gegeven in het kader van een exploitatieovereenkomst, behoudt hij het recht om een passende en evenredige vergoeding te ontvangen.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 5, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/2. [1 Wanneer een auteur zijn exclusieve rechten voor de exploitatie van zijn werken overdraagt of in licentie geeft in het kader van een exploitatieovereenkomst, bezorgt de persoon aan wie de rechten werden overgedragen of de licentienemer binnen een redelijke termijn na het plaatsvinden van de betrokken exploitatie, op regelmatige basis en ten minste eenmaal per jaar aan de auteur, rekening houdend met de specifieke kenmerken van elke sector, actuele, relevante en volledige informatie betreffende de exploitatie van zijn werken, met name wat betreft de exploitatiewijzen, alle voortgebrachte inkomsten en de verschuldigde vergoeding.
In behoorlijk gemotiveerde gevallen, waarbij de administratieve lasten voortvloeiende uit de transparantieplicht van de persoon aan wie de rechten werden overgedragen of de licentienemer, zoals bedoeld in het eerste lid, onevenredig zijn in het licht van de bij de exploitatie van het werk voortgebrachte inkomsten, kan de transparantieplicht bedoeld in het eerste lid beperkt worden tot het soort en niveau van informatie die in dergelijke gevallen redelijkerwijs mag worden verwacht in de desbetreffende sector.
Het eerste en het tweede lid zijn niet van toepassing wanneer de bijdrage van de auteur niet significant is, gelet op het geheel van het werk, tenzij de auteur aantoont dat hij de informatie nodig heeft om zijn rechten uit hoofde van artikel XI.167/3 uit te oefenen en hij met dat doel om de informatie verzoekt.
Teneinde zijn rechten bedoeld in artikel XI.167/3 uit te oefenen, behoudt de auteur evenwel steeds het recht om de in het eerste lid bedoelde informatie op te vragen bij een aangetekende zending met ontvangstbewijs of bij wijze geregeld bij collectieve overeenkomst.
```

### economic-law-code-2013 p-d119447efe3cdd8b4085ac34 (context by lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d)

```text
Wanneer de persoon aan wie de rechten werden overgedragen of de licentienemer de bedoelde rechten vervolgens overgedragen heeft of in licentie heeft gegeven aan derden, en hij niet alle informatie bezit die nodig is om te voldoen aan de verplichting bedoeld in het eerste lid, kan de auteur, of zijn vertegenwoordiger, bij een aangetekende zending met ontvangstbewijs aanvullende informatie betreffende de exploitatie van zijn werken vragen aan deze derde of aan de persoon aan wie de rechten werden overgedragen of de licentienemer, die het verzoek van de auteur of zijn vertegenwoordiger doorgeeft aan de derde. Wanneer de auteur of zijn vertegenwoordiger rechtstreeks zijn verzoek wil richten aan de derde, bezorgt de persoon aan wie de rechten werden overgedragen of de licentienemer informatie over de identiteit van de derde aan de auteur of zijn vertegenwoordiger.
De collectieve overeenkomsten bedoeld in artikel XI.167/5 kunnen bepalen of de auteur of zijn vertegenwoordiger zich rechtstreeks moet richten tot de derde of hij zich moet richten tot de persoon aan wie de rechten werden overgedragen of de licentienemer.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 6, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/3. [1 Bij gebrek aan toepasselijke collectieve overeenkomst, zoals bepaald in artikel XI.167/5, die voorziet in een mechanisme dat vergelijkbaar is met het in dit artikel bedoelde mechanisme, kan de auteur, of zijn vertegenwoordiger, van de persoon aan wie de rechten werden overgedragen of van de licentienemer, in het kader van een exploitatieovereenkomst, een aanvullende, passende en billijke vergoeding vorderen wanneer de oorspronkelijk overeengekomen vergoeding onevenredig laag blijkt te zijn in vergelijking met alle relevante daaropvolgende inkomsten die voortvloeien uit de exploitatie van het werk.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 7, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/4. [1 In het kader van een exploitatieovereenkomst moet de persoon aan wie de rechten werden overgedragen of de licentienemer deze exclusieve rechten exploiteren binnen de overeengekomen termijn. Deze termijn mag niet strijdig zijn met de eerlijke beroepsgebruiken, tenzij deze een hogere beschermingsgraad biedt aan de auteur.
Indien de overeenkomst deze termijn niet vaststelt, dan wordt die bepaald overeenkomstig de eerlijke beroepsgebruiken voor het betrokken soort werken. De collectieve overeenkomsten bedoeld in artikel XI.167/5 kunnen deze beroepsgebruiken bepalen.
Indien de persoon aan wie de rechten werden overgedragen of de licentienemer zijn verplichting tot exploitatie niet nakomt binnen de in het eerste en tweede lid gestelde termijnen en daarvoor geen wettige reden van verschoning heeft, kan de auteur zijn overgedragen of in exclusieve licentie gegeven rechten geheel of gedeeltelijk terugnemen of de exclusiviteit van de licentie be�indigen, indien binnen een redelijke termijn of binnen de termijn bepaald in de collectieve overeenkomst zoals bedoeld in artikel XI.167/5 geen gevolg is gegeven aan een ingebrekestelling die bij een aangetekende zending met ontvangstbewijs is opgestuurd.
Het eerste tot het derde lid zijn niet van toepassing:
1� indien het gebrek aan exploitatie van de rechten voornamelijk te wijten is aan omstandigheden waarvan redelijkerwijs verwacht kan worden dat die door de auteur kunnen worden opgelost;
2� indien het werk of de prestatie een bijdrage omvat van meer dan ��n auteur of uitvoerende kunstenaar, waarbij de individuele bijdrage van de auteur die het herroepingsrecht wil uitoefenen van relatief belang is en de bijdragen en de rechtmatige belangen van alle auteurs en uitvoerende kunstenaars die worden getroffen door de toepassing van het herroepingsmechanisme nadeel zouden ondervinden van de uitoefening van dit recht;
3� indien de auteur het werk tot stand heeft gebracht ter uitvoering van een arbeidsovereenkomst of een statuut en voor zover de creatie van het werk binnen het toepassingsgebied van de overeenkomst of het statuut valt;
4� indien de auteur het werk tot stand heeft gebracht ter uitvoering van een bestelling waarbij degene die de bestelling heeft geplaatst een activiteit uitoefent in de niet-culturele sector of in de reclamewereld en voor zover het werk bestemd is voor die activiteit;
5� indien een collectieve overeenkomst, zoals bedoeld in artikel XI.167/5, het herroepingsrecht regelt.
Elke contractuele bepaling die afwijkt van wat in dit artikel wordt bepaald, is alleen afdwingbaar als zij voortvloeit uit een collectieve overeenkomst, zoals bedoeld in artikel XI.167/5.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 8, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/5. [1 Bij collectieve overeenkomst kunnen onder meer worden bepaald:
```

### economic-law-code-2013 p-a87f52802d4aa10f5e07cfe3 (cited by lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d)

```text
1� de strekking van de overdracht of van de licentieverlening van rechten;
2� de wijze waarop de overdracht of de licentieverlening van rechten plaatsvindt;
3� de nadere regels met betrekking tot de vergoeding voor de overdracht of licentieverlening;
4� de nadere regels met betrekking tot de transparantieplicht bedoeld in artikel XI.167/2;
5� de nadere regels met betrekking tot het mechanisme van aanpassing van contracten bedoeld in artikel XI.167/3;
6� het herroepingsrecht bedoeld in artikel XI.167/4;
7� methodes van alternatieve geschillenbeslechting.
Bij collectieve overeenkomsten wordt steeds een billijk evenwicht tussen de rechten en belangen van elk van de partijen nagestreefd.
De Koning kan, onder de voorwaarden en de procedure die Hij bepaalt, de collectieve overeenkomsten verbindend verklaren ten aanzien van rechthebbenden en gebruikers van dezelfde categorie als deze die de desbetreffende overeenkomsten hebben gesloten. In dit geval gaat Hij na of de partijen bij de overeenkomst paritair vertegenwoordigd waren en of de overeenkomst niet indruist tegen de geldende regelgeving. Indien de Koning vaststelt dat de overeenkomst niet voldoet aan deze voorwaarden, informeert Hij de partijen bij de collectieve overeenkomst over de redenen van deze beslissing.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 9, 113; Inwerkingtreding : 01-08-2022>
Art. XI.167/6. [1 De artikelen XI.167 tot XI.167/5 zijn van dwingend recht.]1
----------
(1)<Ingevoegd bij W 2022-06-19/03, art. 10, 113; Inwerkingtreding : 01-08-2022>
```

### economic-law-code-2013 p-3d3428f59f6ccf91b30eca45 (context by lk-24f9f5cc-556c-419f-81a6-c91b3cc0247d)

```text
Art. XI.168.[1 Wanneer het auteursrecht onverdeeld is [2 , en onverminderd artikel XI.245/1, � 2,]2 wordt de uitoefening ervan bij overeenkomst geregeld. Bij gebreke van een overeenkomst mag geen van de auteurs het recht afzonderlijk uitoefenen, behoudens rechterlijke beslissing in geval van onenigheid.
Iedere auteur blijft echter vrij om, in zijn naam en zonder tussenkomst van de andere auteurs, wegens inbreuk op het auteursrecht een rechtsvordering in te stellen en voor zijn deel schadevergoeding te eisen.
De rechter kan te allen tijde de machtiging tot publicatie van het werk afhankelijk stellen van de maatregelen die hij nuttig acht; hij kan, op verzoek van de auteur die zich tegen de publicatie verzet, beslissen dat deze niet zal delen in de kosten en baten van de exploitatie of dat zijn naam niet op het werk zal voorkomen.]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2015-07-20/15, art. 5, 027; Inwerkingtreding : 03-09-2015>
```

### economic-law-code-2013 p-ce37a9f963e97323b24eb256 (context by lk-286add53-0e76-4e5e-abb2-c91dffa6b62f)

```text
(1)<Ingevoegd bij W 2017-12-22/14, art. 23, 057; Inwerkingtreding : 01-02-2018>
Art. VII.62/5. [1 De door de consument geleden financi�le verliezen, met inbegrip van in rekening gebrachte kosten en interesten, die rechtstreeks voortvloeien uit het feit dat een bij het overstapproces betrokken betalingsdienstaanbieder zijn verplichtingen uit hoofde van artikel VII.62/2 niet is nagekomen, worden door die betalingsdienstaanbieder onverwijld en van rechtswege vergoed.
De aansprakelijkheid bedoeld in het eerste lid geldt niet in geval van overmacht.]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 24, 057; Inwerkingtreding : 01-02-2018>
Art. VII.62/6.[1 � 1. De betalingsdienstaanbieder stelt de volgende informatie over de overstapdienst beschikbaar voor consumenten:
1� de taken van de overdragende en de ontvangende betalingsdienstaanbieder voor elke stap van het overstapproces, bedoeld in artikel VII.62/2;
2� het tijdpad voor de voltooiing van de respectieve stappen;
3� de eventuele vergoedingen die voor het overstapproces in rekening worden gebracht;
4� alle informatie die de consument gevraagd zal worden te verstrekken;
5� de in artikel VII.216 bedoelde buitengerechtelijke geschillenbeslechtingprocedures;
6� indien toepasselijk, het geldende depositogarantiestelsel van de betalingsdienstaanbieder;
7� indien toepasselijk, de rechten bedoeld in artikel 5, lid 3, d), van Verordening (EU) nr. 260/2012;
8� de rechten overeengekomen op grond [2 van de artikelen VII.46 en VII.47]2.
� 2. De in paragraaf 1 bedoelde informatie wordt in alle kantoren van de betalingsdienstaanbieder die toegankelijk zijn voor consumenten, kosteloos op een [3 duurzame gegevensdrager]3 beschikbaar gesteld, is te allen tijde in elektronische vorm beschikbaar op zijn website, en wordt op eenvoudig verzoek kosteloos aan consumenten verstrekt.
Deze informatie is onmiddellijk en doorlopend te raadplegen op een voor de consument duidelijke en goed zichtbare plaats.]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 25, 057; Inwerkingtreding : 01-02-2018>
(2)<W 2018-07-19/09, art. 9, 063; Inwerkingtreding : 09-08-2018>
(3)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
```

### economic-law-code-2013 p-e68f11b678cd511f4fdbb9cc (cited by lk-286add53-0e76-4e5e-abb2-c91dffa6b62f)

```text
Art. VII.62/7. [1 Van zodra de betalers van terugkerende inkomende overschrijvingen en begunstigden van terugkerende domicili�ringen, die geen consument zijn, de informatie hebben ontvangen zoals bedoeld in artikel VII.62/2, � 5, 4� en 5�, dienen zij onverwijld, en uiterlijk op de door de consument aangeduide datum zoals bedoeld in artikel VII.62/2, hieraan gevolg te geven en de betalingen uit te voeren op de betaalrekening bij de ontvangende betalingsdienstaanbieder.
Bij gebreke hiervan mogen deze begunstigde schuldeisers van terugkerende domicili�ringen geen kosten of interesten aanrekenen, en dienen deze betalers van terugkerende inkomende overschrijvingen aan de schuldeisers van rechtswege en onverwijld een vergoeding te betalen gelijk aan de wettelijke interestvoet voor de nalatigheidsperiode. Desgevallend dienen deze begunstigden en betalers de kosten te dragen die rechtstreeks voortvloeien uit de niet naleving van het vorige lid.
Deze aansprakelijkheid geldt niet in geval van overmacht.
De Koning kan de termijn van uitvoering in het eerste lid nader bepalen, alsmede de minimumtermijn bedoeld in artikel 62/2 wijzigen voor wat betreft de uitvoering van terugkerende domicili�ringen en inkomende overschrijvingen, rekening houdende met een effici�nte dienstverlening.]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 26, 057; Inwerkingtreding : 01-02-2018>
HOOFDSTUK 10. [1 Gegevensbescherming.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
```

### economic-law-code-2013 p-51ecaaef5acdbec9cd5e5087 (context by lk-286add53-0e76-4e5e-abb2-c91dffa6b62f)

```text
Art. VII.63.[1 Onverminderd de toepassing van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens, is de verwerking van persoonsgegevens door betalingssystemen en betalingsdienstaanbieders toegelaten wanneer dit noodzakelijk en relevant is voor de voorkoming van, het onderzoek naar en de opsporing van betalingsbedrog.
[2 De verstrekking van informatie aan natuurlijke personen over de verwerking van persoonsgegevens en de verwerking van dergelijke gegevens en enige andere verwerking van persoonsgegevens voor de bij het onderhavige boek beoogde doeleinden geschiedt overeenkomstig de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens en de verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van de richtlijn 95/46/EG (algemene verordening gegevensbescherming).
De betalingsdienstaanbieders krijgen alleen met de uitdrukkelijke toestemming van de betalingsdienstgebruiker toegang tot persoonsgegevens die noodzakelijk zijn voor het uitvoeren van hun betalingsdiensten, en deze te verwerken en te bewaren.]2
De Koning kan, bij een in Ministerraad overlegd besluit, na advies van de Commissie voor de bescherming van de persoonlijke levenssfeer, de verwerkingsmodaliteiten voor de in dit boek omschreven en gerechtvaardigde doeleinden nader bepalen. ]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
(2)<W 2018-07-19/09, art. 11, 063; Inwerkingtreding : 09-08-2018>
HOOFDSTUK 11. [1 - Afwikkelingsvergoedingen]1
----------
(1)<Ingevoegd bij W 2016-06-29/01, art. 12, 036; Inwerkingtreding : 16-07-2016>
Art. VII.63/1. [1 De Koning kan voor binnenlandse debetkaarttransacties van consumenten in de zin van Verordening (EU) nr. 2015/751 een maximumpercentage en/of een maximaalbedrag van afwikkelingsvergoedingen vaststellen, overeenkomstig artikel 3, paragrafen 2 en 3, van Verordening (EU) nr. 2015/751.]1
----------
(1)<Ingevoegd bij W 2016-06-29/01, art. 13, 036; Inwerkingtreding : 16-07-2016>
Art. VII.63/2. [1 De Koning kan voor binnenlandse kredietkaarttransacties van consumenten in de zin van Verordening (EU) nr. 2015/751 een maximumpercentage en/of een maximaalbedrag van afwikkelingsvergoedingen vaststellen, overeenkomstig artikel 4 van Verordening (EU) nr. 2015/751.]1
----------
(1)<Ingevoegd bij W 2016-06-29/01, art. 14, 036; Inwerkingtreding : 16-07-2016>
Art. VII.63/3. [1 � 1. Er wordt een buitengerechtelijke klachtenregeling ingesteld met als doel adequate en doeltreffende buitengerechtelijke klachten- en verhaalprocedures te waarborgen en te bevorderen voor de beslechting van de geschillen die tussen begunstigden en hun betalingsdienstaanbieders ontstaan en die voortvloeien uit de bepalingen van Verordening (EU) nr. 2015/751 en de bepalingen van het koninklijk besluit genomen in uitvoering van artikel VII.63/1 en van artikel VII.63/2.
De begunstigden en de betalingsdienstaanbieders moeten respectievelijk worden begrepen in de zin van artikel 2, 13), en artikel 2, 24), van Verordening (EU) nr. 2015/751.
� 2. De ombudsdienst aangeduid om de taak omschreven in paragraaf 1 uit te voeren, is de ombudsdienst voor financi�le diensten ingesteld krachtens artikel VII.216.
� 3. De buitengerechtelijke regeling van geschillen tussen consumenten en betalingsdienstaanbieders in het raam van de Verordening (EU) nr. 2015/751 wordt geregeld in de statuten en reglementen van de ombudsdienst voor financi�le diensten ingesteld krachtens artikel VII.216.
```

### economic-law-code-2013 p-5e14c876936f1aa7a406927a (context by lk-286add53-0e76-4e5e-abb2-c91dffa6b62f)

```text
Art. VII.62. [1 Uitgevers van elektronisch geld mogen geen rente of andere voordelen toekennen die samenhangen met de lengte van de periode gedurende dewelke een houder van elektronisch geld het elektronisch geld aanhoudt.]1
----------
(1)<Ingevoegd bij W 2014-04-19/39, art. 3, 021; Inwerkingtreding : 29-05-2014 (zie KB2014-04-19/40, art. 1)>
HOOFDSTUK 9/1. [1 - Overstapdienst betaalrekeningen]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 19, 057; Inwerkingtreding : 01-02-2018>
Art. VII.62/1. [1 Elke betalingsdienstaanbieder biedt een overstapdienst aan tussen betaalrekeningen in dezelfde munteenheid aan elke consument die een betaalrekening opent of aanhoudt.]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 20, 057; Inwerkingtreding : 01-02-2018>
Art. VII.62/2.[1 � 1. De overstapdienst wordt door de ontvangende betalingsdienstaanbieder ge�nitieerd op verzoek van de consument.
De aanvraag gebeurt schriftelijk, door middel van een aanvraagformulier dat in alle mogelijkheden van paragraaf 2 voorziet, en dat op papier of op elektronische wijze ter beschikking wordt gesteld door de ontvangende betalingsdienstaanbieder.
De aanvraag wordt ondertekend door elke houder van de desbetreffende betaalrekening, en de ontvangende betalingsdienstaanbieder verstrekt een kopie van de toestemming aan elk van hen.
De toestemming wordt opgesteld in een offici�le taal van de plaats waar de overstapdienst ge�nitieerd wordt of in een andere door de partijen overeengekomen taal.
De Koning kan het aanvraagformulier standaardiseren, rekening houdend met de specifieke mogelijkheden, de benodigde informatie, en de specifieke toestemmingen voorzien in dit artikel.
� 2. De ontvangende betalingsdienstaanbieder verricht de overstapdienst bij ontvangst van de door de consument verleende toestemming. Bij twee of meer rekeninghouders wordt de toestemming door elk van de rekeninghouders verleend.
De toestemming biedt de consument de mogelijkheid de overdragende betalingsdienstaanbieder specifiek toestemming te verlenen om elk van de in paragraaf 3 vermelde taken te verrichten, en de ontvangende betalingsdienstaanbieder specifiek toestemming te verlenen om elk van de in paragraaf 5 vermelde taken te verrichten.
De toestemming vermeldt dat de door de consument geblokkeerde inningen in uitvoering van artikel 5, lid 3, d), van Verordening (EU) nr. 260/2012 niet worden overgedragen.
De toestemming biedt de consument tevens de mogelijkheid te vermelden vanaf welke datum de doorlopende betalingsopdrachten, overschrijvingen met memodatum, domicili�ringen moeten worden uitgevoerd vanaf de bij de ontvangende betalingsdienstaanbieder geopende of aangehouden betaalrekening.
Deze datum ligt ten minste vijf werkdagen na de datum waarop de ontvangende betalingsdienstaanbieder de documenten ontvangt die de overdragende betalingsdienstaanbieder overeenkomstig paragraaf 4 heeft meegedeeld.
� 3. Binnen twee werkdagen na de ontvangst van de in paragraaf 2 bedoelde toestemming verzoekt de ontvangende betalingsdienstaanbieder aan de overdragende betalingsdienstaanbieder, indien de door de consument verleende toestemming daarin voorziet, de volgende taken uit te voeren:
```

### economic-law-code-2013 p-569f04a18ce6833de7fe7511 (cited by lk-286add53-0e76-4e5e-abb2-c91dffa6b62f)

```text
1� aan de ontvangende betalingsdienstaanbieder en aan de consument een lijst toezenden van de bestaande doorlopende betalingsopdrachten, overschrijvingen met memodatum, alsmede de beschikbare informatie over mandaten voor domicili�ringen die worden overgedragen, en indien de consument hiervan gebruik heeft gemaakt, de door hem uitgeoefende rechten zoals bedoeld in artikel 5, lid 3, d), van Verordening (EU) nr. 260/2012;
2� aan de ontvangende betalingsdienstaanbieder en aan de consument de beschikbare informatie toezenden over terugkerende inkomende overschrijvingen en door de begunstigde schuldeiser aangestuurde domicili�ringen die dertien maanden voorafgaand aan de toestemming van de consument zoals bedoeld in paragraaf 2, op de betaalrekening van de consument zijn uitgevoerd;
3� indien de overdragende betalingsdienstaanbieder geen systeem aanbiedt voor het automatisch doorzenden van inkomende overschrijvingen en domicili�ringen naar de betaalrekening die de consument bij de ontvangende betalingsdienstaanbieder aanhoudt, vanaf de in de toestemming bepaalde datum ophouden domicili�ringen en inkomende overschrijvingen te aanvaarden;
4� vanaf de in de toestemming bepaalde datum doorlopende betalingsopdrachten en overschrijvingen met memodatum annuleren;
5� op de door de consument bepaalde datum enig overblijvend positief saldo naar de bij de ontvangende betalingsdienstaanbieder geopende of aangehouden betaalrekening overbrengen;
6� op de door de consument bepaalde datum de bij de overdragende betalingsdienstaanbieder aangehouden betaalrekening opheffen, en
7� op de door de consument bepaalde datum de betaalinstrumenten die verbonden zijn met de bij de overdragende betalingsdienstaanbieder aangehouden betaalrekening annuleren.
� 4. Bij ontvangst van een verzoek van de ontvangende betalingsdienstaanbieder voert de overdragende betalingsdienstaanbieder de volgende taken uit indien de toestemming van de consument daarin voorziet:
1� binnen drie werkdagen aan de ontvangende betalingsdienstaanbieder de in paragraaf 3, 1� en 2�, bedoelde informatie toezenden;
2� indien de overdragende betalingsdienstaanbieder geen systeem aanbiedt voor het automatisch doorzenden van de inkomende overschrijvingen en domicili�ringen naar de betaalrekening die de consument bij de ontvangende betalingsdienstaanbieder heeft geopend of aanhoudt, vanaf de in de toestemming bepaalde datum ophouden inkomende overschrijvingen en domicili�ringen te aanvaarden.
De overdragende betalingsdienstaanbieder stelt de betaler of de begunstigde in kennis van de redenen voor niet-aanvaarding van de uitvoering van de betalingstransactie minstens gedurende dertien maanden vanaf de datum waarop de betalingsdienst niet meer wordt uitgevoerd;
3� vanaf de in de toestemming bepaalde datum doorlopende overschrijvingsopdrachten en overschrijvingen met memodatum annuleren;
4� op de in de toestemming bepaalde datum enig overblijvend positief saldo van de betaalrekening overdragen naar de bij de ontvangende betalingsdienstaanbieder geopende of aangehouden betaalrekening;
5� de betaalrekening op de in de toestemming bepaalde datum opheffen indien de consument met betrekking tot deze betaalrekening geen openstaande verplichtingen meer heeft, mits de onder 1�, 2� en 4� bedoelde verrichtingen zijn voltooid. Indien er van dergelijke openstaande verplichtingen sprake is, stelt de betalingsdienstaanbieder de consument er onverwijld van in kennis dat de betaalrekening van de consument niet kan worden opgeheven.
� 5. Binnen ��n werkdag na ontvangst van de in paragraaf 3 bedoelde informatie waarom de overdragende betalingsdienstaanbieder is verzocht, voert de ontvangende betalingsdienstaanbieder de volgende taken uit voor zover en zoals vermeld in de toestemming en voor zover de door de overdragende betalingsdienstaanbieder of door de consument verstrekte informatie de ontvangende betalingsdienstaanbieder daartoe in staat stelt:
1� de doorlopende overschrijvingsopdrachten en overschrijvingen met memodatum waarom door de consument is verzocht, instellen en vanaf de in de toestemming bepaalde datum uitvoeren;
2� alle nodige voorbereidingen treffen om domicili�ringen te aanvaarden, en deze aanvaarden vanaf de in de toestemming bepaalde datum;
3� desgevallend de consument in kennis stellen van zijn uitgeoefende rechten bij de overdragende betalingsdienstaanbieder overeenkomstig artikel 5, lid 3, onder d), van Verordening (EU) nr. 260/2012;
4� de in de toestemming vermelde betalers die terugkerende inkomende overschrijvingen naar een betaalrekening van een consument verrichten, in kennis stellen van de gegevens betreffende de betaalrekening van de consument bij de ontvangende betalingsdienstaanbieder, en de betalers een kopie van de door de consument verleende toestemming toezenden. Als de ontvangende betalingsdienstaanbieder niet over alle informatie beschikt die hij nodig heeft om de betaler te informeren, verzoekt hij de consument of de overdragende betalingsdienstaanbieder de ontbrekende informatie te verstrekken;
5� de in de toestemming vermelde begunstigden die gebruikmaken van domicili�ringen vanaf de betaalrekening van de consument om geldmiddelen te innen, met uitzondering van de inningen geblokkeerd in uitvoering van artikel 5, lid 3, d), van Verordening (EU) nr. 260/2012, op de hoogte brengen van de gegevens betreffende de betaalrekening van de consument bij de ontvangende betalingsdienstaanbieder, en van de datum vanaf welke domicili�ringen vanaf die betaalrekening zullen worden uitgevoerd, en de begunstigden een kopie van de door de consument verleende toestemming toezenden. Als de ontvangende betalingsdienstaanbieder niet over alle informatie beschikt die hij nodig heeft om de begunstigde te informeren, verzoekt hij de consument of de overdragende betalingsdienstaanbieder de ontbrekende informatie te verstrekken.
```

### economic-law-code-2013 p-1d6b6110c735a9e9f211518d (cited by lk-286add53-0e76-4e5e-abb2-c91dffa6b62f)

```text
Wat betreft het toezenden van de kopie van de door de consument verleende toestemming, bedoeld onder 4� en 5�, eerste lid, dient de betalingsdienstaanbieder gepaste maatregelen te nemen op het gebied van beveiliging en risicobeperking, teneinde de betalingsdienstgebruiker afdoende te beschermen tegen bedrog en misbruik van gevoelige betalingsgegevens.
Indien de consument besluit persoonlijk de onder 4� en 5�, eerste lid, bedoelde informatie te verstrekken aan de betalers of begunstigden in plaats van overeenkomstig paragraaf 2 daartoe aan de ontvangende betalingsdienstaanbieder specifieke toestemming te verlenen, verstrekt de ontvangende betalingsdienstaanbieder aan de consument standaardbrieven met de gegevens van de betaalrekening en de in de toestemming vermelde aanvangsdatum, waarbij de in het eerste lid bedoelde termijn in acht wordt genomen.
� 6. Onverminderd de toepassing van [2 artikel VII.37, � 2]2, blokkeert de overdragende betalingsdienstaanbieder v��r de in de door de consument verleende toestemming vermelde datum geen betaalinstrumenten, zodat de verlening van betalingsdiensten aan de consument niet wordt onderbroken gedurende het overstapproces.
Wanneer de betaalrekening bij de overdragende betalingsdienstaanbieder gekoppeld is aan betaalinstrumenten waarbij de betalingstransacties afgerekend worden met betalingsuitstel, zal die betaalrekening uiterlijk drie maanden na overdracht van het batig saldo op de nieuwe betaalrekening worden afgesloten. Voor die periode, waarin de oude betaalrekening open blijft, zullen geen kosten voor het beheer van deze betaalrekening worden aangerekend.
� 7. De Koning kan de termijnen bepaald in dit artikel wijzigen, zonder het maximum van het globaal tijdsbestek als bedoeld in de paragrafen 1 tot en met 6, te overschrijden.]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 21, 057; Inwerkingtreding : 01-02-2018>
(2)<W 2018-07-19/09, art. 8, 063; Inwerkingtreding : 09-08-2018>
Art. VII.62/3. [1 � 1. Indien een consument de betalingsdienstaanbieder bij welke hij een betaalrekening aanhoudt, in kennis stelt van zijn voornemen een betaalrekening te openen bij een in een ander land gevestigde betalingsdienstaanbieder, biedt eerstgenoemde betalingsdienstaanbieder, na ontvangst van het desbetreffende verzoek, de consument de volgende bijstand aan:
1� het kosteloos verstrekken van een lijst van alle bestaande doorlopende betalingsopdrachten, van alle voor en door de betaler-schuldenaar aangestuurde mandaten voor domicili�ringen, indien beschikbaar, en van de beschikbare informatie over terugkerende inkomende overschrijvingen, de overschrijvingen met memodatum en door de begunstigde schuldeiser ge�nitieerde domicili�ringen die minstens gedurende de voorafgaande dertien maanden voorafgaand aan de datum van de toestemming op de betaalrekening van de consument zijn uitgevoerd. Deze lijst houdt voor de nieuwe betalingsdienstaanbieder geenszins de verplichting in diensten te gaan aanbieden die hij niet verricht;
2� de overdracht van enig overblijvend positief saldo van de aangehouden betaalrekening naar de bij de nieuwe betalingsdienstaanbieder geopende of aangehouden betaalrekening, mits het verzoek alle gegevens bevat die nodig zijn om de nieuwe betalingsdienstaanbieder en de nieuwe betaalrekening te kunnen identificeren;
3� de be�indiging van de aangehouden betaalrekening;
4� de opheffing van de aan de betaalrekening verbonden betaalinstrumenten.
� 2. De betalingsdienstaanbieder bij welke de consument een betaalrekening aanhoudt, voltooit, mits de consument ten opzichte van deze betaalrekening geen openstaande verplichtingen meer heeft, de in paragraaf 1 bedoelde stappen op de door de consument bepaalde datum, welke ten minste zes werkdagen na de ontvangst van het verzoek van de consument aan de betalingsdienstaanbieder valt. Indien er van openstaande verplichtingen sprake is, stelt de betalingsdienstaanbieder de consument er onverwijld van in kennis dat zijn rekening niet kan worden be�indigd.]1
----------
(1)<Ingevoegd bij W 2017-12-22/14, art. 22, 057; Inwerkingtreding : 01-02-2018>
Art. VII.62/4. [1 � 1. De overdragende of ontvangende betalingsdienstaanbieder zorgt ervoor dat de consument in staat is kosteloos toegang te verkrijgen tot zijn persoonlijke informatie betreffende bestaande doorlopende betalingsopdrachten, overschrijvingen met memodatum, domicili�ringen, en de betaalinstrumenten gekoppeld aan een betaalrekening die in hun bezit zijn.
� 2. De overdragende betalingsdienstaanbieder die de door de ontvangende betalingsdienstaanbieder overeenkomstig artikel VII.62/2, � 4, 1�, gevraagde informatie verstrekt, brengt hiervoor geen kosten in rekening voor de consument of de ontvangende betalingsdienstaanbieder.
Er mogen geen kosten worden aangerekend aan de consument voor het be�indigen van de rekening en voor de overstapdienst, met uitzondering van eventuele portokosten in het kader van andere krachtens artikel VII.62/2 verleende diensten dan deze bedoeld in de paragrafen 1 tot en met 3 van die bepaling.]1
----------
```

### economic-law-code-2013 p-f71439c8a21fadc8a13bd4cd (context by lk-293817a7-2025-43ff-afe7-94b0b78ba7a2)

```text
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 1. - [1 Algemene verplichting tot informatie van de consument]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.1/1. [1 � 1. Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
� 2. Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 92, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-64238afe197903fcd8e34bac (cited by lk-293817a7-2025-43ff-afe7-94b0b78ba7a2)

```text
Art. VI.2.[1 Vooraleer een consument wordt gebonden door een andere overeenkomst dan een overeenkomst op afstand of een buiten verkoopruimten gesloten overeenkomst, of [6 door een overeenkomst bedoeld in artikel VI.66, � 1, verstrekt]6 de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie, indien die informatie al niet duidelijk is uit de context:
1� de voornaamste kenmerken van het product, op een wijze die is aangepast aan het gebruikte communicatiemiddel en aan het betrokken product;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam, het geografische adres waar zij gevestigd is en haar telefoonnummer;
3� de totale prijs van het product, met inbegrip van alle belastingen, en alle diensten die door de consument verplicht moeten worden bijbetaald, of, als door de aard van het product de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings-, of portokosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, in ieder geval het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn;
4� desgevallend, de wijze van betaling, levering, uitvoering, de termijn waarbinnen de onderneming zich verbindt het product te leveren en het beleid van de onderneming inzake klachtenbehandeling;
5� [8 een herinnering aan het bestaan van de wettelijke conformiteitsgarantie voor goederen, digitale inhoud en digitale diensten en voor wat betreft goederen de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar zoals bepaald in de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek, die op een in het oog springende manier wordt verstrekt met behulp van de in artikel VI.2/2 bedoelde geharmoniseerde kennisgeving;]8
6� desgevallend, de duur van de overeenkomst, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
7� desgevallend, de verkoopsvoorwaarden, rekening houdend met de door de consument uitgedrukte behoefte aan informatie en met het door de consument meegedeelde of redelijkerwijze voorzienbare gebruik;
8� [6 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]6
9� [6 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]6]1
[8 9� /1 voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;]8
[2 10� [4 ...]4]2;
[8 11� desgevallend, de repareerbaarheidsscore voor de goederen;
12� indien de bepaling onder 11� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen;
13� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in artikel VI.2/2 bedoelde geharmoniseerde etiket;
14� desgevallend, het bestaan van en de voorwaarden voor diensten na verkoop en commerci�le garanties na verkoop.]8
[7 De Koning kan voor de producten die Hij aanwijst, nader bepalen welke aanvullende informatie de onderneming aan de consument verstrekt en op welke wijze deze informatie verstrekt wordt vooraleer deze gebonden is door een overeenkomst zoals bedoeld in het eerste lid. Hij kan ook het gebruik van een gestandaardiseerd informatiedocument opleggen.]7
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-05-15/02, art. 40, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
```

### economic-law-code-2013 p-a0da0b0bf1d9e0b20c4f4482 (cited by lk-293817a7-2025-43ff-afe7-94b0b78ba7a2)

```text
(3)<W 2015-12-18/17, art. 48, 029; Inwerkingtreding : 08-01-2016>
(4)<W 2019-05-02/28, art. 7, 077; Inwerkingtreding : 01-12-2019>
(5)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(6)<W 2022-05-08/01, art. 8, 107; Inwerkingtreding : 28-05-2022>
(7)<W 2022-09-25/14, art. 10, 120; Inwerkingtreding : 26-01-2023>
(8)<W 2026-07-22/06, art. 5, 148; Inwerkingtreding : 27-09-2026>
Art. VI.2/1. [1 Artikel VI.2 is ook van toepassing wanneer de onderneming digitale inhoud die niet op een materi�le drager wordt geleverd of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens verstrekt aan de onderneming of zich ertoe verbindt deze te verstrekken, behalve wanneer de persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op materi�le drager wordt geleverd of de digitale inhoud of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]1
----------
(1)<Ingevoegd bij W 2022-05-08/01, art. 9, 107; Inwerkingtreding : 28-05-2022>
Art. VI.2/2. [1 De vorm en de inhoud van de in artikel VI.2, eerste lid, 5�, bedoelde geharmoniseerde kennisgeving en van het in artikel VI.2, eerste lid, 13�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]1
----------
(1)<Ingevoegd bij W 2026-07-22/06, art. 6, 148; Inwerkingtreding : 27-09-2026>
HOOFDSTUK 2. - [1 Prijsaanduiding]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-60c2d08ca5a4a477c4ca9aed (context by lk-293817a7-2025-43ff-afe7-94b0b78ba7a2)

```text
Art. VI.3. [1 � 1. Behalve bij openbare verkoop, duidt elke onderneming die aan de consument goederen te koop aanbiedt, de prijs hiervan schriftelijk en ondubbelzinnig aan.
Indien de goederen te koop uitgestald zijn, is de prijs bovendien leesbaar en goed zichtbaar aangeduid.
� 2. Elke onderneming die aan de consument homogene diensten aanbiedt, duidt de prijs hiervan schriftelijk, leesbaar, goed zichtbaar en ondubbelzinnig aan.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-8b43f218d3d168cc49142f7b (context by lk-34ddb63c-4703-4e0b-983a-14a533d74292)

```text
Art. XII.37. [1 Een gekwalificeerde vertrouwensdienstverlener die zijn activiteiten stopzet om redenen buiten zijn wil of in geval van faillissement, brengt het Toezichthoudend orgaan daarvan onmiddellijk op de hoogte. Hij licht de gebruikers van de diensten in over de maatregelen genomen om te voldoen aan de in artikel 24, paragraaf 2, punt h) van verordening 910/2014 bepaalde verplichting en gaat desgevallend over tot de intrekking van de gekwalificeerde certificaten.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 24, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-056ba9c16d13df368665ca9f (cited by lk-34ddb63c-4703-4e0b-983a-14a533d74292)

```text
Art. XII.38. [1 � 1. Bij de be�indiging van het contract betreffende de gekwalificeerde elektronische archiveringsdienst, om welke reden ook, kan de verlener van een gekwalificeerde elektronische archiveringsdienst tegenover de gebruiker van de dienst geen retentierecht op de gegevens aanvoeren.
� 2. Bij de be�indiging van het contract betreffende de gekwalificeerde elektronische archiveringsdienst, om welke reden ook, vraagt de verlener van een gekwalificeerde elektronische archiveringsdienst in een aangetekende zending, gericht aan de gebruiker van de dienst, wat er dient te gebeuren met de gegevens die hem werden toevertrouwd.
Bij gebreke van antwoord van de gebruiker van de dienst binnen de drie maanden na de in het eerste lid bedoelde vraag, kan de dienstverlener overgaan tot vernietiging van de gegevens, behoudens uitdrukkelijk verbod van een gerechtelijke overheid of een bevoegd bestuur en onder voorbehoud van de toepassing van de wettelijke en reglementaire bepalingen betreffende de bewaring en verwijdering van archieven van de openbare sector, in het bijzonder van artikel 5 van de archiefwet van 24 juni 1955.
Wanneer de gebruiker van de dienst vraagt om de gegevens terug te bezorgen of over te dragen naar een andere dienstverlener, bezorgt de dienstverlener de gegevens alsook de informatie bedoeld in artikel 24, paragraaf 2, punt h) van verordening 910/2014 desgevallend terug aan de gebruiker van de dienst of draagt ze over naar de andere aangewezen dienstverlener, binnen een redelijke termijn en in een leesbare en bruikbare vorm, overeengekomen met de gebruiker van de dienst of met de nieuwe dienstverlener, met instemming van de gebruiker van de dienst.]1
----------
(1)<Ingevoegd bij W 2016-07-21/40, art. 25, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
```

### economic-law-code-2013 p-cd63fd415bee3db57bd56079 (context by lk-34ddb63c-4703-4e0b-983a-14a533d74292)

```text
Art. XII.N1. [1 BIJLAGE I
Eisen betreffende gekwalificeerde elektronische archiveringsdiensten
Onverminderd de bepalingen van verordening 910/2014 die van toepassing zijn op de gekwalificeerde vertrouwensdienstverlener, moet de in Belgi� gevestigde gekwalificeerde vertrouwensdienstverlener die een gekwalificeerde elektronische archiveringsdienst aanbiedt :
a) zich, in voorkomend geval, houden aan de artikelen 34 en 40 van verordening 910/2014;
b) zich ervan weerhouden om gegevens die hem zijn toevertrouwd voor andere gevallen te gebruiken dan deze opgesomd onder de punten b), c), d) en e) van artikel 5 van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens;
c) de noodzakelijke maatregelen treffen, rekening houdend met de stand van de techniek, voor het leesbaar houden van de gegevens tenminste tijdens de wettelijk of reglementair opgelegde dan wel de contractueel overeengekomen duur;
d) de noodzakelijke middelen aanwenden, rekening houdend met de stand van de techniek om de integriteit en authenticiteit van de bewaarde elektronische gegevens te bewaren en om iedere verandering van de bewaarde elektronische gegevens tijdens de bewaring, het consulteren of het overbrengen te vermijden, onder voorbehoud van de veranderingen betreffende de drager of het elektronische formaat van de gegevens die nodig zijn voor de uitvoering van hun dienst;
e) op verzoek van de afnemer van de dienst binnen een redelijke termijn de hem door de gebruiker van de dienst opgegeven gegevens aan deze laatste terug te geven in een leesbare en bruikbare vorm, overeengekomen met de afnemer;
f) ervoor zorgen dat het proces van vrijwillige vernietiging van de bewaarde gegevens het niet mogelijk maakt om ze volledig of gedeeltelijk te herstellen;
g) gebruik maken van een gekwalificeerde elektronische tijdstempel telkens wanneer de datum en/of het uur moet worden vastgesteld;
h) bij het inscannen van papieren originelen :
1� gebruik maken van een systeem, materiaal en procedures die een getrouwe, duurzame en volledige reproductie van het papieren document garanderen,
2� tijdens de inscanningsprocedure de kwaliteit en de getrouwheid van de digitale kopie�n stipt en regelmatig toetsen aan het papieren origineel,
3� overgaan tot een systematische en volledige registratie en klassering van de gegevens,
4� een systeem van beschrijving van de gescande dossiers en documenten gebruiken waarbij minstens volgende inlichtingen zijn vermeld:
- de naam van het dossier of van het document,
- de identificatiecode,
- de auteur,
- de beschrijving,
- de datum,
```

### economic-law-code-2013 p-da731f6f2779a552d2467c27 (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
(3)<W 2015-10-26/06, art. 61, 028; Inwerkingtreding : 09-11-2015>
(4)<W 2018-07-30/47, art. 39, 065; Inwerkingtreding : 15-09-2018>
(5)<W 2019-04-04/53, art. 35, 080; Inwerkingtreding : 01-09-2019>
(6)<W 2021-11-28/08, art. 16, 102; Inwerkingtreding : 25-12-2021>
(7)<W 2022-05-08/01, art. 37, 107; Inwerkingtreding : 28-05-2022>
(8)<W 2022-03-17/07, art. 19, 111; Inwerkingtreding : 01-07-2022>
(9)<W 2022-09-25/14, art. 33, 120; Inwerkingtreding : 26-01-2023>
(10)<W 2023-11-05/07, art. 58, 123; Inwerkingtreding : 21-12-2023>
(11)<W 2024-02-08/05, art. 8, 128; Inwerkingtreding : 29-02-2024>
(12)<W 2024-02-09/19, art. 53, 129; Inwerkingtreding : 31-03-2024>
(13)<W 2026-07-19/05, art. 28, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-9aa71b45078ca770e08397ad (cited by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. XV.84.[1 Met een sanctie van niveau 3 worden gestraft, zij die te kwader trouw de bepalingen van boek VI van dit Wetboek [2 en zijn uitvoeringsbesluiten]2 overtreden, met uitzondering van die welke bedoeld zijn in [2 de artikelen XV.85, XV.85/1]2, XV.86 en XV.126 en met uitzondering van de inbreuken bedoeld in artikel VI. 104.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 5, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2023-11-05/07, art. 59, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-d67c526ef7f6d5230d56ce18 (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. XV.85. [1 Met een sanctie van niveau 3 worden gestraft :
1� zij die de beschikking niet naleven van een vonnis of een arrest gewezen krachtens artikel [5 XVII.1/4]5, als gevolg van een vordering tot staking;
2� zij die opzettelijk, zelf of door een tussenpersoon, de aanplakbrieven, aangebracht met toepassing van de artikelen XVII. 5 en XV.131, geheel of gedeeltelijk vernietigen, verbergen of verscheuren;]1
[2 3� de ondernemingen die de ontleding of controle door een onafhankelijk laboratorium [4 bedoeld in artikel XV.3, 8�,]4 niet doen uitvoeren;
4� de ondernemingen die een maatregel genomen in uitvoering van artikel XV.16/2 niet respecteren;]2
[3 5� zij die de bepalingen van artikel VI.97, 4�, betreffende misleiding met betrekking tot de prijs, de prijsberekening of het prijsvoordeel overtreden;]3
[6 6� zij die de bepalingen van artikel VI.81 betreffende het gezamenlijk aanbod van financi�le diensten overtreden.]6
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 5, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2016-06-29/01, art. 44, 036; Inwerkingtreding : 16-07-2016>
(3)<W 2018-07-30/47, art. 40, 065; Inwerkingtreding : 15-09-2018>
(4)<W 2020-09-29/05, art. 52, 092; Inwerkingtreding : 30-11-2020>
(5)<W 2024-04-21/10, art. 3, 134; Inwerkingtreding : 10-06-2024>
(6)<W 2024-05-03/21, art. 37, 135; Inwerkingtreding : 01-01-2025>
Art. XV.85/1. [1 Met een sanctie van niveau 4 worden gestraft zij die, te kwader trouw, de bepalingen van artikel VI.97, 4�, betreffende misleiding met betrekking tot de prijs, de prijsberekening of het prijsvoordeel overtreden.]1
----------
(1)<Ingevoegd bij W 2018-07-30/47, art. 41, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-60e437bbe9db01a9118aaf24 (cited by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. XV.69.[1 De bepalingen van Boek I van het Strafwetboek [2 ,met inbegrip van hoofdstuk VII en van artikel 85,]2 zijn van toepassing op de inbreuken bedoeld in dit Wetboek, onder voorbehoud van toepassing van de hiernavermelde bijzondere bepalingen.]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
(2)<W 2015-10-26/06, art. 60, 028; Inwerkingtreding : 09-11-2015>
Art. XV.69/1. [1 Het openbaar ministerie bezorgt aan de bevoegde ambtenaren bedoeld in artikel XV.60/4 een kennisgeving van zijn beslissing om al dan niet strafvervolging in te stellen, een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek voor te stellen.
Wanneer het openbaar ministerie afziet van het instellen van een strafvervolging en van het voorstellen van een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of van een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek, of wanneer het openbaar ministerie geen beslissing heeft genomen binnen een termijn van drie maanden te rekenen van de dag van ontvangst van het proces-verbaal waarin de inbreuk werd vastgelegd, beslissen de bevoegde ambtenaren bedoeld in artikel XV.60/4 of de procedure voor de administratieve sanctie wordt opgestart.]1
----------
(1)<Ingevoegd bij W 2020-09-29/05, art. 50, 092; Inwerkingtreding : 30-11-2020>
Art. XV.69/2. [1 Indien het openbaar ministerie afziet van het instellen van een strafvervolging en van het voorstellen van een minnelijke schikking bedoeld in artikel 216bis van het Wetboek van strafvordering of van een bemiddeling in strafzaken bedoeld in artikel 216ter van hetzelfde Wetboek en indien er aanvullende onderzoeksdaden hebben plaatsgevonden, bezorgt het een afschrift van de procedurestukken van deze onderzoeksdaden aan de bevoegde ambtenaren bedoeld in artikel XV.60/4.]1
----------
(1)<Ingevoegd bij W 2020-09-29/05, art. 51, 092; Inwerkingtreding : 30-11-2020>
```

### economic-law-code-2013 p-bab0aa799dbf90193488db04 (cited by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. XV.70.[1 � 1. De inbreuken op de bepalingen van dit Wetboek, van zijn uitvoeringsbesluiten, van de wetten en uitvoeringsbesluiten waarvoor dit boek in sancties voorziet en van de verordeningen van de Europese Unie waarvoor dit boek in sancties voorziet, worden bestraft met een sanctie tussen niveau 1 en niveau 6, en dit als volgt:
1� de sanctie van niveau 1 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 5 000 euro of tot 4 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
2� de sanctie van niveau 2 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 10 000 euro of tot 4 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
3� de sanctie van niveau 3 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 25 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
4� de sanctie van niveau 4 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 26 euro tot een maximumbedrag van 50 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt;
5� de sanctie van niveau 5 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 250 euro tot een maximumbedrag van 100 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt, en een gevangenisstraf van ��n maand tot ��n jaar of uit ��n van die straffen alleen;
6� de sanctie van niveau 6 bestaat uit een strafrechtelijke geldboete van een minimumbedrag van 500 euro tot een maximumbedrag van 100 000 euro of tot 6 % van de totale jaaromzet in het laatst afgesloten boekjaar voorgaand aan het opleggen van de geldboete waarover gegevens beschikbaar zijn die toelaten om de jaaromzet vast te stellen, indien dit een hoger bedrag vertegenwoordigt, en een gevangenisstraf van ��n jaar tot vijf jaar of uit ��n van die straffen alleen.
� 2. Indien geen informatie beschikbaar is over de totale jaaromzet bedoeld in paragraaf 1, bedraagt het maximumbedrag van de geldboete 2 miljoen euro.
In geval van een grensoverschrijdende inbreuk, kan de jaaromzet verwezenlijkt in de andere landen waar de inbreuk is begaan, opgenomen worden in de berekening van de jaaromzet voor de bepaling van het maximumbedrag van de geldboete bedoeld in paragraaf 1.
Wanneer er overeenkomstig artikel 21 van Verordening (EU) 2017/2394 van het Europees Parlement en de Raad van 12 december 2017 betreffende samenwerking tussen de nationale autoriteiten die verantwoordelijk zijn voor handhaving van de wetgeving inzake consumentenbescherming en tot intrekking van Verordening (EG) nr. 2006/2004 sancties worden opgelegd, wordt de totale jaaromzet verwezenlijkt in de betrokken lidstaten in elk geval opgenomen in de berekening van het maximumbedrag van de geldboete bedoeld in paragraaf 1.
� 3. Voor het opleggen van de sanctie wordt rekening gehouden met de volgende niet-limitatieve en indicatieve criteria:
1� de aard, de ernst, de omvang en de duur van de inbreuk;
2� de door de onderneming genomen maatregelen om de door de consumenten geleden schade te beperken of te verhelpen;
3� de eerdere inbreuken van de onderneming;
4� de door de onderneming als gevolg van de inbreuk behaalde financi�le voordelen of vermeden verliezen, als daarover relevante informatie beschikbaar is;
5� de sancties die in grensoverschrijdende zaken in andere lidstaten aan de onderneming zijn opgelegd voor dezelfde inbreuk, wanneer informatie over dergelijke sancties beschikbaar is via het bij Verordening (EU) 2017/2394 van het Europees Parlement en de Raad opgericht mechanisme;
6� de andere verzwarende of verzachtende omstandigheden die van toepassing zijn op de zaak.]1
----------
(1)<W 2022-05-08/01, art. 36, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-71dcf1325456ea3fb3f61659 (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. XV.71. [1 Wanneer de feiten voorgelegd aan de rechtbank, het voorwerp zijn van een vordering tot staking, kan er over de strafvervolging pas uitspraak gedaan worden nadat over de vordering tot staking een in kracht van gewijsde getreden beslissing is genomen.]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
```

### economic-law-code-2013 p-84b8fe1a2d2a46657e917a6c (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 34, 137; Inwerkingtreding : 01-10-2024>
(2)<W 2026-04-20/10, art. 25, 145; Inwerkingtreding : 17-05-2026>
Afdeling 2. [1 - Schrapping uit het openbaar nationaal register van organisaties voor data-altru�sme]1
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 35, 137; Inwerkingtreding : 01-10-2024>
Art. XV.68/2.[1 Indien niet of niet meer wordt voldaan aan de voorwaarden opgesomd in [2 de artikelen 18 tot 21 en 31 van Verordening 2022/868]2, kan de registratie worden geschrapt door de in artikel XV.66/8, � 2, bedoelde bevoegde ambtenaren. Die laatsten brengen het inschrijvingsorgaan daarvan op de hoogte, zodat de informatie kan worden doorgegeven aan de Europese Commissie.
De schrapping uit het openbaar nationaal register treedt in werking vanaf de derde dag die volgt op de kennisgeving aan de betrokkene via aangetekende zending met ontvangstbevestiging.]1
----------
(1)<Ingevoegd bij W 2024-05-15/13, art. 36, 137; Inwerkingtreding : 01-10-2024>
(2)<W 2026-04-20/10, art. 26, 145; Inwerkingtreding : 17-05-2026>
TITEL 3. - [1 De strafrechtelijke handhaving van dit Wetboek en zijn uitvoeringsbesluiten]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
HOOFDSTUK 1. - [1 Algemene bepalingen]1
----------
(1)<Ingevoegd bij KB 2013-11-20/02, art. 2, 005; Inwerkingtreding : 12-12-2013 (zie KB 2013-12-08/01, art. 6)>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-34df206e-03fe-46a5-a774-3825e0055d61)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-34df206e-03fe-46a5-a774-3825e0055d61)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### economic-law-code-2013 p-d28563fbd22cdab8c909bdcd (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Onderafdeling 8. - [1 Sluiten van de kredietovereenkomst.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-4cd6bfec28816eb40214cf42 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.134.[1 � 1. De kredietovereenkomst wordt gesloten door de handmatige handtekening of de elektronische ondertekening, van alle contracterende partijen en wordt opgesteld op een [3 duurzame gegevensdrager]3 die het geheel van alle contractuele voorwaarden en vermeldingen bedoeld in dit artikel bevat. Elke overeenkomstsluitende partij die een onderscheiden belang heeft, krijgt een exemplaar van de kredietovereenkomst. De kredietbemiddelaar ontvangt een afschrift van het kredietaanbod of, desgevallend, van de kredietovereenkomst.
De elektronische ondertekening bedoeld in het eerste lid gebeurt :
[2 - door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
- of door een andere elektronische handtekening, die de identiteit van de partijen, hun instemming met de inhoud van de kredietovereenkomst en het behoud van de integriteit van deze overeenkomst verzekert. De Koning kan hiertoe criteria bepalen. In geval van betwisting is het aan de kredietgever om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.]2
Het aflossingsplan bedoeld in � 3, 4�, van dit artikel, maakt integraal deel uit van de kredietovereenkomst.
Bij een kredietopening met een roerende bestemming en onderworpen aan het herroepingsrecht, laat de consument zijn handtekening voorafgaan door de vermelding van het kredietbedrag : "Gelezen en goedgekeurd voor... euro op krediet.". Bij alle overige kredietovereenkomsten met een roerende bestemming en onderworpen aan het herroepingsrecht laat de consument zijn handtekening voorafgaan door de vermelding van het totale door de consument terug te betalen bedrag : "Gelezen en goedgekeurd voor... euro terug te betalen.". In beide gevallen vermeldt de consument de datum en het juiste adres van de ondertekening van het contract.
� 2. De kredietovereenkomst of, desgevallend, het kredietaanbod, vermeldt op beknopte en duidelijke wijze :
1� het soort krediet;
2� de naam, voornaam, geboorteplaats en -datum alsook de woonplaats van de consument en, desgevallend, de personen die een zekerheid stellen;
3� de identiteit van de kredietgever met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
4� desgevallend, de identiteit van de kredietbemiddelaar met inbegrip van zijn ondernemingsnummer, zijn geografisch adres dat relevant is voor de betrekkingen met de consument evenals de benaming en het adres van het bevoegde toezichthoudend bestuur bij de FOD Economie;
5� de duur van de kredietovereenkomst;
6� het kredietbedrag en de voorwaarden voor kredietopneming;
7� de periodieke rentevoet, de debetrentevoet, de voorwaarden die de toepassing van deze rentevoeten regelen en, bij veranderlijke rentevoeten de oorspronkelijke waarde van de referte-index of debetrentevoet, en de termijnen, voorwaarden en procedures voor wijziging ervan. Indien naargelang van de verschillende omstandigheden verschillende debetrentevoeten worden toegepast, wordt deze informatie met betrekking tot alle toepasselijke rentevoeten verstrekt;
8� het jaarlijkse kostenpercentage en het totale door de consument te betalen bedrag, berekend bij het sluiten van de kredietovereenkomst. Alle bij de berekening van dit percentage gebruikte veronderstellingen worden vermeld. De vermelding in het door het consument aanvaarde kredietaanbod van het jaarlijkse kostenpercentage met alle veronderstellingen volstaat en dient niet hernieuwd te worden in de authentieke akte die de totstandkoming van de kredietovereenkomst bevestigt;
9� de te volgen procedure om een einde te stellen aan de kredietovereenkomst;
10� de clausule : "Deze overeenkomst maakt het voorwerp uit van registratie in de Centrale voor Kredieten aan Particulieren overeenkomstig artikel VII.148 van boek VII van het Wetboek van economisch recht";
11� de doeleinden van de verwerking in de Centrale;
12� de naam van de Centrale;
13� het bestaan van een recht op toegang, op verbetering en op uitwissing van de gegevens alsook de bewaartermijnen van deze laatste;
```

### economic-law-code-2013 p-eecbf18074f3cb448e70b4e7 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
14� desgevallend, de dossierkosten.
� 3. Naast de informatie bedoeld in � 2, vermeldt de kredietovereenkomst of, desgevallend het kredietaanbod, op beknopte en duidelijke wijze :
1� indien over het krediet door middel van een betaalinstrument kan worden beschikt, de regelen toepasselijk krachtens de wetgeving op de betalingsdiensten in geval van verlies, diefstal of onrechtmatig gebruik van de kaart of titel, evenals, desgevallend, het maximum bedrag ten belope waarvan de consument het risico draagt voortvloeiend uit onrechtmatig gebruik ervan door een derde;
2� in geval van een krediet in de vorm van uitstel van betaling voor een goed of een dienst of van gelieerde kredietovereenkomsten, het goed of de dienst en de contante prijs daarvan;
3� de termijnbedragen, de betalingstermijnen en het aantal van de door de consument te verrichten betalingen, met inbegrip van een eventueel voorschot en, in voorkomend geval, de volgorde waarin de betalingen aan de verschillende openstaande saldi tegen verschillende debetrentevoeten worden toegerekend met het oog op aflossing;
4� in geval van aflossing van kapitaal, de termijnbedragen bestaande uit de aflossingsstorting en de intresten evenals de tijdstippen waarop en de voorwaarden waaronder deze bedragen moeten worden betaald. Het bijgevoegde aflossingsplan geeft de samenstelling van ieder termijnbedrag aan, alsook het verschuldigd blijvend saldo na iedere betaling.
Wanneer een vermindering van de periodieke rentevoet wordt toegestaan, geeft het aflossingsplan de te betalen termijnbedragen evenals de verschuldigde saldi aan, rekening houdend met die vermindering. Wijzigt de vermindering, dan wordt een nieuw aflossingsplan medegedeeld, dat met de wijzigingen rekening houdt;
5� bij wedersamenstelling van het kapitaal, de tijdstippen waarop en de voorwaarden waaronder de intresten dienen betaald en de wedersamenstellende betalingen dienen uitgevoerd te worden en de verbintenis dat het kapitaal van het toegevoegd contract zal aangewend worden voor de terugbetaling van het opgenomen kredietbedrag.
Indien voor eenzelfde kapitaal meerdere wijzen van aflossing of wedersamenstelling worden gebruikt, duidt de kredietovereenkomst aan op welk gedeelte van het kapitaal elke wijze betrekking heeft.
Wanneer noch aflossing noch wedersamenstelling van het kapitaal is bedongen, vermeldt de kredietovereenkomst de tijdstippen en de voorwaarden van betaling van de intresten en terugkerende en niet terugkerende kosten;
6� de eventuele kosten voor het aanhouden van een of meer rekeningen voor de boeking van zowel betalingen als kredietopnemingen, tenzij het openen van een rekening facultatief is, tezamen met de kosten voor het gebruik van een betaalmiddel voor zowel betalingen als kredietopnemingen, andere uit de kredietovereenkomst voortvloeiende kosten, alsmede de voorwaarden waaronder die kosten kunnen worden gewijzigd overeenkomstig artikel VII.145;
7� de op het tijdstip van het sluiten van de kredietovereenkomst geldende nalatigheidsintrestvoet ingeval van betalingsachterstand, de wijzigingsmodaliteiten van deze rentevoet en, in voorkomend geval, de kosten van niet-nakoming;
8� een waarschuwing betreffende de gevolgen van wanbetaling;
9� desgevallend, dat notariskosten in rekening worden gebracht;
10� desgevallend, de gevraagde zekerheden en verzekeringen;
11� het al dan niet bestaan van een herroepingsrecht en de termijn voor de uitoefening daarvan, alsmede andere uitoefeningsvoorwaarden, zoals informatie over de verplichting voor de consument om overeenkomstig artikel VII.138, het opgenomen kapitaal en de rente terug te betalen en het bedrag van de rente per dag;
12� informatie over de uit artikel VII.147/6 voortvloeiende rechten en de voorwaarden voor de uitoefening daarvan;
13� het recht op vervroegde terugbetaling, de te volgen procedure alsmede, in voorkomend geval, informatie over het recht van de kredietgever op een vergoeding en de wijze waarop deze vergoeding wordt bepaald met inbegrip van de modaliteiten bedoeld in artikel VII.147/11, � 3, in geval van wedersamenstelling van het kapitaal;
14� de klachten- en de buitengerechtelijke beroepsprocedures die voor de consument overeenkomstig boek XVI openstaan met inbegrip van het geografisch adres van de instelling waartoe de consument zijn klachten kan richten, waaronder de benaming en het adres van de Algemene Directie Economische Inspectie bij de FOD Economie;
15� in voorkomend geval, de overige bedingen en contractvoorwaarden.
```

### economic-law-code-2013 p-b05c39d340e12e38068c6d59 (cited by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
De bepalingen onder 1� tot 3� en 6� tot 7� gelden enkel voor het hypothecair krediet met een roerende bestemming.
� 4. De oorzaken van vervroegde eisbaarheid of ontbinding van de kredietovereenkomst worden hernomen in de kredietovereenkomst door een afzonderlijk beding.
� 5. Wanneer een kredietovereenkomst in vreemde valuta is uitgedrukt zorgt de kredietgever ervoor dat :
1� de consument het recht heeft de overeenkomst om te zetten in een andere valuta, of
2� een beroep kan worden gedaan op andere regelingen op grond waarvan het wisselkoersrisico waaraan de consument in het kader van de overeenkomst blootstaat, wordt beperkt.
De onder het eerste lid, 1�, bedoelde andere valuta zijn :
1� de valuta waarin de consument hoofdzakelijk zijn inkomen ontvangt of de activa aanhoudt waaruit het krediet moet worden afgelost, zoals aangegeven op het tijdstip waarop ten behoeve van de kredietovereenkomst de recentste kredietwaardigheidsbeoordeling werd opgemaakt; of
2� de valuta van de lidstaat waar de consument op het tijdstip van sluiting van de kredietovereenkomst zijn verblijfplaats had of waar hij thans zijn verblijfplaats heeft.
Wanneer de consument het recht heeft de overeenkomst in een alternatieve valuta om te zetten, zal de omrekening geschieden tegen de wisselkoers van de markt die van toepassing is op de dag waarop de omzetting wordt aangevraagd, tenzij anders in de kredietovereenkomst is bepaald.
De kredietgever waarschuwt regelmatig de consument die een kredietovereenkomst in vreemde valuta is aangegaan, middels een [3 duurzame gegevensdrager]3 en minstens wanneer de waarde van het totale uitstaande, nog door de consument te betalen bedrag of de waarde van de afbetalingstermijnen meer dan 20 % afwijkt van de waarde die zou gelden indien de wisselkoers van de valuta van de kredietovereenkomst en de euro zou worden toegepast, die gold op het tijdstip waarop de overeenkomst werd gesloten. De waarschuwing licht de consument in over de stijging van het totale, door de consument te betalen bedrag, zet in voorkomend geval uiteen dat hij het recht heeft om de overeenkomst in een alternatieve valuta om te zetten en de daartoe geldende voorwaarden, en geeft uitleg over elk ander toepasselijk mechanisme ter beperking van het wisselkoersrisico waaraan hij is blootgesteld.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
(2)<W 2017-04-18/03, art. 11, 046; Inwerkingtreding : 04-05-2017>
(3)<W 2018-09-20/14, art. 12, 067; Inwerkingtreding : 20-10-2018>
Onderafdeling 9. - [1 Wedersamenstelling van kapitaal]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-dae2b42cdcf402eb7ff8b534 (context by lk-37a8682d-bf59-4663-9d22-3a22a0e1c5fd)

```text
Art. VII.135. [1 � 1. De wedersamenstelling van kapitaal gebeurt door middel van een aan de kredietovereenkomst toegevoegd contract. Een toegevoegd contract is geen nevendienst.
Dit toegevoegd contract mag enkel bestaan uit een levensverzekeringscontract, uit een kapitalisatiecontract of uit een andere vorm van sparen.
Het wedersamengestelde kapitaal is op eender welk ogenblik de afkoopwaarde of gevormd kapitaal in geval van een levensverzekerings- of kapitalisatieovereenkomst of het reeds gespaarde kapitaal in de andere gevallen van spaarovereenkomsten.
Wanneer de wedersamenstelling bij de kredietgever gebeurt, wordt, ingeval van wettelijke of gerechtelijke ontbinding of van faillissement van deze laatste, het wedersamengestelde kapitaal bij schuldvergelijking aangewend voor de vermindering van de schuldvordering van de kredietgever zonder dat enige vergoeding verschuldigd is.
Wanneer de wedersamenstelling niet bij de kredietgever gebeurt, wordt de wedersamenstellende derde, op het ogenblik waarop het krediet opeisbaar of terugbetaalbaar wordt, de enige schuldenaar van de kredietgever voor het wedersamengesteld kapitaal. In dat geval oefent de kredietgever de rechten uit van de consument tegenover de wedersamenstellende derde.
� 2. De wedersamenstellling mag niet slaan op een bedrag dat groter is dan het kapitaal of, na een gedeeltelijke terugbetaling, het nog terug te betalen kapitaal.
� 3. Wanneer de duur bepaald voor de wedersamenstelling langer is dan de looptijd van de kredietovereenkomst, heeft de consument het recht te eisen dat de kredietgever het krediet verder zet, tot op het ogenblik dat het kapitaal wedersamengesteld is, zonder enige vergoeding of renteverhoging.
In voorkomend geval wordt de nieuwe kredietovereenkomst verleden op kosten van de consument.
� 4. De Koning kan bijkomende regels bepalen waaraan de wedersamenstelling moet voldoen.]1
----------
(1)<W 2016-04-22/01, art. 24, 038; Inwerkingtreding : 01-12-2016>
```

### economic-law-code-2013 p-973bc229c44a534bfe2858a2 (context by lk-3f226855-2631-4a74-9d28-62ea568e3d9f)

```text
Art. VI.90. [1 De consument moet de geleverde diensten slechts betalen bij de afgifte van het gevraagde bewijsstuk, indien deze afgifte dwingend is voorgeschreven krachtens artikel VI.89.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 9. - [1 Verlenging van overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.90/1. [1 Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 21, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-6d8df4f7a057398820f3eded (cited by lk-3f226855-2631-4a74-9d28-62ea568e3d9f)

```text
Art. VI.91.[1 � 1. Dit hoofdstuk is van toepassing op de dienstenovereenkomst en op de verkoopsovereenkomst die zowel goederen als diensten tot voorwerp heeft.
Wanneer een overeenkomst van bepaalde duur afgesloten tussen een onderneming en een consument een beding tot stilzwijgende verlenging bevat, wordt dit beding geplaatst in vetgedrukte letters en in een kader los van de tekst, op de voorzijde van de eerste bladzijde.
Dit beding vermeldt de gevolgen van de stilzwijgende verlenging waaronder de bepaling van paragraaf 2, evenals de uiterste datum waarop de consument zich kan verzetten tegen de stilzwijgende verlenging van de overeenkomst en de wijze waarop hij kennis geeft van dit verzet.
[3 � 1/1. Behoudens voor overeenkomsten afgesloten voor een duur gelijk aan of minder dan &#1097;&#1097;n maand, informeert de onderneming de consument op duidelijke, begrijpelijke en ondubbelzinnige wijze over de nakende stilzwijgende verlenging van de overeenkomst en de mogelijkheid om zich daartegen te verzetten. Deze informatie wordt verstrekt op een duurzame gegevensdrager, uiterlijk vijftien dagen v&#1107;&#1107;r de uiterste datum bedoeld in paragraaf 1, derde lid.]3
� 2. Onverminderd [2 de wet van 4 april 2014 betreffende de verzekeringen]2, kan de consument, na de stilzwijgende verlenging van een overeenkomst van bepaalde duur, op elk ogenblik zonder vergoeding de overeenkomst opzeggen met inachtneming van de opzeggingstermijn die in de overeenkomst is bepaald, zonder dat deze termijn meer dan twee maanden mag bedragen.
� 3. Voor zover een wet geen specifieke regels over de stilzwijgende verlenging van overeenkomsten vaststelt, kan de Koning voor de diensten of categorie�n van diensten die Hij aanwijst, bij een besluit vastgesteld na overleg in de ministerraad :
1. bijzondere regels stellen inzake de stilzwijgende verlenging van een overeenkomst;
2. vrijstellen van de verplichtingen bedoeld in de paragrafen 1 en 2.
� 4. Het toepassingsgebied van dit hoofdstuk kan door de Koning, bij een besluit vastgesteld na overleg in de ministerraad, worden uitgebreid tot bepaalde categorie�n van goederen die Hij aanwijst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 8, 065; Inwerkingtreding : 15-09-2018>
(3)<W 2026-04-20/10, art. 5, 145; Inwerkingtreding : 01-05-2027>
TITEL 3/1. [1 - Overeenkomsten gesloten tussen ondernemingen]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 13, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/1.[1 � 1. Deze titel is niet van toepassing op financi�le diensten.
De Koning kan, bij een in Ministerraad overlegd besluit, en op advies van de Nationale Bank van Belgi� en van de FSMA bepaalde bepalingen van deze titel van toepassing verklaren op financi�le diensten die Hij bepaalt.
� 2. Deze titel is niet van toepassing op overheidsopdrachten en op de overeenkomsten die eruit voortvloeien.
De Koning kan, bij een in Ministerraad overlegd besluit, bepaalde bepalingen van deze titel van toepassing verklaren op de overheidsopdrachten en de overeenkomsten die eruit voortvloeien die hij bepaalt.]1
```

### economic-law-code-2013 p-33928fffd760cb8a5204a764 (context by lk-3f226855-2631-4a74-9d28-62ea568e3d9f)

```text
[2 � 3. Deze titel is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan meer dan vijfentwintig procent van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die een professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]2
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 14, 080; Inwerkingtreding : 01-12-2020>
(2)<W 2024-02-09/19, art. 22, 129; Inwerkingtreding : 31-03-2024>
Art. VI.91/2. [1 Indien alle of bepaalde bedingen van de overeenkomst schriftelijk zijn, moeten ze duidelijk en begrijpelijk zijn opgesteld.
Een overeenkomst kan onder meer worden ge�nterpreteerd aan de hand van de marktpraktijken die er rechtstreeks verband mee houden.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 15, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/3. [1 � 1. Voor de toepassing van deze titel is elk beding van een overeenkomst gesloten tussen ondernemingen dat, alleen of in samenhang met ��n of meer andere bedingen, een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen, onrechtmatig.
� 2. Voor de beoordeling van het onrechtmatige karakter van een beding van een overeenkomst worden alle omstandigheden rond de sluiting van de overeenkomst, de algemene economie van de overeenkomst, alle geldende handelsgebruiken, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het moment waarop de overeenkomst is gesloten in aanmerking genomen, rekening houdend met de aard van de producten waarop de overeenkomst betrekking heeft.
Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.91/2, eerste lid, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding.
De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst, noch op de gelijkwaardigheid van enerzijds de prijs of vergoeding en anderzijds de als tegenprestatie te leveren producten, voor zover die bedingen duidelijk en begrijpelijk zijn geformuleerd.]1
----------
(1)<Ingevoegd bij W 2019-04-04/53, art. 16, 080; Inwerkingtreding : 01-12-2020>
Art. VI.91/4. [1 Zijn onrechtmatig, de bedingen die ertoe strekken :
1� te voorzien in een onherroepelijke verbintenis van de andere partij terwijl de uitvoering van de prestaties van de onderneming onderworpen is aan een voorwaarde waarvan de verwezenlijking uitsluitend afhankelijk is van haar wil;
2� de onderneming het eenzijdige recht te geven om een of ander beding van de overeenkomst te interpreteren;
3� in geval van betwisting, de andere partij te doen afzien van elk middel van verhaal tegen de onderneming;
4� op onweerlegbare wijze de kennisname of de aanvaarding van de andere partij vast te stellen met bedingen waarvan deze niet daadwerkelijk kennis heeft kunnen nemen v��r het sluiten van de overeenkomst.]1
----------
```

### economic-law-code-2013 p-df7891456b66d9c743503c8b (context by lk-45e34c8b-b8c5-4724-9d99-3c41b88f3a6e)

```text
Art. XIX.4. [1 In geval van gehele of gedeeltelijke niet-betaling van de schuld na het verstrijken van de termijn bedoeld in artikel XIX.2, � 1, kan geen enkele andere betaling dan deze hierna vermeld worden gevorderd van de consument:
1� de verwijlinteresten die niet hoger mogen zijn dan de interest tegen de referentie-interestvoet vermeerderd met acht procentpunten bedoeld in artikel 5, tweede lid, van de wet van 2 augustus 2002 betreffende de bestrijding van de betalingsachterstand bij handelstransacties. Deze interesten worden berekend op de nog te betalen som, en/of;
2� een forfaitaire vergoeding, in zoverre ze uitdrukkelijk bepaald is, waarvan het bedrag niet hoger mag zijn dan:
a) 20 euro als het verschuldigde saldo lager dan of gelijk aan 150 euro is;
b) 30 euro vermeerderd met 10 % van het verschuldigde bedrag op de schijf tussen 150,01 en 500 euro als het verschuldigde saldo tussen 150,01 en 500 euro is;
c) 65 euro vermeerderd met 5 % van het verschuldigde bedrag op de schijf boven 500 euro met een maximum van 2000 euro als het verschuldigde saldo hoger dan 500 euro is.
De bedragen bedoeld in het eerste lid zijn bestemd om enerzijds de verwijlinteresten van de schuld, en anderzijds alle kosten van de minnelijke invordering van de onbetaalde schuld te dekken.
Is verboden en wordt voor niet geschreven gehouden, elk schadebeding dat bedragen bevat die niet bepaald zijn in het eerste lid.
Dit artikel geldt onverminderd artikel VI.83, 24�.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
TITEL 2. [1 - Minnelijke invordering van schulden van de consument]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 1, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 1. [1 - Minnelijke invordering van schulden van de consument]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-1e12d050dea5da0f095509d8 (context by lk-47096dfb-4378-4964-9d74-22a0592bdea5)

```text
Art. VI.80. [1 Onverminderd artikel VI.81 is het gezamenlijk aanbod aan de consument toegelaten voor zover het geen oneerlijke handelspraktijk in de zin van de artikelen VI.93 en volgende uitmaakt.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-a40a20fe3610be396ca8f5f3 (cited by lk-47096dfb-4378-4964-9d74-22a0592bdea5)

```text
Art. VI.81. [1 � 1. Elk gezamenlijk aanbod aan de consument, waarvan minstens ��n bestanddeel een financi�le dienst is, en dat verricht wordt door een onderneming of door verscheidene ondernemingen die handelen met een gemeenschappelijke bedoeling, is verboden.
� 2. In afwijking van paragraaf 1 is het evenwel geoorloofd gezamenlijk aan te bieden :
1� financi�le diensten die een geheel vormen;
De Koning kan, op voordracht van de bevoegde ministers en van de minister van Financi�n, de in de financi�le sector aangeboden diensten aanduiden die een geheel vormen;
2� financi�le diensten en kleine door de handelsgebruiken aanvaarde goederen en diensten;
3� financi�le diensten en titels tot deelneming aan wettig toegestane loterijen;
4� financi�le diensten en voorwerpen waarop onuitwisbare en duidelijk zichtbare reclameopschriften zijn aangebracht, welke als dusdanig niet in de handel voorkomen, op voorwaarde dat de prijs waartegen de onderneming ze heeft gekocht, niet meer bedraagt dan 10 euro, exclusief BTW, of 5 % van de prijs, exclusief BTW, van de financi�le dienst waarmee ze worden aangeboden. Het percentage van 5 % is van toepassing wanneer het bedrag dat hiermee overeenstemt hoger is dan 10 euro;
5� financi�le diensten en chromo's, vignetten en andere beelden met geringe handelswaarde;
6� financi�le diensten en titels bestaande uit documenten die, na de aanschaf van een bepaald aantal diensten, recht geven op een gratis aanbod of een prijsvermindering bij de aanschaf van een gelijkaardige dienst, voor zover dat voordeel door dezelfde onderneming verstrekt wordt en niet meer bedraagt dan een derde van de prijs van de vroeger aangeschafte diensten.
De titels moeten de eventuele uiterste geldigheidsduur en de voorwaarden van het aanbod vermelden.
Wanneer de onderneming een einde maakt aan haar aanbod, heeft de consument recht op het aangeboden voordeel naar verhouding van de vroeger gedane aankopen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 6. - [1 Onrechtmatige bedingen]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.81/1. [1 Dit hoofdstuk is ook van toepassing op de overeenkomsten gesloten tussen een onderneming en een vereniging van mede-eigenaars bedoeld in artikel 3.86 van het Burgerlijk Wetboek van het gebouw of van een groep van gebouwen in gedwongen mede-eigendom waarvan vijfenzeventig procent of meer van haar aandelen in de gemeenschappelijke delen zijn toebedeeld aan kavels die geen professionele bestemming kunnen hebben overeenkomstig de statuten van de mede-eigendom.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 19, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-ff61b3eb2a97056e4bad30b5 (context by lk-47096dfb-4378-4964-9d74-22a0592bdea5)

```text
Art. VI.82. [1 Voor de beoordeling van het onrechtmatige karakter van een beding van een overeenkomst worden alle omstandigheden rond de sluiting van de overeenkomst, alsmede alle andere bedingen van de overeenkomst of van een andere overeenkomst waarvan deze afhankelijk is, op het ogenblik waarop de overeenkomst is gesloten in aanmerking genomen, rekening houdend met de aard van de producten waarop de overeenkomst betrekking heeft.
Voor de beoordeling van het onrechtmatige karakter wordt tevens rekening gehouden met het in artikel VI.37, � 1, bepaalde vereiste van duidelijkheid en begrijpelijkheid van het beding.
De beoordeling van het onrechtmatige karakter van bedingen heeft geen betrekking op de bepaling van het eigenlijke voorwerp van de overeenkomst, noch op de gelijkwaardigheid van, enerzijds, de prijs of vergoeding, en, anderzijds, de als tegenprestatie te leveren goederen of te verrichten diensten, voor zover die bedingen duidelijk en begrijpelijk zijn geformuleerd.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-de8b9c97e706f460659482d3 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.12. [1 Onverminderd de overige wettelijke en reglementaire informatievoorschriften voldoet de reclame die deel uitmaakt van een dienst van de informatiemaatschappij, of een dergelijke dienst vormt, aan de volgende voorwaarden :
1� onmiddellijk na de ontvangst ervan is de reclame, vanwege de globale indruk, met inbegrip van de presentatie, duidelijk als zodanig herkenbaar. Indien dit niet het geval is draagt zij leesbaar, goed zichtbaar en ondubbelzinnig de vermelding "reclame";
2� de natuurlijke of rechtspersoon voor wiens rekening de reclame geschiedt, is duidelijk te identificeren;
3� verkoopbevorderende aanbiedingen, zoals aankondigingen van prijsverminderingen en eraan verbonden aanbiedingen, zijn duidelijk als zodanig herkenbaar en de voorwaarden om van deze aanbiedingen gebruik te kunnen maken, zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid;
4� verkoopbevorderende wedstrijden of spelen zijn duidelijk als zodanig herkenbaar en de deelnemingsvoorwaarden zijn gemakkelijk te vervullen en worden duidelijk en ondubbelzinnig aangeduid.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-0328e412d586d75d3085e1a5 (cited by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Art. XII.13. [1 � 1. Het gebruik van elektronische post voor reclame is verboden zonder de voorafgaande, vrije, specifieke en ge�nformeerde toestemming van de geadresseerde van de boodschappen.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, kan de Koning voorzien in uitzonderingen op het verbod als bepaald in het eerste lid.
� 2. Bij het versturen van reclame per elektronische post zorgt de dienstverlener voor het volgende :
1� hij verschaft duidelijke en begrijpelijke informatie over het recht zich te verzetten tegen het ontvangen, in de toekomst, van reclame;
2� hij duidt een geschikt middel aan om dit recht langs elektronische weg effici�nt uit te oefenen en stelt dit middel ter beschikking.
Op de gezamenlijke voordracht van de Minister en van de Minister bevoegd voor Justitie, bepaalt de Koning de modaliteiten volgens dewelke de dienstverleners de wil van de bestemmeling respecteren om niet langer reclame via elektronische post te ontvangen.
� 3. Bij het versturen van reclame per elektronische post is het verboden :
1� het elektronisch adres of de identiteit van een derde te gebruiken;
2� informatie te vervalsen of te verbergen die het mogelijk maakt de oorsprong van de boodschap van de elektronische post of de weg waarlangs hij overgebracht werd te herkennen;
3� de bestemmeling van de boodschappen aan te moedigen om websites te bezoeken die artikel XII.12 overtreden.
� 4. De dienstverlener moet het bewijs leveren dat reclame via elektronische post werd gevraagd.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-bad31b9a2d3d16c2d9c6bc5b (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Art. XII.14. [1 Reclame die deel uitmaakt van een door een lid van een gereglementeerd beroep verleende dienst van de informatiemaatschappij, of die op zichzelf een dergelijke dienst uitmaakt, is toegestaan, mits de beroepsregels, met name ten aanzien van de onafhankelijkheid, de waardigheid, de beroepseer en het beroepsgeheim, alsmede de eerlijkheid ten opzichte van cli�nten en confraters in acht worden genomen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 5. - [1 Langs elektronische weg gesloten contracten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-c637d7f881f5609fff16edad (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Art. I.17. [1 Voor de toepassing van boek XI, titel 7, gelden de volgende definities :
1� rechtmatig gebruiker : de persoon die opvragingen verricht en/of de databank hergebruikt op een wijze die door de producent van de databank of bij wet is toegestaan;
2� producent van een databank : de natuurlijke persoon of de rechtspersoon die het initiatief neemt tot en het risico draagt van de investeringen waardoor de databank ontstaan is;
3� opvraging : de permanente of tijdelijke overbrenging van de inhoud van een databank of van een substantieel deel ervan op een andere drager, ongeacht op welke wijze en in welke vorm. Openbare uitlening wordt niet als opvraging beschouwd;
4� hergebruik : elke vorm van het aan het publiek ter beschikking stellen van de inhoud van een databank of van een substantieel deel ervan, door verspreiding van kopie�n, verhuur, on line transmissie of in een andere vorm. Openbare uitlening wordt niet als hergebruik beschouwd. ]1
----------
(1)<Ingevoegd bij w 2014-04-19/60, art. 2, 024; Inwerkingtreding : 01-01-2015>
Art. I.17/1. [1 Voor de toepassing van boek XI, titels 8/1, 9/1 en 10, hoofdstuk 4/1, gelden de volgende definities:
1� bedrijfsgeheim: informatie die aan de volgende cumulatieve voorwaarden voldoet:
a) ze is geheim in die zin dat zij, in haar geheel dan wel in de juiste samenstelling en ordening van haar bestanddelen, niet algemeen bekend is bij of gemakkelijk toegankelijk is voor personen binnen de kringen die zich gewoonlijk bezighouden met de desbetreffende soort informatie;
b) ze bezit handelswaarde omdat zij geheim is;
c) ze is door de persoon die rechtmatig daarover beschikt onderworpen aan redelijke maatregelen, gezien de omstandigheden, om deze geheim te houden;
2� houder van het bedrijfsgeheim: iedere natuurlijke of rechtspersoon die rechtmatig over een bedrijfsgeheim beschikt;
3� inbreukmaker: iedere natuurlijke of rechtspersoon die een bedrijfsgeheim onrechtmatig heeft verkregen, gebruikt of openbaar gemaakt;
4� inbreukmakende goederen: goederen waarvan het ontwerp, de kenmerken, de werking, het productieproces of het in de handel brengen aanzienlijk baat hebben bij bedrijfsgeheimen die onrechtmatig zijn verkregen, gebruikt of openbaar gemaakt.]1
----------
(1)<Ingevoegd bij W 2018-07-30/18, art. 2, 064; Inwerkingtreding : 24-08-2018>
HOOFDSTUK 10. [1 Definities eigen aan Boek XII]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 2, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3f6edba020192e7c75d858ca (cited by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Art. I.18.[1 Voor de toepassing van Boek XII gelden de volgende definities :
1� dienst van de informatiemaatschappij : elke dienst die gewoonlijk tegen vergoeding, langs elektronische weg op afstand en op individueel verzoek van een afnemer van de dienst verricht wordt;
2� elektronische post : tekst-, spraak, geluids- of beeldbericht dat over een openbaar communicatienetwerk wordt verzonden en in het netwerk of in de eindapparatuur van de ontvanger kan worden opgeslagen tot het door de afnemer wordt opgehaald;
3� dienstverlener : iedere natuurlijke of rechtspersoon die een dienst van de informatiemaatschappij levert;
4� gevestigde dienstverlener : een dienstverlener die vanuit een duurzame vestiging voor onbepaalde tijd daadwerkelijk een economische activiteit uitoefent. De aanwezigheid en het gebruik van technische middelen en technologie�n die nodig zijn voor het leveren van de dienst, vormen als zodanig geen vestiging van de dienstverlener;
5� afnemer van de dienst : iedere natuurlijke of rechtspersoon die, al dan niet voor beroepsdoeleinden, gebruikmaakt van een dienst van de informatiemaatschappij, in het bijzonder om informatie te verkrijgen of toegankelijk te maken;
6� reclame : elke vorm van communicatie bestemd voor het direct of indirect promoten van de goederen, diensten of het imago van een onderneming, organisatie of persoon die een commerci�le, industri�le of ambachtelijke activiteit of een gereglementeerd beroep uitoefent.
Voor de toepassing van Boek XII vormt het volgende op zich geen reclame :
a) informatie die rechtstreeks toegang geeft tot de activiteit van een onderneming, organisatie of persoon, in het bijzonder een domeinnaam of een elektronisch postadres;
b) mededelingen die onafhankelijk en in het bijzonder zonder financi�le tegenprestatie zijn samengesteld;
7� gereglementeerd beroep : elke beroepsactiviteit voor zover de toegang tot of uitoefening dan wel ��n van de wijzen van uitoefening door wettelijke, reglementaire of bestuursrechtelijke bepalingen, direct of indirect afhankelijk is gesteld van het bezit van een diploma, opleidingsbewijs of bekwaamheidsattest;
8� beschermde dienst : ��n van de diensten van de informatiemaatschappij, voor zover deze tegen betaling en op basis van voorwaardelijke toegang worden verricht, of de verschaffing, beschouwd als een op zichzelf staande dienst, van voorwaardelijke toegang tot deze diensten;
9� voorwaardelijke toegang : elke technische maatregel en regeling die de toegang tot de beschermde dienst in een begrijpelijke vorm afhankelijk maakt van voorafgaande, individuele toestemming;
10� uitrusting voor voorwaardelijke toegang : elke uitrusting of programmatuur die is ontworpen of aangepast om toegang te verschaffen tot een beschermde dienst in een begrijpelijke vorm;
11� illegale uitrusting : elke uitrusting of programmatuur die is ontworpen of aangepast om zonder toestemming van de dienstverrichter in een begrijpelijke vorm toegang te verschaffen tot een beschermde dienst;
12� domeinnaam : een alfanumerieke weergave van een numeriek IP (Internet Protocol) adres dat het mogelijk maakt een op het Internet aangesloten computer te identificeren; een domeinnaam wordt geregistreerd onder een domein van het eerste niveau, dat ofwel overeenstemt met een van de generieke domeinen (gTLD) die werden bepaald door de Internet Corporation for Assigned Names and Numbers (ICANN), ofwel met een van de landcodes (ccTLD), zulks krachtens de norm ISO-3166-1;
13� domeinnaam geregistreerd onder het BE-domein : een domeinnaam geregistreerd onder het domein van het eerste niveau dat overeenstemt met de landcode ".be" die krachtens de norm ISO-3166-1 werd toegewezen aan het Koninkrijk Belgi�.]1
[2 14� verordening 910/2014 : de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG;
15� certificaathouder : een natuurlijke persoon of rechtspersoon aan wie een vertrouwensdienstverlener respectievelijk een certificaat voor elektronische handtekeningen of een certificaat voor elektronische zegels heeft afgegeven;
16� Toezichthoudend orgaan : het orgaan bedoeld in artikel 17, paragraaf 1, van verordening 910/2014, opgericht binnen de Federale Overheidsdienst Economie, KMO, Middenstand en Energie dat is samengesteld uit de in artikel XV.2 bedoelde ambtenaren en belast is met het toezicht op de in Belgi� gevestigde verleners van vertrouwensdiensten, met inbegrip van de elektronische archiveringsdiensten;
```

### economic-law-code-2013 p-05679021c8c8cf0f052094e5 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
17� elektronische archiveringsdienst : vertrouwensdienst ter aanvulling van de diensten bedoeld in artikel 3, paragraaf 16, van verordening 910/2014, die bestaat in het bewaren van elektronische gegevens of het digitaliseren van papieren documenten en die aangeboden wordt door een vertrouwensdienstverlener in de zin van artikel 3, paragraaf 19, van verordening 910/2014 of die voor eigen rekening wordt uitgebaat door een openbare instantie of een natuurlijke persoon of rechtspersoon;
18� gekwalificeerde elektronische archiveringsdienst : elektronische archiveringsdienst verleend door een gekwalificeerde vertrouwensdienstverlener in de zin van artikel 3, paragraaf 20, van verordening 910/2014 die zich houdt aan de bepalingen van titel 2 en van bijlage I van boek XII of die voor eigen rekening wordt uitgebaat door een openbare instantie of een natuurlijke persoon of rechtspersoon die zich houdt aan de bepalingen van dezelfde titel en dezelfde bijlage met uitzondering van de bepalingen onder e), i), j) en k);]2
[3 19� Verordening 2022/868: Verordening 2022/868 van 30 mei 2022 betreffende Europese datagovernance en tot wijziging van Verordening (EU) 2018/1724;
20� aanbieder van databemiddelingsdiensten: de aanbieder van een dienst zoals gedefinieerd in artikel 2, 11) en 15), van Verordening 2022/868;
21� organisatie voor data-altru�sme: een rechtspersoon die zonder winstoogmerk een altru�stische gegevensactiviteit uitoefent zoals gedefinieerd in artikel 2, 16), van Verordening 2022/868;
22� inschrijvingsorgaan: het orgaan bedoeld in de artikelen 13 en 23 van Verordening 2022/868 opgericht binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie en belast met het inschrijven van de aanbieders van databemiddelingsdiensten en de registratie van organisaties voor data-altru�sme die gevestigd zijn in Belgi� of een wettelijke vertegenwoordiger in Belgi� hebben;
23� controleorgaan voor de databemiddelingsdiensten en de organisaties voor data-altru�sme: het orgaan bedoeld in de artikelen 13 en 23 van Verordening 2022/868, opgericht binnen de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie dat is samengesteld uit de in artikel XV.2 bedoelde ambtenaren en belast met de controle van de activiteiten van de aanbieders van databemiddelingsdiensten en van organisaties voor data-altru�sme die gevestigd zijn in Belgi� of een wettelijke vertegenwoordiger in Belgi� hebben.]3
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 2, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2016-07-21/40, art. 2, 037; Inwerkingtreding : 28-09-2016 (KB 2016-09-14/06, art. 1)>
(3)<W 2024-05-15/13, art. 8, 137; Inwerkingtreding : 01-10-2024>
HOOFDSTUK 11. [1 - Definities eigen aan boek XVI.]1
----------
(1)<Ingevoegd bij W 2014-04-04/41, art. 2, 018; Inwerkingtreding : 13-05-2014>
```

### economic-law-code-2013 p-0c49b71a6b22508942b38e51 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XI.343.[1 [2 ...]2
Dezelfde verplichting geldt voor de scheidsgerechten. ]1
----------
(1)<Ingevoegd bij W 2014-04-19/60, art. 3, 024; Inwerkingtreding : 01-01-2015>
(2)<W 2016-06-29/01, art. 35, 036; Inwerkingtreding : 16-07-2016>
Boek XII. - [1 Recht van de elektronische economie]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Titel 1. - [1 Bepaalde juridische aspecten van de diensten van de informatiemaatschappij]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 1. - [1 Voorafgaande bepalingen]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-43d183af5b03b7124d602785 (cited by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.1.[1 � 1. Hoofdstukken 1 tot 6 van deze titel zetten de bepalingen om van Richtlijn 2000/31/EG van het Europees Parlement en de Raad van 8 juni 2000 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, met name de elektronische handel, in de interne markt.
Hoofdstuk 4 zet bovendien gedeeltelijk de bepalingen om van Richtlijn 2009/136/EG van het Europees Parlement en de Raad van 25 november 2009 tot wijziging van Richtlijn 2002/22/EG inzake de universele dienst en gebruikersrechten met betrekking tot elektronische-communicatienetwerken en-diensten, Richtlijn 2002/58/EG betreffende de verwerking van persoonsgegevens en de bescherming van de persoonlijke levenssfeer in de sector van elektronische communicatie [2 en Verordening (EU) 2017/2394 van het Europees Parlement en de Raad van 12 december 2017 betreffende samenwerking tussen de nationale autoriteiten die verantwoordelijk zijn voor handhaving van de wetgeving inzake consumentenbescherming en tot intrekking van Verordening (EG) nr. 2006/2004.]2
Hoofdstuk 7 zet de bepalingen om van Richtlijn 98/84/EG van het Europees Parlement en de Raad van 20 november 1998 betreffende de rechtsbescherming van diensten gebaseerd op of bestaande uit voorwaardelijke toegang.
� 2. Deze titel regelt bepaalde juridische aspecten van de diensten van de informatiemaatschappij.
Zij is niet van toepassing op :
1� belastingen;
2� kwesties in verband met diensten van de informatiemaatschappij geregeld door de wetgevende of reglementaire bepalingen tot bescherming van de persoonlijke levenssfeer en de verwerking van persoonsgegevens;
3� kwesties in verband met overeenkomsten of praktijken die onder het kartelrecht vallen;
4� de volgende diensten van de informatiemaatschappij :
a) de activiteiten van notarissen, voor zover die een direct specifiek verband met de uitoefening van de publieke taken inhouden;
b) de vertegenwoordiging van een cli�nt en de verdediging van zijn belangen voor het gerecht;
c) gokactiviteiten waarbij een geldbedrag wordt ingezet, met inbegrip van de loterijen en weddenschappen.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2020-09-29/05, art. 4, 092; Inwerkingtreding : 30-11-2020>
Hoofdstuk 2. - [1 Grondbeginselen]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 1. - [1 Het beginsel van vrijheid van vestiging]1
----------
```

### economic-law-code-2013 p-e2df9b101c169d0446a54fd0 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-d630480dd0da528a6e4ae49d (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.2. [1 Het starten en het uitoefenen van een activiteit van dienstverlener op het gebied van de informatiemaatschappij worden niet afhankelijk gesteld van een voorafgaande vergunning of enige andere vereiste met gelijke werking.
Het eerste lid laat vergunningsstelsels onverlet die niet specifiek en uitsluitend betrekking hebben op de diensten van de informatiemaatschappij, of die vallen onder de stelsels van vergunningen bepaald in Titel III van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 2. - [1 Het beginsel van vrij verrichten van diensten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-71961c3fd561e5e2a55f1a68 (cited by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.3. [1 Het verrichten van diensten van de informatiemaatschappij door een op Belgisch grondgebied gevestigde dienstverlener moet aan de in Belgi� van toepassing zijnde vereisten voldoen.
Het vrije verkeer van diensten van de informatiemaatschappij op Belgisch grondgebied, verricht door een in een andere lidstaat gevestigde dienstverlener, is niet beperkt door de vereisten toepasselijk in Belgi� of in andere staten.
Het eerste en het tweede lid zijn gericht op de specifieke of algemene vereisten inzake de diensten van de informatiemaatschappij en de verleners van deze diensten. Zij hebben geen betrekking op de vereisten inzake goederen als zodanig, de fysieke levering ervan of diensten die niet langs elektronische weg worden verleend.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Afdeling 3. - [1 Afwijkingen van het beginsel van het vrij verrichten van diensten]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1cd3f7e6f685614647c23874 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca, lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.4.[1 In afwijking van artikel XII.3, [2 blijven Boek II, Titel II, Hoofdstuk V, Afdelingen 2 tot 4, en Boek III, Titel I van de wet van 13 maart 2016 op het statuut van en het toezicht op de verzekerings- of herverzekeringsondernemingen van toepassing.]2
In afwijking van artikel XII.3 is de reclame voor de verhandeling van aandelen van maatschappijen die collectief beleggen in effecten, zoals bedoeld in artikel 105 van de wet van 4 december 1990 op de financi�le transacties en de financi�le markten, onderworpen aan de wetgeving van de staat van verhandeling.
```

### economic-law-code-2013 p-f07e36a688759bc5362bcd32 (cited by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Artikel XII.3 is niet van toepassing :
1� op de vrijheid van de partijen om het op hun contract toepasselijke recht te kiezen;
2� op contractuele verplichtingen betreffende consumentenovereenkomsten;
3� op het auteursrecht en naburige rechten, rechten met betrekking tot de ligging van halfgeleidende producten, rechten sui generis inzake gegevensbanken, industri�le eigendomsrechten;
4� wat betreft de formele geldigheid van contracten waarbij rechten op onroerende zaken ontstaan of worden overgedragen, indien op die contracten ingevolge het recht van de lidstaat waar de onroerende zaak is gelegen, verplichte vormvereisten van toepassing zijn;
5� op de toelating van ongevraagde reclame via elektronische post.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
(2)<W 2016-03-13/07, art. 754, 033; Inwerkingtreding : 23-03-2016; zie ook art. 756>
```

### economic-law-code-2013 p-3c1f283ae12edd36b6b863a0 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Art. XII.5. [1 � 1. Onder de in �� 2 tot 5 genoemde voorwaarden stelt de Koning, in afwijking van de bepalingen van artikel XII.3., de modaliteiten vast volgens dewelke de overheden die Hij aanduidt maatregelen kunnen nemen tot beperking van het vrije verkeer van een dienst van de informatiemaatschappij geleverd door een in een andere Lidstaat gevestigde dienstverlener.
� 2. De in �� 1 en 6 bedoelde maatregelen moeten :
1� noodzakelijk zijn voor een van de volgende doelstellingen :
- de openbare orde, in het bijzonder de preventie van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten, waaronder de bescherming van minderjarigen en de bestrijding van het aanzetten tot haat wegens ras, geslacht, godsdienst of nationaliteit en van de schendingen van de menselijke waardigheid ten aanzien van individuen,
- de bescherming van de volksgezondheid,
- de openbare veiligheid, met inbegrip van het waarborgen van de nationale veiligheid en defensie,
- de bescherming van consumenten, met inbegrip van beleggers;
2� worden genomen ten aanzien van een bepaalde dienst van de informatiemaatschappij waardoor afbreuk wordt gedaan aan de onder punt 1� genoemde doelstellingen of een ernstig gevaar daarvoor ontstaat;
3� evenredig zijn aan die doelstellingen.
� 3. Onverminderd gerechtelijke procedures, met inbegrip van de daden in het kader van een opsporingsonderzoek of een gerechtelijk onderzoek, moeten de overheden bedoeld in � 1, alvorens maatregelen te nemen, de lidstaat waarin de betrokken dienstverlener is gevestigd, verzoeken de nodige maatregelen te nemen om de in � 2, 1�, bedoelde doelstellingen te waarborgen.
� 4. Indien de betrokken lidstaat geen gevolg geeft aan dat verzoek of geen voldoende maatregelen neemt, delen de overheden bedoeld in � 1 dit aan de onderzoeksrechter van het gerechtelijk arrondissement Brussel mede.
Eerst informeren zij de betrokken lidstaat en de Europese Commissie van hun voornemen.
� 5. In dringende gevallen en onder de voorwaarden vermeld in � 2, kunnen de overheden bedoeld in � 1 de mededeling aan de onderzoeksrechter onmiddellijk doen, op voorwaarde dat zij de Europese Commissie alsook de betrokken Lidstaat onverwijld van dit feit in kennis stellen.
� 6. Wanneer de onderzoeksrechter van de overheden bedoeld in � 1, overeenkomstig de bepalingen van � 2 en van �� 4 of 5 een mededeling ontvangen heeft, kan hij middels een met redenen omklede beschikking de dienstverleners die daartoe in staat zijn, gelasten om de communicatietechniek die gebruikt wordt om de handelingen uit te voeren die het naleven van de doelstellingen bedoeld in � 2, 1�, in gevaar brengen of kunnen brengen niet meer ter beschikking te stellen van de dienstverlener die gevestigd is in een andere lidstaat en dit binnen de perken en voor de duur die hij bepaalt en die ��n maand niet kan overschrijden.
De onderzoeksrechter kan de uitwerking van zijn beschikking ��n of meerdere keren verlengen; hij moet er een einde aan stellen zodra de omstandigheden die ze rechtvaardigen, verdwenen zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-26/27, art. 2, 011; Inwerkingtreding : 31-05-2014>
Hoofdstuk 3. - [1 Informatie en doorzichtigheid]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### email-advertising-royal-decree-2003-04-04 p-b6a8293c03a3e6aae6091354 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Tekst
```

### email-advertising-royal-decree-2003-04-04 p-945a93915a0e24d5fe9c346b (cited by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Artikel 1. In afwijking van artikel 14, § 1, eerste lid van de wet van 11 maart 2003 betreffende bepaalde juridische aspecten van de diensten van de informatiemaatschappij, en onverminderd hetgeen bepaald is in artikel 2 van dit besluit, is elke dienstverlener ervan vrijgesteld de voorafgaande toestemming te vragen om reclame per elektronische post te ontvangen :
1° bij zijn klanten, natuurlijke of rechtspersonen, indien elk van de volgende voorwaarden vervuld is :
a) hij heeft rechtstreeks hun elektronische contactgegevens verkregen in het kader van de verkoop van een product of een dienst, mits de wettelijke en reglementaire voorwaarden betreffende de bescherming van de private levenssfeer nageleefd zijn;
b) hij gebruikt de beschouwde elektronische contactgegevens uitsluitend voor gelijkaardige producten of diensten die hijzelf levert;
c) hij geeft aan de klanten, op het ogenblik waarop hun elektronische contactgegevens worden verzameld, de mogelijkheid om zich kosteloos en op gemakkelijke wijze tegen de uitbating te verzetten.
2° bij rechtspersonen als de elektronische contactgegevens die hij met dat doel gebruikt onpersoonlijk zijn.
```

### email-advertising-royal-decree-2003-04-04 p-861aea5805f23d9f547c7603 (context by lk-48d5e5e1-88f4-48bf-a6ec-99317ead15ca)

```text
Art. 2. Ieder persoon kan rechtstreeks aan een bepaalde dienstverlener zonder kosten en zonder een reden op te geven, zijn wil kenbaar maken om van hem geen reclame per elektronische post meer te ontvangen.
De dienstverlener is ertoe verplicht :
1° binnen een redelijke termijn per elektronische post een ontvangstbewijs te geven dat aan de betrokken persoon de registratie van zijn aanvraag bevestigt;
2° binnen een redelijke termijn de nodige maatregelen te nemen om de wil van deze persoon na te leven;
3° lijsten bij te werken met personen die hun wil kenbaar gemaakt hebben om van hem geen reclame per elektronische post te ontvangen.
```

### economic-law-code-2013 p-be812b72efb768f28ca6592f (context by lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.6. [1 � 1. Onverminderd de overige wettelijke en reglementaire informatievoorschriften zorgt elke dienstverlener van de informatiemaatschappij ervoor dat de afnemers van de dienst en de bevoegde autoriteiten gemakkelijk, rechtstreeks en permanent toegang krijgen tenminste tot de volgende informatie :
1� zijn naam of handelsnaam;
2� het geografische adres waar de dienstverlener is gevestigd;
3� nadere gegevens die een snel contact en een rechtstreekse en effectieve communicatie met hem mogelijk maken, met inbegrip van zijn elektronisch postadres;
4� desgevallend het ondernemingsnummer;
5� wanneer een activiteit aan een vergunningsstelsel is onderworpen, de gegevens over de bevoegde toezichthoudende autoriteit;
6� wat gereglementeerde beroepen betreft :
a)de beroepsvereniging of beroepsorganisatie waarbij de dienstverlener is ingeschreven,
b) de beroepstitel en de staat waar die is toegekend,
c) een verwijzing naar de van toepassing zijnde beroepsregels en de wijze van toegang ertoe;
7� wanneer de dienstverlener een aan de belasting over de toegevoegde waarde onderworpen activiteit uitoefent, het identificatienummer zoals bedoeld in artikel 50 van het Wetboek van de belasting over de toegevoegde waarde;
8� de gedragscodes die hij desgevallend heeft onderschreven, alsook de informatie over de manier waarop die codes langs elektronische weg kunnen worden geraadpleegd.
� 2. Onverminderd de overige wettelijke en reglementaire voorschriften op het gebied van prijsaanduiding moeten de diensten van de informatiemaatschappij die naar prijzen verwijzen, deze duidelijk en ondubbelzinnig aangeven en meer in het bijzonder vermelden of belasting en leveringskosten inbegrepen zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-13b574d039c612fb065158b5 (cited by lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.7. [1 � 1. Onverminderd de overige wettelijke en reglementaire informatievoorschriften verstrekt de dienstverlener, voordat de afnemer zijn order langs elektronische weg plaatst, op duidelijke, begrijpelijke en ondubbelzinnige wijze ten minste de volgende informatie :
1� de talen waarin het contract kan worden gesloten;
2� de verschillende technische stappen om tot de sluiting van het contract te komen;
3� de technische middelen waarmee invoerfouten kunnen worden opgespoord en gecorrigeerd voordat de order wordt geplaatst;
4� uitsluitsel omtrent de vraag of de dienstverlener het gesloten contract zal archiveren en of het toegankelijk zal zijn.
� 2. De contractuele bepalingen en de algemene voorwaarden van het contract moeten de afnemer op een zodanige wijze ter beschikking worden gesteld dat hij deze kan opslaan en weergeven.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-36679ab9f80306b404152745 (context by lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.8. [1 Voordat de afnemer zijn order plaatst, stelt de dienstverlener de afnemer passende technische middelen ter beschikking, waarmee hij invoerfouten kan opsporen en corrigeren.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1440707e4810ba6952d54a3a (context by lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.10. [1 Partijen die niet als consument handelen, kunnen bij middel van overeenkomst afwijken van de bepalingen van artikel XII.6, � 1, 8�, en van de artikelen XII.7, � 1, XII.8 en XII.9.
De bepalingen van artikel XII.6, � 1, 8�, van artikel XII.7, � 1, van artikel XII.8 en van artikel XII.9, 1� en 2�, zijn niet van toepassing op contracten die uitsluitend via uitwisseling van elektronische post gesloten zijn.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3e8bd2af7a4476542a7e9c99 (cited by lk-493af0bd-9bb4-47e0-b785-3f515c68fcdd)

```text
Art. XII.11. [1 Ten aanzien van de consumenten heeft de dienstverlener de plicht te bewijzen dat aan de eisen voorzien in de artikelen XII.6 tot XII.9 is voldaan.]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
Hoofdstuk 4. - [1 Reclame]1
----------
(1)<Ingevoegd bij W 2013-12-15/51, art. 3, 010; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9517a33afd09e11e1202c24c (context by lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89)

```text
Art. VIII.38. De Koning kan de bepalingen van de artikelen VIII. 34 en VIII.35 wijzigen, om ze in overeenstemming te brengen met de wijzigingen die de Algemene Conferentie voor Maten en Gewichten zou aanbrengen aan het internationaal meeteenhedenstelsel.
Afdeling 6. -Gebruik van de meeteenheden
```

### economic-law-code-2013 p-1ff382764ddf5e40080201cd (cited by lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89)

```text
Art. VIII.39. � 1. De wettelijke meeteenheden moeten gebruikt worden in de authentieke akten, in de akten uitgaande van de openbare machten, in de onderhandse akten, alsmede in de geschriften opgemaakt in de uitoefening van een beroep, een bedrijf of een handel.
� 2. Het is verboden andere dan de wettelijke meeteenheden te gebruiken voor het uitdrukken van de hoeveelheid van goederen of van de hoegrootheid van diensten :
1� bij de handelsverrichtingen of bij het leveren van goederen wanneer deze leveringen gewoonlijk gebeuren;
2� bij de bepaling van de vergoeding of van de prijs van diensten;
3� in facturen, aanplakbiljetten, aankondigingen en reclames;
4� op goederen die te koop worden aangeboden of worden verkocht, op de verpakking van deze goederen of op het recipi�nt dat ze bevat.
� 3. De Koning kan de bepaling van paragraaf 2 uitbreiden tot de uitdrukking van andere specificaties dan die welke de hoeveelheid van enig goed of de hoegrootheid van een dienst bepalen.
� 4. De bepalingen voorzien door of genomen krachtens paragrafen 1, 2 en 3 zijn niet van toepassing op geschriften :
1� gebruikt in de betrekkingen met andere landen;
2� betreffende de goederen die zich buiten het Koninkrijk bevinden.
Afdeling 7. - Standaarden en regels
```

### economic-law-code-2013 p-cafb195a298b48d13fa37841 (context by lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89)

```text
Art. VIII.40. De Koning bepaalt de maatregelen nodig tot de vaststelling, de bewaring en de reproductie van de nationale standaarden van de wettelijke eenheden die kunnen belichaamd worden.
De nationale standaarden worden vergeleken en, zo nodig, aangepast aan de internationale standaarden die bewaard worden overeenkomstig de bepalingen van de Conventie voor het verzekeren van de internationale eenmaking en vervolmaking van het metriek stelsel getekend te Parijs op 20 mei 1875, goedgekeurd door de wet van 29 december 1875 en gewijzigd door de Conventie getekend te S�vres op 6 oktober 1921.
```

### economic-law-code-2013 p-17f8957966b486b82b52c300 (context by lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89)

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
Dossiernummer : 2013022819
Naar boven
Naar boven
```

### economic-law-code-2013 p-f2ccda100b61b2295dc41bb2 (cited by lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89)

```text
Titel
2013A11134
28 FEBRUARI 2013. - Wetboek van economisch recht (NOTA : <W 2026-07-20/06, art. 2-13;15-30;32-49;51-79;80; 149; Inwerkingtreding : 20-11-2026> ) (NOTA : art XII.25, � 5, derde lid, � 7, tweede lid, � 8, tweede lid; art. XII.34; XII.35 ingevoegd met ingang op een onbepaalde datum bij W 2016-07-21/40, art. 7 ; 20 et 21, 037; Inwerkingtreding : onbepaald ) (NOTA : art. I.14 ; XI.62 ; XI.64/2 ; XI.64/3 ; XI.64/4 ; XI.64/5 ; XI.75/12 ; XI.75/13 ; XI.90/1 ; XV.114 bij W 2018-07-08/06, art. 4-38, 061; Inwerkingtreding : onbepaald ) (NOTA : W 2022-09-25/06, art. 2; 3; 6-8; 12; 13; 17; 19-20; 22; 23,2�,119; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 29-03-2013 en tekstbijwerking tot 04-08-2026)
Bron: Economie, KMO, Middenstand en Energie
Publicatie: 29 maart 2013
Nummer: 2013A11134
bladzijde: 19975
Dossiernummer: 2013-02-28/19
Inwerkingtreding : 12 december 2013
Deze tekst wijzigt de volgende tekst:
2013A11134
148 gearchiveerde versies
479 uitvoeringbesluiten
```

### economic-law-code-2013 p-be44200b36f47bfd476261bf (context by lk-4d2775c5-bfa9-46f4-8f86-bc198a56cb89)

```text
Inhoudstafel
BOEK I. - Definities
Titel 1. [1 Algemene definities]1
```

### economic-law-code-2013 p-e0835eda27c306e9750c28c2 (context by lk-4ebfbfe8-0876-4295-959d-731932469161, lk-541aa75a-d7a3-4e80-b59a-50530cb259b4)

```text
Art. X.48. [1 Wanneer de vervoerde goederen worden geweigerd of aangaande de inontvangstneming daarvan geschil is ontstaan, wordt de staat van de goederen, indien een belanghebbende het vordert, onderzocht door een of drie deskundigen, die worden benoemd bij een beschikking van de voorzitter van de ondernemingsrechtbank, onderaan op een verzoekschrift gesteld.
De geadresseerde van de vervoerde goederen wordt opgeroepen bij een aangetekende zending, waarin dag en uur van het deskundigenonderzoek worden aangegeven.
De beschikking kan bevelen dat de goederen in bewaring zullen worden gegeven of onder sekwester gesteld, alsook dat zij naar een openbare of particuliere opslagplaats zullen worden gebracht.
De beschikking kan de verkoop gelasten ten bate van de vervoerder of de commissionair ten belope van hetgeen hem naar aanleiding van het vervoer verschuldigd is. Deze verkoop geschiedt openbaar in de door de voorzitter aangewezen plaats, en ten minste drie vrije dagen nadat daarvan bericht is gegeven aan de geadresseerde en de afzender.
Deze termijn wordt verdubbeld wanneer een van de belanghebbenden in het buitenland verblijft.
In spoedeisende gevallen kan de voorzitter die termijnen verkorten.
De beschikking is niet vatbaar voor verzet of hoger beroep. Zij is uitvoerbaar op de minuut en voor de registratie.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 181, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-91942ed99eb83887d2f38389 (cited by lk-4ebfbfe8-0876-4295-959d-731932469161, lk-541aa75a-d7a3-4e80-b59a-50530cb259b4)

```text
Art. X.49.[1 Alle rechtsvorderingen, ontstaan uit de overeenkomst van goederenvervoer, met uitzondering van het ziekenvervoer en van die welke volgen uit een strafbaar feit, verjaren door verloop van zes maanden ten aanzien van binnenlands vervoer en door verloop van een jaar ten aanzien van internationaal vervoer.
De verjaring loopt, in geval van totaal verlies of van vertraging, van de dag waarop het vervoer had moeten plaatshebben, en in geval van gedeeltelijk verlies of van beschadiging, van de dag der afgifte van de goederen. In geval van onregelmatige toepassing van het tarief of van fouten in de berekening van de vervoerkosten en bijkomende kosten, loopt de verjaring van de dag der betaling.
De rechtsvorderingen ontstaan uit de overeenkomst van personenvervoer, met uitzondering van die welke volgen uit een strafbaar feit, verjaren door verloop van [2 twee jaren]2.
De verjaring loopt van de dag waarop het feit dat tot de rechtsvordering aanleiding geeft, zich heeft voorgedaan.
Regresvorderingen moeten, op straffe van verval, worden ingesteld binnen de termijn van een maand, te rekenen van de dagvaarding die tot het regres aanleiding geeft.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 182, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2023-11-05/07, art. 25, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-2db3473d45141bba673a6c93 (context by lk-4ebfbfe8-0876-4295-959d-731932469161, lk-541aa75a-d7a3-4e80-b59a-50530cb259b4)

```text
Art. X.50. [1 De voorafgaande bepalingen van deze titel zijn, behoudens afwijking, van toepassing op de spoorwegondernemingen.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 183, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-d5328bcd4f3cf5cd8b1f8b62 (context by lk-4ebfbfe8-0876-4295-959d-731932469161, lk-541aa75a-d7a3-4e80-b59a-50530cb259b4)

```text
Art. X.39. [1 De benadeelde concessiehouder kan, bij de be�indiging van een verkoopconcessie met uitwerking voor het gehele Belgische grondgebied of een deel ervan, in elk geval de concessiegever in Belgi� dagvaarden, hetzij voor de rechter van zijn eigen woonplaats, hetzij voor de rechter van de woonplaats of de zetel van de concessiegever. Ingeval het geschil voor een Belgische rechtbank wordt gebracht, zal deze uitsluitend de Belgische wet toepassen.]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 3, 014; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-46630e795877f465f9b9234d (cited by lk-4ebfbfe8-0876-4295-959d-731932469161, lk-541aa75a-d7a3-4e80-b59a-50530cb259b4)

```text
Art. X.40. [1 De in de voorafgaande artikelen bepaalde regelen zijn van toepassing op de door een concessiehouder aan een of verscheidene onderconcessiehouders verleende verkoop-concessies.
Wanneer het contract van een onderconcessiehouder voor onbepaalde tijd is verleend en het ten gevolge van de verbreking van het contract van de concessiehouder, buiten de wil of de schuld van deze laatste, wordt verbroken, kan de concessiehouder de in de artikelen X.36 en X.37 bepaalde rechten evenwel slechts laten gelden tegenover degene, die de oorspronkelijke verbreking heeft bewerkt.
Wanneer het contract van een onderconcessiehouder voor bepaalde tijd is verleend en het normaal moet eindigen op dezelfde datum als het hoofdcontract, beschikt de concessiehouder die van de concessiegever een opzegging ontvangt, alleszins over een termijn van veertien volle dagen vanaf de ontvangst van deze opzegging om de onderconcessiehouder kennis te geven van een opzegging. ]1
----------
(1)<Ingevoegd bij W 2014-04-02/21, art. 3, 014; Inwerkingtreding : 31-05-2014>
Titel 4. [1 - Vervoersovereenkomst]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 173, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-5466b2c4795067f9c8ec6b9b (context by lk-4ebfbfe8-0876-4295-959d-731932469161, lk-541aa75a-d7a3-4e80-b59a-50530cb259b4)

```text
Art. X.41. [1 De vervoerovereenkomst wordt bewezen door alle middelen rechtens, inzonderheid door de vrachtbrief.
Onder voorbehoud van de bepalingen van artikel 29, � 1, van de wet van 15 juli 2013 betreffende het goederenvervoer over de weg en houdende uitvoering van verordening (EG) nr. 1071/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gemeenschappelijke regels betreffende de voorwaarden waaraan moet zijn voldaan om het beroep van wegvervoerondernemer uit te oefenen en tot intrekking van richtlijn 96/26/EG van de Raad en houdende uitvoering van verordening (EG) nr. 1072/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gemeenschappelijke regels voor toegang tot de markt voor internationaal goederenvervoer over de weg en artikelen 5 en 6 het verdrag van 19 mei 1956 betreffende de overeenkomst tot internationaal vervoer van goederen over de weg opgemaakt te Gen�ve en goedgekeurd bij van de wet van 4 september 1962 bevat de vrachtbrief ten minste volgende gegevens :
1� de plaats en de dag van de verzending;
2� de naam en de woonplaats van de afzender;
3� de naam en de woonplaats van de geadresseerde;
4� de naam en de woonplaats van de vervoerder of van de commissionair door wiens bemiddeling het vervoer geschiedt;
5� de aard, het gewicht of de maat van de te vervoeren goederen, het getal en de bijzondere merken van de colli's;
6� de tijd waarbinnen het vervoer moet geschieden en de prijs van het vervoer of de reglementaire voorwaarden waarnaar partijen verwijzen.
De vrachtbrief wordt getekend door de afzender of door de commissionair.]1
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 174, 059; Inwerkingtreding : 01-11-2018>
```

### economic-law-code-2013 p-9705091efaebe8b9f3f9b9b6 (context by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.72.[1 � 1. De uitoefening van het herroepingsrecht be�indigt de verplichting voor de partijen om :
1� de buiten verkoopruimten gesloten overeenkomst uit te voeren, of
2� de buiten verkoopruimte overeenkomst te sluiten, in het geval de consument een aanbod heeft gedaan.
� 2. Onverminderd [2 artikel VII.92]2, stelt de uitoefening door de consument van zijn herroepingsrecht voor een buiten verkoopruimten gesloten overeenkomst overeenkomstig de artikelen VI.67 tot en met VI.71, automatisch een einde aan elke aanvullende overeenkomst, zonder kosten voor de consument, behoudens de kosten bedoeld in artikel VI.70, � 2 en artikel VI.71.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-07-30/47, art. 7, 065; Inwerkingtreding : 15-09-2018>
```

### economic-law-code-2013 p-8e598df035314ef254f43f61 (cited by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.73.[1 De consument kan het herroepingsrecht waarin artikel VI.67 voorziet niet uitoefenen voor :
1� [3 dienstenovereenkomsten na volledige uitvoering van de dienst maar, als de overeenkomst voor de consument een betalingsverplichting inhoudt, enkel als de uitvoering is begonnen met de voorafgaande uitdrukkelijke toestemming van de consument, en mits de consument heeft erkend dat hij zijn herroepingsrecht verliest zodra de onderneming de overeenkomst volledig heeft uitgevoerd;]3
2� de levering of verstrekking van goederen of diensten waarvan de prijs gebonden is aan schommelingen op de financi�le markt waarop de onderneming geen invloed heeft en die zich binnen de herroepingstermijn kunnen voordoen;
3� de levering van volgens specificaties van de consument vervaardigde goederen, of die duidelijk voor een specifieke persoon bestemd zijn;
4� de levering van goederen die snel bederven of met een beperkte houdbaarheid;
5� de levering van verzegelde goederen die niet geschikt zijn om te worden teruggezonden om redenen van gezondheidsbescherming of hygi�ne en waarvan de verzegeling na de levering is verbroken;
6� de levering van goederen die na levering door hun aard onherroepelijk vermengd zijn met andere producten;
7� de levering van alcoholische dranken waarvan de prijs is overeengekomen bij de sluiting van de verkoopovereenkomst, maar waarvan de levering slechts kan plaatsvinden na 30 dagen, en waarvan de werkelijke waarde afhankelijk is van schommelingen van de markt waarop de onderneming geen invloed heeft;
8� overeenkomsten waarbij de consument de onderneming specifiek verzocht heeft hem te bezoeken om daar dringende herstellingen of onderhoud te verrichten; wanneer echter de onderneming bij een dergelijk bezoek aanvullende diensten verleent waar de consument niet expliciet om heeft gevraagd, of andere goederen levert dan vervangstukken die noodzakelijk gebruikt worden om het onderhoud of de herstellingen uit te voeren, is het herroepingsrecht op die aanvullende diensten of goederen van toepassing;
9� de levering van verzegelde audio- en verzegelde video-opnamen en verzegelde computerprogrammatuur waarvan de verzegeling na levering is verbroken;
10� de levering van kranten, tijdschriften of magazines, met uitzondering van overeenkomsten voor een abonnement op dergelijke publicaties;
11� overeenkomsten die zijn gesloten tijdens een openbare veiling;
12� de terbeschikkingstelling van accommodatie anders dan voor woondoeleinden, [2 vervoer]2, autoverhuurdiensten, catering en diensten met betrekking tot vrijetijdsbesteding, indien in de overeenkomsten een bepaalde datum of periode van uitvoering is voorzien;
13� [3 overeenkomsten voor de levering van digitale inhoud die niet op een materi�le drager is geleverd, als de uitvoering is begonnen en, ingeval de overeenkomst voor de consument een betalingsverplichting inhoudt, wanneer:
a) de consument vooraf uitdrukkelijk heeft ingestemd met de aanvang van de uitvoering tijdens de herroepingstermijn;
b) de consument heeft erkend dat hij daarmee zijn herroepingsrecht verliest; en
c) de onderneming bevestiging heeft verstrekt overeenkomstig artikel VI.65, � 2;]3
14� de overeenkomsten betreffende de constructie van nieuwe gebouwen en de ingrijpende verbouwing van bestaande gebouwen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-1ec90dd67be181151bc14ea9 (context by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
(2)<W 2014-04-02/21, art. 7, 014; Inwerkingtreding : 31-05-2014>
(3)<W 2022-05-08/01, art. 28, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-819cbbcc8e4520ada908e9fb (context by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.62.[1 Het komt aan de onderneming toe het bewijs te leveren dat ze heeft voldaan aan de verplichtingen inzake de informatie aan de consument, [2 adequate toelichtingen,]2 de naleving van de termijnen, de toestemming van de consument met het sluiten van de overeenkomst en, desgevallend, met de uitvoering ervan gedurende de herroepingstermijn.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2026-07-19/05, art. 24, 147; Inwerkingtreding : 14-08-2026>
```

### economic-law-code-2013 p-65502869e973baea7c45e924 (cited by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.63. [1 De bedingen en voorwaarden, of de combinaties van bedingen en voorwaarden die ertoe strekken de bewijslast voor de naleving van alle of een deel van de in deze afdeling bedoelde verplichtingen die rusten op de onderneming en, in het geval van overeenkomsten op afstand met betrekking tot financi�le diensten, op de aanbieder, op de consument te leggen, zijn verboden en nietig.
Elk beding waarbij de consument verzaakt aan het voordeel van de rechten die hem door deze afdeling worden toegekend, wordt voor niet geschreven gehouden.
Elk beding dat de wet van een staat die geen lid is van de Europese Unie op de overeenkomst toepasselijk verklaart, is verboden en nietig voor wat de in deze afdeling geregelde aangelegenheden betreft, wanneer bij gebreke van dat beding de wet van een lidstaat van de Europese Unie van toepassing zou zijn en die wet de consumenten in de genoemde aangelegenheden een hogere bescherming zou bieden.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 3. - [1 Buiten verkoopruimten gesloten overeenkomsten]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
Art. VI.63/1.[1 � 1. Dit hoofdstuk is niet van toepassing op overeenkomsten opgesteld door een notaris of door een gerechtsdeurwaarder in hun hoedanigheid van openbaar ambtenaar.
� 2. Dit hoofdstuk is niet van toepassing op overeenkomsten met betrekking tot juridische bijstand geleverd door een advocaat met toepassing van deel II, boek IIIbis, van het Gerechtelijk Wetboek.]1
[2 � 3. Dit hoofdstuk is ook van toepassing wanneer de onderneming digitale inhoud die niet wordt geleverd op een materi�le drager of een digitale dienst levert of zich ertoe verbindt deze te leveren aan de consument en de consument persoonsgegevens aan de onderneming verstrekt of zich ertoe verbindt deze te verstrekken, behalve wanneer de door de consument verstrekte persoonsgegevens uitsluitend worden verwerkt door de onderneming voor het leveren van de digitale inhoud die niet op een materi�le drager wordt geleverd of de digitale dienst of om de onderneming in staat te stellen te voldoen aan de op haar van toepassing zijnde wettelijke vereisten, en de onderneming die gegevens voor geen enkel ander doel verwerkt.]2
----------
(1)<Ingevoegd bij W 2018-04-15/14, art. 95, 059; Inwerkingtreding : 01-11-2018>
(2)<W 2022-05-08/01, art. 22, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-1c4549321d079c17dc2a3431 (context by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.64.[1 � 1. Voordat de consument door een buiten verkoopruimten gesloten overeenkomst, daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie :
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met hem te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie hij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografisch adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijze niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het [geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt], omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld; <Erratum, B.St. 18-03-2014,p. 22131>
6� de [4 regelingen voor de]4 betaling, levering [4 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]4, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen, en desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
7� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.69, � 1, alsmede het modelformulier voor herroeping opgenomen in bijlage 2 bij dit boek;
8� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping;
9� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.65, � 2, tweede lid, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.71, � 3;
10� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.73, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
11� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [4 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]4;
12� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
13� desgevallend, het bestaan van relevante gedragscodes en hoe daarvan kopie verkrijgbaar is;
14� desgevallend, de duur van de overeenkomst of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
15� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
16� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
17� [3 voor zover van toepassing, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
18� [3 voor zover van toepassing, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
19� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
```

### economic-law-code-2013 p-19a6cad51a92b5b1c757de61 (context by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.65.[1 � 1. De onderneming verstrekt de in artikel VI.64, � 1, genoemde informatie aan de consument op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager. Die informatie wordt verstrekt in een leesbare vorm en in een duidelijke en begrijpelijke taal.
� 2. De onderneming verstrekt de consument een kopie van de ondertekende overeenkomst of de bevestiging van de overeenkomst op papier of, indien de consument hiermee instemt, op een andere duurzame gegevensdrager, desgevallend met inbegrip van de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.73, 13�.
[2 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet zijn gereed voor verkoop gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming aanvangt tijdens de in artikel VI.67, � 2 bedoelde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt op een duurzame gegevensdrager en verzoekt de onderneming de consument ook te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]2]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-05-08/01, art. 24, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-eb21379f0360e6394b80a747 (cited by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.66.[4 � 1.]4 [1 Vallen niet onder de toepassing van dit hoofdstuk:
1� de verkopen van voedingsmiddelen, dranken of andere goederen die bestemd zijn voor dagelijkse huishoudelijke consumptie en die fysiek door een onderneming op basis van frequente en regelmatige rondes bij de woon- of verblijfplaats, dan wel arbeidsplaats van de consument worden afgeleverd;
2� de verzekeringsovereenkomsten;
3� de verkopen georganiseerd in het raam van manifestaties zonder handelskarakter en met een uitsluitend menslievend doel, onder de voorwaarden bepaald in uitvoering van de wet van 25 juni 1993 betreffende de uitoefening van ambulante activiteiten en de organisatie van openbare markten, en voor zover de verkoopsom 50 euro niet overschrijdt. De Koning kan dit bedrag aanpassen voor zover het 50 euro niet overschrijdt;
4� [3 de kredietovereenkomsten, onderworpen aan boek VII van dit wetboek.]3]1
[4 � 2. In het kader van ongevraagde bezoeken door een onderneming bij de consument thuis of van excursies die worden georganiseerd door een onderneming met als doel of gevolg producten te promoten bij of te verkopen aan consumenten, teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen, kan de Koning, bij een in Ministerraad overlegd besluit, voor de sectoren die Hij aanwijst, maatregelen nemen teneinde de legitieme belangen van consumenten met betrekking tot agressieve of misleidende marketing- of verkooppraktijken te beschermen. Dergelijke bepalingen zijn evenredig, niet-discriminerend en gerechtvaardigd op grond van consumentenbescherming.
Alvorens een besluit ter uitvoering van het eerste lid voor te stellen, raadpleegt de minister de bijzondere raadgevende commissie Verbruik en de Hoge Raad voor de Zelfstandigen en de kmo.]4
[5 � 3. In het kader van de delegatie bepaald in paragraaf 2 kan de Koning de verplichting vastleggen voor de ondernemingen om een formulier te gebruiken waarmee de consumenten kunnen aangeven niet langer door de ondernemingen gecontacteerd te willen worden via huisbezoeken. Dit formulier bevat de volgende elementen:
1� de categorie�n van personen van wie de persoonsgegevens het voorwerp kunnen uitmaken van de verwerking, namelijk de consumenten getroffen door het ongevraagd huisbezoek;
2� de categorie�n van persoonsgegevens die worden verwerkt door de verwerkingsverantwoordelijken bedoeld in het tweede lid, namelijk de contactgegevens en identificatiegegevens van de consumenten;
3� de personen met toegang tot de gegevens die worden verwerkt via beveiligde communicatiemiddelen, namelijk hoogstens de onderneming die een overeenkomst wenst af te sluiten met de consument en alle natuurlijke en rechtspersonen die handelen voor rekening van die onderneming. De personen bedoeld in het eerste lid, 3�, zijn elk verantwoordelijk voor de verwerkingen die zij doen. De verwerking en de opslag van de persoonsgegevens mag niet langer duren dan drie jaar.]5
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2014-04-19/39, art. 24, 021; Inwerkingtreding : 01-04-2015>
(3)<W 2016-04-22/01, art. 36, 038; Inwerkingtreding : 01-12-2016>
(4)<W 2022-05-08/01, art. 25, 107; Inwerkingtreding : 28-05-2022>
(5)<W 2023-11-05/07, art. 12, 123; Inwerkingtreding : 21-12-2023>
```

### economic-law-code-2013 p-ef3e957016008f2336def534 (context by lk-4f018d4c-b3a2-4b93-95a5-3890b3843e10)

```text
Art. VI.67.[1 � 1. Onverminderd artikel VI.73 beschikt de consument over een termijn van 14 dagen om de buiten verkoopruimten gesloten overeenkomst zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.70, � 1, tweede lid, en artikel VI.71 zijn vastgesteld.
� 2. Onverminderd artikel VI.68 verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of :
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.
[2 ...]2.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2015-10-26/06, art. 10, 028; Inwerkingtreding : 09-11-2015>
```

### economic-law-code-2013 p-52cb17aa16bbeafec4d2bc2a (cited by lk-5133103e-37c6-42b1-a2eb-832f04219a5a)

```text
Art. XIX.14. [1 De rechter kan, onverminderd de gemeenrechtelijke sancties, bevelen dat elke betaling verkregen in strijd met de bepalingen van de artikelen XIX.2, XIX.4 tot XIX.8 en XIX.10 wordt beschouwd als een geldige betaling door de consument aan de schuldeiser, en moet worden terugbetaald aan de consument door degene die de betaling heeft ontvangen.
Indien de minnelijke invordering van een schuld een volledig of gedeeltelijk onverschuldigd bedrag betreft, in het bijzonder door toepassing van artikel XIX.13, kan de rechter, onverminderd de gemeenrechtelijke sancties, bevelen dat diegene die de betaling heeft ontvangen verplicht is om ze terug te betalen aan de consument, vermeerderd met de verwijlinteresten vanaf de datum van betaling.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-98704a4e28669156ae1323a6 (cited by lk-5133103e-37c6-42b1-a2eb-832f04219a5a)

```text
Art. XIX.15. [1 In geval van niet-naleving door de onderneming van de verplichtingen die voortvloeien uit de artikelen XIX.2, XIX.4 en XIX.5 en onverminderd de gemeenrechtelijke sancties, is de consument van rechtswege vrijgesteld van de betaling van het schadebeding.
Het eerste lid is niet van toepassing op artikel XIX.2, � 3, 1� tot 4�.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
TITEL 3. [1 - De minnelijke schuldbemiddeling]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
HOOFDSTUK 1. [1 - Algemene beginselen]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
Afdeling 1. [1 - Definitie en doelstellingen van de procedure]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
```

### economic-law-code-2013 p-8ea2aea5bc2b7ddec7aedc40 (context by lk-5133103e-37c6-42b1-a2eb-832f04219a5a)

```text
Art. XIX.16. [1 Onverminderd artikel I.9, 55�, is de minnelijke schuldbemiddeling een dienst, met uitzondering van het sluiten van een kredietovereenkomst bedoeld in artikel I.9, 39�, die tot doel heeft preventieve en/of curatieve bijstand te verlenen aan elke schuldenaar die financi�le moeilijkheden ondervindt of niet in staat is zijn opeisbare of invorderbare schulden te betalen.]1
----------
(1)<Ingevoegd bij W 2024-05-03/21, art. 45, 135; Inwerkingtreding : 10-06-2024>
```

### economic-law-code-2013 p-f80707856c3d5d44ef3d2d2e (context by lk-5133103e-37c6-42b1-a2eb-832f04219a5a)

```text
Art. XIX.13. [1 Het is de schuldinvorderaar verboden om van de consument enige vergoeding, bezoldiging of kosten te eisen voor zijn tussenkomst.]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 3. [1 Burgerlijke sancties]1
----------
(1)<Ingevoegd bij W 2023-05-04/02, art. 4, 121; Inwerkingtreding : 01-09-2023>
```

