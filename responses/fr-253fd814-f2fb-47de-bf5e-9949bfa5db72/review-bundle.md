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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-3a1a1a63-7bd5-411f-be27-e567c85388bf

- inputSha256: `233934d8de0fdc6eeadc12a0072859eb87a18f98f6ec707a0e6c5fe298289e50`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-a05a4fff5edb6230f38cdfd0 (context), royal-decree-2024-07-17/p-6103db8a5140ebf49e5a18b8 (cited), royal-decree-2024-07-17/p-f5ec7d25df20e7e7089cc217 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), council-of-state-advice-74803-programme-act-2023/p-f992c62a2b92c740ee55c643 (context), council-of-state-advice-74803-programme-act-2023/p-ecee34de15814329a7994ff8 (cited), council-of-state-advice-74803-programme-act-2023/p-181609fd1262ce9958ac057a (context), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-336c6516056c7f964822f266 (cited), rsz-withholding-contractors-clients-notice/p-40118ea9112b643eccb7f27c (context), council-of-state-advice-74803-programme-act-2023/p-672c8645bcf0dc854d00719b (context), council-of-state-advice-74803-programme-act-2023/p-f42a146fc079ef5174cdaa99 (cited), council-of-state-advice-74803-programme-act-2023/p-461586df1deccabf0f24ccc9 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context), programme-act-2023-12-22/p-952817f3cc0f16228b7eb2d4 (context), programme-act-2023-12-22/p-23d186a4b7dc169a2794c7f9 (cited), programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (cited), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-094699b71f8780533071e873 (context), programme-act-2026/p-6d3df61857b34ccc5971cbf7 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (cited), programme-act-2026/p-68630e150f3dac5bd771768c (context), rsvz-withholding/p-3affbc604c201fc2c9a6870d (context), rsvz-withholding/p-fc4f6ce8d1e9452c02bf26cd (cited), rsvz-withholding/p-afb09957dc88331aaa99ce81 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a1a1a63-7bd5-411f-be27-e567c85388bf","kind":"financial","title":"Royal decree no. 38, art. 15/1 (summarised in the report to the King): a principal or contractor withholds 15% of the amount owed excl. VAT when the public RSVZ database shows the (sub)contractor with self-employed social debts at payment","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-6103db8a5140ebf49e5a18b8","quote":"Artikel 15/1 voert een inhoudingsplicht in voor opdrachtgevers en aannemers in de bouw- en de schoonmaaksector. Bij de betaling van facturen dienen zij 15% van het verschuldigde factuurbedrag in te houden en dit bedrag door te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut."},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15 pct. van het door hem"},{"id":"e3","sourceId":"council-of-state-advice-74803-programme-act-2023","passageId":"p-ecee34de15814329a7994ff8","quote":"wordt de bedoelde inhouding niet beperkt tot het bedrag van de schulden van de aannemer of de"},{"id":"e4","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-336c6516056c7f964822f266","quote":"voorziet geen beperking."},{"id":"e6","sourceId":"council-of-state-advice-74803-programme-act-2023","passageId":"p-f42a146fc079ef5174cdaa99","quote":"Bij deze afdeling zijn geen bijkomende opmerkingen te maken."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"op het ogenblik van de betaling, werd vastgesteld, op basis van de"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken"},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"maximaal 5.000 euro"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e17","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."},{"id":"e18","sourceId":"programme-act-2023-12-22","passageId":"p-23d186a4b7dc169a2794c7f9","quote":"HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen"},{"id":"e19","sourceId":"programme-act-2023-12-22","passageId":"p-b42e1df68b467648f98073f6","quote":"In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd"},{"id":"e20","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"op basis van een voor het publiek"},{"id":"e22","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e23","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2."},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-dc87e38539ba4a87762e31f5","quote":"1° paragraaf 4 wordt vervangen als volgt:"},{"id":"e25","sourceId":"rsvz-withholding","passageId":"p-fc4f6ce8d1e9452c02bf26cd","quote":"een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026)."}],"actor":{"text":"A principal (opdrachtgever) or contractor that pays part or all of the price for works within art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (art. 15/1, §§ 1 and 6, of royal decree no. 38) to a contractor or subcontractor; the report to the King summarises this as principals and contractors in the construction and cleaning sectors.","evidenceIds":["e1","e2","e7"]},"action":{"text":"At that payment, withhold 15% of the amount it owes, excluding VAT, and pay it to RSVZ under the rules set by the King (art. 15/1, § 6); the report to the King's wording is '15% van het verschuldigde factuurbedrag'.","evidenceIds":["e1","e2"]},"conditions":[{"text":"At the moment of payment it was established that the contractor or subcontractor has social debts (art. 15/1, § 6). For a principal paying a contractor, the first paragraph of § 6 says this is established on the basis of 'the publicly accessible database referred to in § 4' (wording within the [2] markers of the Act of 30 May 2026); for a contractor paying a subcontractor, the second paragraph still reads 'on the basis of a publicly accessible database', without the § 4 reference. § 4 gives the database in which RSVZ lists debtors evidential value for the § 6 duty. The report to the King's broader wording ('indien blijkt dat de (onder)aannemer schulden heeft in het sociaal statuut') is a summary, not the trigger.","evidenceIds":["e8","e21","e22","e15","e2","e1"]},{"text":"Under § 4 as worded since its amendment by the Act of 30 May 2026 (the whole paragraph is within the [2] markers; Justel annotation 'Inwerkingtreding : 11-06-2026'; the earlier wording, in art. 65 of the Programme Act of 22 December 2023, had the same notice and fifteen-day rule, referred to the publicly accessible database 'bedoeld in paragraaf 2' and did not mention its evidential value): RSVZ lists a contractor or subcontractor in that database only after notifying it of its social debts (registered mail or another means guaranteeing date and delivery) and only if, within fifteen calendar days of the notice, it has neither paid them nor concluded a payment plan with its social insurance fund; it is no longer shown as a debtor once it has no social debts.","evidenceIds":["e9","e22","e15","e23","e24"]},{"text":"Not counted as social debts (art. 15/1, § 1, 5°, second paragraph): amounts totalling no more than EUR 558.55 (base amount in the law, to be indexed; for 2026 RSVZ guidance gives EUR 2,647.00, see the quantities); amounts whose payment term has not expired when RSVZ checks; amounts under a correctly respected payment plan with the social insurance fund or the bailiff; and amounts of a debtor who already has a debt as referred to in arts. 30bis or 30ter of the Act of 27 June 1969 and in art. 55 WMGI.","evidenceIds":["e10","e11","e25","e13"]}],"exceptions":[{"text":"Art. 15/1 does not apply to a natural-person principal who has the works carried out exclusively for private purposes (art. 15/1, § 7).","evidenceIds":["e12","e16"]}],"timing":[{"text":"At each payment of part or all of the price; the database status at the moment of payment counts (art. 15/1, § 6). For the date from which the duty applies, see the next entry.","evidenceIds":["e8","e2"]},{"text":"Start of the withholding toward RSVZ, law text (the default): art. 65 of the Programme Act of 22 December 2023 inserts art. 15/1 (e19) in Title 5, chapter 1 of that Act (e18), and art. 77 puts that chapter into force on a date the King sets after deliberation in the Council of Ministers 'en uiterlijk op 1 juli 2024' (e17). No archived royal decree sets an earlier date; the royal decree of 17 July 2024 enters into force on the same day as that chapter (art. 3, e20), and the Justel annotation 'Inwerkingtreding : 01-07-2024' (e14) reflects that latest date. So art. 15/1 applies from 1 July 2024 at the latest, with a withholding at each payment to a payee that the public database lists as debtor at that moment. Official guidance, not a legal value: RSVZ gives 30 October 2026 as the date from which withholdings apply (not cited here; see lk-67bbe499-47ca-4496-aae6-fbfbfd282967). The two readings are conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, whose company-value default is the law text's value; the company's administrator may record its own value, shown as the company's unvalidated value. The Council of State's advice 74.803 (SECONDARY) made no further remark on the entry-into-force section (e6).","evidenceIds":["e17","e18","e19","e20","e14","e6"]}],"quantities":[{"text":"Report to the King's wording: 15% of the invoice amount due ('verschuldigde factuurbedrag'); the normative base is the amount owed excluding VAT (next entry).","evidenceIds":["e1"]},{"text":"Law (art. 15/1, § 6 of royal decree no. 38): 15% of the amount owed excluding VAT. Unlike arts. 30bis and 30ter, the withholding is not limited to the amount of the debts: the Council of State said so of the draft (advice 74.803, SECONDARY), RSZ's notice (INSTRUCTION) says the law provides no limitation, and no limiting clause was found in art. 15/1 as saved.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Social-debt floor: amounts totalling no more than EUR 558.55 (base amount) are not social debts; the amount is linked to the index of art. 14, § 1, and adjusted on 1 January each year; the King may raise it to at most EUR 5,000 (art. 15/1, § 1). The base amount is therefore not the amount to use in practice: RSVZ guidance (INSTRUCTION, not law) gives EUR 2,647.00 for reference year 2026; the amount for 2027 is not archived.","evidenceIds":["e10","e13","e25"]}],"limitations":["Explanatory report to the King summarising art. 15/1 of royal decree no. 38, not the normative text; read art. 15/1 itself for scope, base (with or without VAT), caps and exceptions.","Checked 2026-12-10 against the normative text (royal-decree-38-1967, Justel consolidation to amendments published by 1 June 2026): art. 15/1, § 6 sets the withholding at 15% of the amount owed excluding VAT, when the public database shows social debts at the moment of payment, and § 1 defines the works by reference to art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 rather than by sector; the report's 'factuurbedrag' and 'bouw- en schoonmaaksector' are a summary, not the rule.","Art. 3 of the decree (e20) ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, which art. 77 of that Act puts into force at the latest on 1 July 2024 (e17), matching the Justel header's 1 July 2024. The regulatory register records this law-text value as the default of conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d and RSVZ's 30 October 2026 as the guidance reading; whether RSVZ withheld in practice before its guidance date was not verified.","Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: Council of State advice 74.803 (`council-of-state-advice-74803-programme-act-2023`) and RSZ's notice were read, with art. 15/1, § 6 itself (`royal-decree-38-1967`). The advice notes the 15% is not capped at the debt, which RSZ's notice confirms and art. 15/1 does not contradict (searched for 'beperk', none found); new quantity claim. On the start date the advice says nothing beyond 'no further remarks' on the entry-into-force section, so it does not explain a delegation and does not support 30 October 2026; the RSVZ start (register conflict 4) stays open.","Start date: conflict 4 (start of the RSVZ withholding) of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d has the law text's value, from 1 July 2024 at the latest, as its default; the company still settles the conflict (see the round 26 LR5 line).","The archived consolidated art. 15/1 carries the Justel annotations '(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>' and '(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>' (the [2] markers cover the amended wording of §§ 4 to 6). Under D-047877e9 an annotation is not itself a legal instrument; the 1 July 2024 annotation reflects the latest date of art. 77 of the Programme Act of 22 December 2023 (e17), which is the legal instrument (conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d). The wording of §§ 4 to 6 before 11 June 2026 is archived in art. 65 of the Programme Act of 22 December 2023 (programme-act-2023-12-22, p-79932ee0d71129741260fe12), and the amending art. 142 of the Act of 30 May 2026 in programme-act-2026 (p-dc87e38539ba4a87762e31f5).","LR5 improvement 2026-12-10: Conditions restated from art. 15/1, §§ 1, 4 and 6 (database listing at the moment of payment, listing only after notice and fifteen calendar days without payment or payment plan, exclusions from 'social debts'); § 7 private natural-person principal exception added; actor restricted to the works of § 1; action and quantity 0 aligned with the VAT-exclusive base of § 6; the Council of State remark folded into a timing entry that states the start date as unknown; Justel annotations recorded with conflict 4 left open. (The start date 'unknown' was corrected in round 26.)","LR5 improvement 2026-12-10 (round 26): timing[1] said the start of the withholding toward RSVZ was unknown. Art. 77 of the Programme Act of 22 December 2023 (e17), a legal instrument in force, puts the chapter whose art. 65 inserts art. 15/1 (e18, e19) into force at the latest on 1 July 2024, and art. 3 of the royal decree of 17 July 2024 follows that chapter (e20). Following D-047877e9-2593-41f5-8123-bc55b8264a28, conflict 4 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d (default corrected on 10 December 2026) and lk-67bbe499-47ca-4496-aae6-fbfbfd282967, the default is now the law text's value, with RSVZ's 30 October 2026 shown as guidance. Stale limitations updated. Condition 0 now distinguishes § 6, first paragraph (database of § 4) from the second paragraph ('een voor het publiek toegankelijke gegevensbank', e21); condition 1 qualified as § 4 as worded since the Act of 30 May 2026. Review set to null."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e15"],"note":"Start of the latest wording of art. 15/1 of royal decree no. 38 of 27 July 1967 that the record relies on: footnote (2), amendment by art. 142 of the Act of 30 May 2026, in force 11 June 2026. Art. 15/1 itself has been in force since 1 July 2024, so an earlier wording applied from then. The RSVZ guidance that withholdings start on 30 October 2026 is not a legal start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-61c5a639-3a72-4ed2-9449-4723255d8915

- inputSha256: `595043623231e250bef29ae569bd52605dd9d216a17a0fddca2f8eeb8d1300ac`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-b9d6773462014da9695788aa (context), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (cited), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-a05a4fff5edb6230f38cdfd0 (context), royal-decree-2024-07-17/p-6103db8a5140ebf49e5a18b8 (cited), royal-decree-2024-07-17/p-f5ec7d25df20e7e7089cc217 (context), dpa-advice-2024-05-programme-act-withholding/p-14ec21b06fe5f3fd655e0a8d (cited), dpa-advice-2024-05-programme-act-withholding/p-f74c44234cc9d2c4ca5141a0 (cited), dpa-advice-2024-05-programme-act-withholding/p-a63a94b85a4fd3b9b39b2dc2 (context), dpa-advice-2024-05-programme-act-withholding/p-f278c9966f292b5c90a2b93c (context), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61c5a639-3a72-4ed2-9449-4723255d8915","kind":"definition","title":"RSVZ is the GDPR controller for data processed under the withholding, fines and partner-and-helper register provisions of royal decree no. 38","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-443122627e71cf3172e5c7c5","quote":"Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, "},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-6103db8a5140ebf49e5a18b8","quote":"met name de artikelen 15/1 (inhoudingsplicht), 17bis, "},{"id":"e4","sourceId":"dpa-advice-2024-05-programme-act-withholding","passageId":"p-f74c44234cc9d2c4ca5141a0","quote":"verwerkingsverantwoordelijke. Maar, dit staat echter niet uitdrukkelijk in de wettekst."},{"id":"e5","sourceId":"dpa-advice-2024-05-programme-act-withholding","passageId":"p-f74c44234cc9d2c4ca5141a0","quote":"28. Daarnaast merkt de Autoriteit op dat het RSVZ ook gegevens over opdrachtgevers zal moeten"},{"id":"e6","sourceId":"dpa-advice-2024-05-programme-act-withholding","passageId":"p-14ec21b06fe5f3fd655e0a8d","quote":"25. Uit het bovenstaande volgt dat het RSVZ de verwerkingsverantwoordelijke is voor dit eerste"},{"id":"e7","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024."}],"actor":{"text":"RSVZ/INASTI (art. 53bis/5 of the royal decree of 19 December 1967 on the general regulation implementing royal decree no. 38, in chapter IIbis as restored by art. 2 of the royal decree of 17 July 2024).","evidenceIds":["e1"]},"action":{"text":"Acts as controller within the meaning of art. 4(7) GDPR for the data it holds or receives when applying the listed articles of royal decree no. 38. DPA advice 05/2024 on the draft (SECONDARY, not law) had agreed that RSVZ is the controller and asked that this be stated (background, see limitations).","evidenceIds":["e1","e6","e4","e5"]},"conditions":[{"text":"Covers art. 15/1 (withholding duty), art. 17bis §§ 1ter to 1quinquies (administrative fines) and arts. 23bis/1 to 23bis/3 (register of working partners and helpers), as described in the report to the King.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The royal decree of 17 July 2024 enters into force on the same day as chapter 1 of title 5 of the Programme Act of 22 December 2023 (art. 3), which art. 77 of that Act puts into force on a date set by the King and at the latest on 1 July 2024.","evidenceIds":["e7","e8"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","The company running Flie remains controller for its own copies of withholding checks and invoices; this proposition does not allocate any role to the withholding party.","The list of articles contains characters damaged in the archived HTML extraction (section signs); read the original.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: DPA advice 05/2024 (`dpa-advice-2024-05-programme-act-withholding`, SECONDARY) was added as background (new condition): it explains why art. 53bis/5 names RSVZ as controller. The Authority asked for this in the 'wettekst'; it was done in a royal decree, and whether the Programme Act itself names the controller was not checked. Claims unchanged.","LR5 improvement 2026-12-10: Actor now names the instrument: art. 53bis/5 is in the royal decree of 19 December 1967 (general regulation), restored by art. 2 of the royal decree of 17 July 2024, not in royal decree no. 38. The report to the King (p-6103db8a5140ebf49e5a18b8) says 'Daartoe wordt een artikel 53bis/4 ingevoegd'; the normative text numbers the article 53bis/5.","Background (moved from the conditions): DPA advice 05/2024 on the draft (SECONDARY, not law; e4, e5, e6) agreed that RSVZ is the controller for both the partners-and-helpers register and the withholding database, noted that the draft did not say so expressly, and asked that it be stated, including for the principals' data RSVZ processes to supervise and fine. Art. 53bis/5 of the royal decree of 17 July 2024 now states it.","LR5 improvement 2026-12-10 (round 26): the controller of Flie's copies is the company running Flie, not Flie; the DPA background moved from the conditions to the limitations; timing added from art. 3 of the royal decree of 17 July 2024 (e7) and art. 77 of the Programme Act of 22 December 2023 (e8). Review set to null."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e7","e8"],"note":"Art. 15/1 and the related data provisions of royal decree no. 38 belong to a chapter of the Programme Act of 22 December 2023 that enters into force on a date set by the King and at the latest on 1 July 2024. The royal decree of 17 July 2024 starts on the same day as that chapter. No archived passage shows an earlier date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-581d76b9-3466-41bc-acbe-1a7546151bda

- inputSha256: `a3e82d34481618f2eb275793969cb707e009eda0e5d6fe47484cf3f2cea931bb`
- dependencyDigests: `{}`
- passages: royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (cited), dlpa-withholding-self-employed-2026-10-01/p-a1c29d4f3fec3af9eb3cc400 (context), dlpa-withholding-self-employed-2026-10-01/p-234261845802ecc2b5a7d0f5 (cited), dlpa-withholding-self-employed-2026-10-01/p-7c1d5dff22339172a4742dfb (context), rsvz-index-royal-decree-2025-11-25/p-0efdaa1f225394d0a34901c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-581d76b9-3466-41bc-acbe-1a7546151bda","kind":"exception","title":"Royal Decree No. 38 art. 15/1: amounts not counted as social debts for the RSVZ withholding","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast;"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"5° sociale schulden:"},{"id":"e9","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e10","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-234261845802ecc2b5a7d0f5","quote":"al gelijktijdig werd aangeduid als schuldenaar van sociale schulden bij de RSZ én als schuldenaar van fiscale schulden bij de FOD Financiën."},{"id":"e11","sourceId":"dlpa-withholding-self-employed-2026-10-01","passageId":"p-234261845802ecc2b5a7d0f5","quote":"er zijn eveneens RSZ-schulden of fiscale schulden vastgesteld, in welk geval de hierboven vermelde percentages van toepassing zijn."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot\nmaximaal 5.000 euro."},{"id":"e13","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-cb7f929800f8beb7018a62ca","quote":"Dit koninklijk besluit treedt in werking op 1 januari 2026."}],"actor":{"text":"A contractor or subcontractor with outstanding amounts under the self-employed social status.","evidenceIds":["e1"]},"action":{"text":"Those amounts are not treated as social debts for the art. 15/1 withholding when any one of the listed cases applies: the cases are alternatives, not cumulative, and each excludes the amounts concerned to the extent ('voor zover') it applies. The threshold case tests the sum of the amounts.","evidenceIds":["e1","e2","e3","e4","e7","e8"]},"conditions":[{"text":"Total of the amounts does not exceed the indexed threshold.","evidenceIds":["e1"]},{"text":"Payment term has not yet expired when the RSVZ checks for social debts.","evidenceIds":["e2"]},{"text":"Amounts are covered by a correctly respected instalment plan with the social insurance fund or the bailiff.","evidenceIds":["e3"]},{"text":"The debtor already has a debt within the meaning of arts. 30bis or 30ter of the Law of 27 June 1969 and art. 55 of the Code on amicable and forced recovery of tax and non-tax claims.","evidenceIds":["e4","e5"]},{"text":"SECONDARY (DLPA article, not law): an undertaking is not designated as an RSVZ debtor when it is already designated both as an RSZ debtor and as a tax debtor; the same article's exception list words this as RSZ 'of' tax debts.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Threshold of 558.55 euro (sum of amounts), linked to the art. 14 § 1 index and adjusted on 1 January; see separate threshold proposition. The King may, by a decree deliberated in the Council of Ministers, raise 'het bedrag bedoeld in 5°' to at most EUR 5,000; no decree using this power is cited here.","evidenceIds":["e1","e6","e12"]},{"text":"2026 art. 14 § 1 fraction: 676,50/142,75.","evidenceIds":["e9"]}],"limitations":["Justel consolidated Dutch text (amendments published up to 1 June 2026) and the Justel copies of the Programme Act of 30 May 2026 and the royal decree of 25 November 2025 only; verify the authentic Belgisch Staatsblad publications and any amendment or implementing decree published after 1 June 2026 before relying on them.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","The amounts excluded are those listed in art. 15/1 § 1, 5° (passage p-2568cc1f49a6be9966f4b97e; contributions with accessories and fines, joint-liability amounts, the annual company contribution). The Programme Act of 30 May 2026, art. 142, amends only §§ 4 to 6 and leaves these exclusions unchanged.","The fourth exclusion reads 'zoals bedoeld in de artikelen 30bis of 30ter ... en zoals bedoeld in artikel 55' of the Recovery Code: literally both an RSZ and a tax debt are needed; RSVZ guidance words it as 'en/of' for RSZ. Whether one of them suffices is an interpretation the text does not settle.","SECONDARY commentary (DLPA article, dlpa-withholding-self-employed-2026-10-01, not law and not official guidance) is itself inconsistent on the fourth exclusion: its note (e10) requires designation as both an RSZ debtor 'én' a tax debtor, matching the literal law, while its list of exceptions (e11) says 'RSZ-schulden of fiscale schulden', which it ties to the combined percentages. It does not settle the interpretation; the law (e4, e5) governs.","LR5 improvement 2026-12-11: the action now states that the four statutory exclusions are alternatives (any one suffices, each 'voor zover' it applies), and the threshold quantity records the King's power to raise the amount to at most EUR 5,000 (e12, passage p-598ed73ca5f65638c93131da). The text names 'het bedrag bedoeld in 5°'; reading it as the threshold amount is how the reviewers and this record read it.","Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13"],"note":"Start of the latest part of the record: the index figures of the royal decree of 25 November 2025, in force 1 January 2026 (art. 2). The list of amounts that are not counted (art. 15/1, § 1, of royal decree no. 38 of 27 July 1967) has itself applied since 1 July 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0

- inputSha256: `d43e43de2eb0ac7f96426964d81f8e097822bc131cc7158bc014279b721c21de`
- dependencyDigests: `{}`
- passages: royal-decree-38-1967/p-1021c54531de4522bf34e157 (context), royal-decree-38-1967/p-18a048a20d4381df95883dd1 (cited), royal-decree-38-1967/p-a6871f1e056673b13f961a38 (context), royal-decree-38-1967/p-c86bfa37bb258569bb146e84 (cited), royal-decree-38-1967/p-c9843e905de211d1e55aaaf6 (cited), royal-decree-38-1967/p-6f73017ee65383cf65a7c6d6 (context), programme-act-2026/p-dc87e38539ba4a87762e31f5 (context), programme-act-2026/p-68630e150f3dac5bd771768c (cited), programme-act-2026/p-318680cd8e87937aa97864ab (context), royal-decree-38-1967/p-4c6c87b18309417acc0e3a2c (context), royal-decree-38-1967/p-480d18105e50960318975559 (cited), royal-decree-38-1967/p-072f5b1e24ca60449d04edec (context), rsvz-index-royal-decree-2025-11-25/p-36536957895e4e7b599e5155 (context), rsvz-index-royal-decree-2025-11-25/p-81cb17e8ca081ab0a73e28b2 (cited), rsvz-index-royal-decree-2025-11-25/p-cb7f929800f8beb7018a62ca (context), royal-decree-38-1967/p-2f2ee966dc507a7bc4fe10a6 (cited), royal-decree-38-1967/p-0f8b25bafad149baef83f111 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0","kind":"deadline","title":"Royal Decree No. 38 art. 17ter: procedure and notice deadline for art. 17bis fines on clients and contractors","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"artikel 21, § 5, belast met het dagelijks beheer van het Rijksinstituut, of daartoe door hem aangewezen"},{"id":"e2","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"Deze verweermiddelen moeten worden ingediend binnen een termijn van dertig dagen vanaf"},{"id":"e3","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"Deze beslissing vermeldt het bedrag van de geldboete en is met redenen omkleed."},{"id":"e4","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap"},{"id":"e5","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"uiterlijk binnen een termijn van twaalf maanden na:"},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of\n1quinquies.]5"},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-c86bfa37bb258569bb146e84","quote":"De erkende sociale verzekeringskassen voor zelfstandigen worden belast met de inning en de invordering van\nde administratieve geldboete."},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-c86bfa37bb258569bb146e84","quote":"In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de\nopdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-18a048a20d4381df95883dd1","quote":"[6 Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of\nindien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-c86bfa37bb258569bb146e84","quote":"artikel 17bis, § 1bis of artikel 17bis, § 1ter.]6"},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-c9843e905de211d1e55aaaf6","quote":"(6)<W 2026-05-30/01, art. 143, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-68630e150f3dac5bd771768c","quote":"meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, "},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"doch evenwel begrensd tot een bedrag van 2.232,14 euro"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Het bedrag\nvan 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar\naangepast."},{"id":"e15","sourceId":"rsvz-index-royal-decree-2025-11-25","passageId":"p-81cb17e8ca081ab0a73e28b2","quote":"vastgesteld op 676,50/142,75."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2f2ee966dc507a7bc4fe10a6","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de\nadministratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het\nbedrag bedoeld in artikel 15/1, § 6, worden opgelegd."},{"id":"e17","sourceId":"royal-decree-38-1967","passageId":"p-480d18105e50960318975559","quote":"Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op\nper vastgestelde inbreuk"}],"actor":{"text":"The RSVZ official in charge of daily management, or officials designated by him.","evidenceIds":["e1"]},"action":{"text":"Imposes art. 17bis administrative fines by a reasoned decision stating the amount, after the person concerned could present a defence; the decision is sent by registered letter, where relevant to the company concerned.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The person concerned may submit a defence before the decision.","evidenceIds":["e2"]},{"text":"Where the person has no known residence in Belgium or abroad, or the company has no known address, the notice of the possible fine and the decision may be sent by registered or equivalent dated, assured-delivery means to the jointly liable person under art. 15 § 1 third paragraph, art. 17bis § 1bis or art. 17bis § 1ter (inserted by art. 143 of the Programme Act of 30 May 2026, in force 11 June 2026 per Justel).","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Defence must be submitted within thirty days from the notice of the possible fine.","evidenceIds":["e2"]},{"text":"For fines under art. 17bis §§ 1ter, 1quater and 1quinquies (including non-payment of the art. 15/1 withholding), notice of the possible fine must be given at the latest within twelve months after the infringement is established.","evidenceIds":["e5","e6"]},{"text":"Collection and recovery are done by the recognised social insurance funds; for a § 1quinquies fine, the fund with which the client or contractor is affiliated when the decision is served, or was last affiliated, is competent.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Thirty days for the defence; twelve months for the notice.","evidenceIds":["e2","e5"]},{"text":"Art. 17bis § 1quinquies fine: equal to the art. 15/1 § 6 amount per established infringement, capped at EUR 2,232.14, linked to the art. 14 § 1 index and adjusted on 1 January; 2026 art. 14 § 1 fraction 676,50/142,75.","evidenceIds":["e13","e14","e15","e17"]},{"text":"On repetition within the year following notification of the decision imposing the § 1quinquies fine, a fine of double the art. 15/1 § 6 amount may be imposed (art. 17bis § 2/1); that paragraph states no cap.","evidenceIds":["e16"]}],"limitations":["Justel consolidated Dutch text (amendments published up to 1 June 2026) and the Justel copies of the Programme Act of 30 May 2026 and the royal decree of 25 November 2025 only; verify the authentic Belgisch Staatsblad publications and any amendment or implementing decree published after 1 June 2026 before relying on them.","Research proposition only; empty arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and no executable rule.","Indexation checked 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026) links the amount to 'het indexcijfer bedoeld in artikel 14, § 1' and adjusts it on 1 January each year. Art. 14 § 1 ties the amounts it names to consumer price index 142.75 and multiplies them, for each contribution year, by a fraction the King sets with denominator 142.75; rsvz-index-royal-decree-2025-11-25 art. 1, 2° (in force 1 January 2026, art. 2) sets that fraction for 2026 at 676,50/142,75. Neither art. 15/1 nor art. 17bis spells out a formula or a rounding rule for their own amounts, so the method is not confirmed by the text. As a consistency check only: applying the 2026 art. 14 § 1 fraction gives 558.55 x 676.50/142.75 = 2,646.9988 (EUR 2,647.00 rounded to the cent) and 2,232.14 x 676.50/142.75 = 10,578.2326 (EUR 10,578.23), exactly the RSVZ guidance figures. The differences are therefore explained by yearly indexation, not by a royal decree raising the threshold. The art. 11 § 3 fraction 676,50/630,85 in art. 1, 1° of the same decree concerns provisional contributions on income and is not the index these articles name.","The paragraph inserted by art. 143 of the Programme Act of 30 May 2026 names only jointly liable persons under art. 15 § 1 third paragraph and art. 17bis §§ 1bis and 1ter; as read, it gives no alternative route for notifying a § 1quinquies withholding fine to a client or contractor without a known address. The labour-court appeal within two months (art. 17quater) is not covered here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e11"],"note":"Start of the latest wording quoted: footnote (6) to arts. 17bis and 17ter of royal decree no. 38 of 27 July 1967, amendment by art. 143 of the Act of 30 May 2026, in force 11 June 2026. The rest of the procedure is older; the parts changed by the Programme Act of 22 December 2023 are in force since 1 July 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The indexed amounts that the record gives for 2026 hold for 2026 only; they are adjusted each 1 January."},"verifiedOn":"2026-12-24"}}
```

## lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87

- inputSha256: `5ca69771ce3392d0303d9bec48de8a5607b367d99c73592490f03d18cafa0e89`
- dependencyDigests: `{}`
- passages: rsz-checkinatwork-who-registers/p-6154398cd81386848247801c (context), rsz-checkinatwork-who-registers/p-eaf117bae389eaad25c77925 (cited), rsz-checkinatwork-who-registers/p-f6de65862102a389aaa66c25 (context), rsz-ciao-employer-page/p-4d616d226fa12353566d1ab2 (context), rsz-ciao-employer-page/p-6022d6527defab1c947d7bf2 (cited), rsz-ciao-employer-page/p-6dfa727febf574a53032dc63 (context), rsz-ciao-employer-page/p-bf2d5860fa9e4739d2bb0668 (cited), rsz-ciao-employer-page/p-fe9d97a5a9be092557970fc6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (context), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (cited), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (cited), programme-act-2022-12-26/p-6c7148898fa1096b613572df (context), cleaning-attendance-royal-decree-2024/p-971fc297d1ed247a2000ce8d (context), cleaning-attendance-royal-decree-2024/p-1f28e9376a85a3ca085e3fd0 (cited), cleaning-attendance-royal-decree-2024/p-287fe3173ff59e845a0b5e40 (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87","kind":"obligation","title":"RSZ guidance (not law): CIaO: IN and OUT registration for cleaning and maintenance under a declaration of works","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-eaf117bae389eaad25c77925","quote":"Iedereen die schoonmaak- of onderhoudswerkzaamheden uitvoert op een werkplek (Belgische en buitenlandse werknemers, zelfstandigen, zelfstandige helpers, uitzendkrachten, ...) in het kader van een contract dat valt onder een aangifte van werken, moet zijn aanwezigheid IN en UIT registreren in de CIaO-toepassing."},{"id":"e2","sourceId":"rsz-checkinatwork-who-registers","passageId":"p-eaf117bae389eaad25c77925","quote":"Schoonmaakactiviteiten vallen dus niet meer onder de IN-aanwezigheidsregistratie die specifiek is voor de CAW-toepassing."},{"id":"e3","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"Sinds 1 september 2024 is de registratie van het begin en het einde van de activiteiten en rustpauzes verplicht voor elke persoon die bepaalde schoonmaakactiviteiten uitvoert."},{"id":"e4","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"30.000 euro zonder onderaannemer,"},{"id":"e5","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"5.000 euro met 1 onderaannemer,"},{"id":"e6","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"geen drempelbedrag voor 2 of meer onderaannemers."},{"id":"e7","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"De aanwezigheidsregistratie is dus verplicht wanneer een ketenaangifte in Aangifte van werken vereist is."},{"id":"e8","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"De registratie ‘in’ moet worden gedaan wanneer de persoon die het werk uitvoert het werk begint. De registratie ‘out’ moet gebeuren aan het einde van de activiteit. Ook rustpauzes moeten geregistreerd worden."},{"id":"e9","sourceId":"rsz-ciao-employer-page","passageId":"p-bf2d5860fa9e4739d2bb0668","quote":"De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69)."},{"id":"e10","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"Het gaat enkel om ‘activiteiten die als doel hebben een onroerend goed schoon te maken voor rekening van een derde partij’"},{"id":"e11","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen"},{"id":"e12","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats"},{"id":"e13","sourceId":"programme-act-2022-12-26","passageId":"p-5b3e6ec1dcce75a07c447afe","quote":"(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>"},{"id":"e14","sourceId":"programme-act-2022-12-26","passageId":"p-a6b08808d447b97ba370501e","quote":"worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd"},{"id":"e15","sourceId":"cleaning-attendance-royal-decree-2024","passageId":"p-1f28e9376a85a3ca085e3fd0","quote":"Art. 13. Dit besluit treedt in werking op 1 september 2024."},{"id":"e16","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."}],"actor":{"text":"Everyone performing cleaning or maintenance work at a workplace: Belgian and foreign employees, self-employed persons, self-employed helpers, agency workers and others.","evidenceIds":["e1"]},"action":{"text":"Register presence IN and OUT in the CIaO application.","evidenceIds":["e1"]},"conditions":[{"text":"The work is performed under a contract that falls under a declaration of works.","evidenceIds":["e1"]},{"text":"RSZ guidance (Check in and out at work employer page, INSTRUCTION, not law): only activities intended to clean immovable property on behalf of a third party, with a total amount excluding VAT at or above 30,000 euro without a subcontractor, 5,000 euro with one subcontractor, and no threshold with two or more subcontractors; registration is therefore compulsory when a chain declaration in the declaration of works is required. The page gives a table of cleaning services in and out of scope. The page names as legal basis the Programme Act of 26 December 2022, title 4, chapter 1, arts. 22 to 48, and chapter 2, art. 49.","evidenceIds":["e4","e5","e6","e7","e10","e9"]}],"exceptions":[{"text":"Cleaning activities are no longer covered by the IN-only Checkinatwork (CAW) registration (RSZ guidance); by law the presence registration section of the Welfare at Work Act does not apply to the persons and activities of this chapter (Programme Act of 26 December 2022, art. 47).","evidenceIds":["e2","e16"]}],"timing":[{"text":"RSZ guidance: since 1 September 2024; 'in' when the person starts the work, 'out' at the end of the activity, and rest breaks are also registered. The royal decree of 15 May 2024 on cleaning presence registration enters into force on the same date (art. 13); whether it fixes the start of the Programme Act's chapter 1 under art. 48 is not stated. The page does not distinguish the categories of person that the Programme Act distinguishes (next entry).","evidenceIds":["e3","e8","e15"]},{"text":"Binding text (Programme Act of 26 December 2022, art. 38): a natural person under art. 23, 1° (workers and persons assimilated to them, including self-employed persons and their helpers, art. 23, 1°, g)) registers the start and end of the activities and the rest breaks when they begin and end; a natural person under art. 23, 2° and 3° (employers and assimilated persons acting as contractor or subcontractor, and contractors and subcontractors) registers only arrival at and departure from the workplace when they occur. The second paragraph is in the wording of the Act of 16 March 2026, art. 60, in force 11 April 2026 per the Justel annotation; the arrival-and-departure duty itself predates that Act (see lk-f9bf7acb-87bd-4654-9972-b0dad6a92d07). Art. 24, § 1, separately requires the presence and rest breaks of every natural person to be registered by the registration system; this record does not resolve how that system-level wording relates to the narrower personal duty in art. 38, second paragraph.","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"Thresholds stated by RSZ guidance: 30,000 euro excluding VAT without a subcontractor; 5,000 euro with one subcontractor; none with two or more subcontractors.","evidenceIds":["e4","e5","e6"]}],"limitations":["The guidance claims rest on archived RSZ web pages (INSTRUCTION), not law; verify against the Programme Act of 26 December 2022, title 4, chapter 1 (arts. 22 to 48), the royal decree of 15 May 2024 on cleaning presence registration and their current versions and effective dates before applying. The presence registration section of the Welfare at Work Act (art. 31bis ff.) does not apply to these persons and activities (art. 47 of that Programme Act).","Partly answered by guidance only: RSZ's Check in and out at work employer page (rsz-ciao-employer-page, INSTRUCTION) gives the start date (1 September 2024), the thresholds, the moments of IN, OUT and breaks, a scope table and the legal basis it names (Programme Act of 26 December 2022, title 4, chapter 1, arts. 22 to 48, and chapter 2, art. 49, art. 30bis § 9 of the Act of 27 June 1969). That Act is archived as programme-act-2022-12-26 and was read on 9 December 2026 (see the follow-up below). The page does not define 'onderhoudswerkzaamheden' (maintenance) separately; its table lists cleaning and some technical services (for example sewer unblocking) as in scope. Cleaning stays outside the construction IN and OUT regime that RSZ announces for 1 April 2027.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","The title and the claims marked as RSZ guidance state guidance, not law; the binding text is in the timing entry on art. 38.","Follow-up 2026-12-09: the Programme Act (I) of 26 December 2022, title 4, chapter 1, is archived as `programme-act-2022-12-26` (Justel consolidated text, updated to 1 April 2026) and was read now. Art. 22, 2°, defines the cleaning and/or maintenance activities as those of art. 1, § 1, fifth paragraph, of the royal decree of 9 February 1971 that are also work on immovable property under art. 19, § 2, 2°, third paragraph, of the VAT Code and are subject to a declaration under art. 30bis, § 7, of the Act of 27 June 1969, whatever the joint committee; art. 38 requires workers and persons assimilated to them (art. 23, 1°) to register the start and end of the activities and the rest breaks when they occur, and employers, contractors and subcontractors who are natural persons (art. 23, 2° and 3°) to register only their arrival and departure; art. 47 disapplies the construction presence registration section of the Welfare Act to these persons and activities. This confirms the IN, OUT and break registration for workers and assimilated persons and the exclusion from the IN-only Checkinatwork registration. The thresholds are not in the Act: they follow from the declaration of works (royal decree of 27 December 2007, art. 31, archived as royal-decree-2007-12-27: EUR 30,000 without a subcontractor, EUR 5,000 with one). Art. 49 would remove that limitation for cleaning and maintenance, but the archived art. 30bis of the Act of 27 June 1969 (social-security-act-1969) shows it only in the future-law version, with entry into force 'onbepaald'. Differs, for a reviewer: art. 48 puts chapter 1 in force on a date set by the King and at the latest on 1 January 2024, while the RSZ guidance gives 1 September 2024; the archived text shows no amendment of art. 48. The royal decree of 15 May 2024 on cleaning presence registration (cleaning-attendance-royal-decree-2024, art. 13) enters into force on 1 September 2024, matching RSZ's date (see lk-93775fe1-ceef-4825-9d10-0a111c8e9360); whether that decree also fixes the start of chapter 1 under art. 48 is not stated in the texts read, so chapter 1's own start date stays unresolved. Claims unchanged.","LR5 improvement 2026-12-15: the 2026-12-09 follow-up said art. 38 makes every person register start, end and rest breaks; art. 38 limits that to persons under art. 23, 1°, and natural-person employers, contractors and subcontractors (art. 23, 2° and 3°) register only arrival and departure (second paragraph as worded by the Act of 16 March 2026, art. 60, in force 11 April 2026). Follow-up corrected and a binding-text timing entry added (e11 to e14); the RSZ timing statement is kept as guidance and does not reflect the distinction. The follow-up also now records that the royal decree of 15 May 2024, art. 13, enters into force on 1 September 2024 (e15), so that date is not guidance-only."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-11","evidenceIds":["e13","e15"],"note":"Start of the latest wording stated here: the second paragraph of art. 38 of the Programme Act of 26 December 2022, as replaced by art. 60 of the Act of 16 March 2026 (note under art. 38). The registration duty itself is older: RSZ guidance and art. 13 of the royal decree of 15 May 2024 give 1 September 2024. The start of the thresholds in the RSZ guidance is not separately proved."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad

- inputSha256: `5b2d090c049ee486a5c466aa285a2a0c358f7fec37ab54801601c8edacbdebac`
- dependencyDigests: `{}`
- passages: rsz-ciao-who/p-14bea87936127c0c5b783a42 (context), rsz-ciao-who/p-f4204a25ab33f47b40264dd8 (cited), rsz-ciao-who/p-487602b358727ca124d4c4dc (cited), workinginbelgium-check-in-and-out-at-work/p-fcc6baffc68bf812b21c946c (context), workinginbelgium-check-in-and-out-at-work/p-97a1cba0740e7e32089681ac (cited), workinginbelgium-check-in-and-out-at-work/p-e07971dba20d4822bfd7ac02 (context), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context), rsz-ciao-employer-page/p-0641e6d451465f0caf204963 (cited), rsz-ciao-employer-page/p-1bf8629313e90e92cfb2937d (cited), rsz-ciao-who/p-1a5c618601d342f94901b74c (context), chamber-doc-56-1378-001-programme-act-bill/p-0eec6baacefd0a3f7f8bf0aa (context), chamber-doc-56-1378-001-programme-act-bill/p-cc1ac5656cb7c8a297212a25 (cited), chamber-doc-56-1378-001-programme-act-bill/p-976cc57040869f2d6e6edf55 (cited), chamber-doc-56-1378-001-programme-act-bill/p-fd595d3102647f417149f456 (context), chamber-doc-56-1378-001-programme-act-bill/p-57fe24a02968b59a674e9171 (context), chamber-doc-56-1378-001-programme-act-bill/p-b44acee27e44d941da2e6c1a (cited), chamber-doc-56-1378-001-programme-act-bill/p-5a2801dc268be09cbf4422a3 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context), rsz-ciao-employer-page/p-73690db743d47a0ba420829d (context), royal-decree-2026-09-16/p-4617b88c54dead12f42851db (context), royal-decree-2026-09-16/p-234af3c95525b1b18e73b4d0 (cited), royal-decree-2026-09-16/p-6175793e8ece9fa4d3e1ed76 (context), programme-act-2026/p-25f371e1113041ed758bc460 (context), programme-act-2026/p-217a232c81a3b94c5be967dc (cited), programme-act-2026/p-6393a50b6bff817441c78085 (context), programme-act-2026/p-641cebde95f9dd3aa4ddd8f1 (context), programme-act-2026/p-28c919c227d4b4a905e3c395 (cited), programme-act-2026/p-6f45c7903d3e138bf58d2fab (context), programme-act-2022-12-26/p-63bfc0831ceebbe3c3c790cf (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (cited), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (context), rsz-ciao-employer-page/p-4d616d226fa12353566d1ab2 (context), rsz-ciao-employer-page/p-6022d6527defab1c947d7bf2 (cited), rsz-ciao-employer-page/p-6dfa727febf574a53032dc63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad","kind":"obligation","title":"RSZ guidance (not law): Check in and out at work (from 1 January 2027 under the royal decree of 16 September 2026; RSZ guidance: from 1 April 2027): the employer or contractor makes a registration system available to its subcontractors, gives its employees a compatible registration means (not where the social security online application is used: by law each person then has their own means), informs its staff and ensures correct transmission, and cannot register for its workers in advance","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn."},{"id":"e2","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen"},{"id":"e3","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank"},{"id":"e4","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats"},{"id":"e5","sourceId":"rsz-ciao-who","passageId":"p-f4204a25ab33f47b40264dd8","quote":"uw personeel informeren over de registratieprocedure."},{"id":"e6","sourceId":"workinginbelgium-check-in-and-out-at-work","passageId":"p-97a1cba0740e7e32089681ac","quote":"Als werkgever kunt u de registratie niet op voorhand doen."},{"id":"e7","sourceId":"rsz-ciao-employer-page","passageId":"p-0641e6d451465f0caf204963","quote":"De registratie kan niet op voorhand gebeuren."},{"id":"e8","sourceId":"rsz-ciao-who","passageId":"p-487602b358727ca124d4c4dc","quote":"Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren."},{"id":"e9","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-cc1ac5656cb7c8a297212a25","quote":"zorgen dat zijn werknemer zich kan registreren. De"},{"id":"e10","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"zijn verplichtingen heeft voldaan, is hij niet verantwoor-"},{"id":"e11","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"delijk voor vergetelheden, fouten, of weigering van de"},{"id":"e12","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-976cc57040869f2d6e6edf55","quote":"dat de werkgever zijn werknemers een smartphone moet"},{"id":"e13","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"De registratie kan niet langer vooraf"},{"id":"e14","sourceId":"chamber-doc-56-1378-001-programme-act-bill","passageId":"p-b44acee27e44d941da2e6c1a","quote":"door de werkgever worden gedaan in de plaats van de"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e16","sourceId":"rsz-ciao-employer-page","passageId":"p-1bf8629313e90e92cfb2937d","quote":"Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro."},{"id":"e17","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Treden in werking op 1 januari 2027:"},{"id":"e18","sourceId":"royal-decree-2026-09-16","passageId":"p-234af3c95525b1b18e73b4d0","quote":"Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026;"},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-217a232c81a3b94c5be967dc","quote":"HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen"},{"id":"e20","sourceId":"programme-act-2026","passageId":"p-28c919c227d4b4a905e3c395","quote":"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken."},{"id":"e21","sourceId":"programme-act-2022-12-26","passageId":"p-ecb70b6f1b047791a186efbb","quote":"Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23."},{"id":"e22","sourceId":"rsz-ciao-employer-page","passageId":"p-6022d6527defab1c947d7bf2","quote":"Sinds 1 september 2024 is de registratie van het begin en het einde van de activiteiten en rustpauzes verplicht voor elke persoon die bepaalde schoonmaakactiviteiten uitvoert."}],"actor":{"text":"Employer, contractor or enterprise with a contract with a principal (RSZ guidance for Check in and out at work).","evidenceIds":["e1"]},"action":{"text":"Make sure that its employees, subcontractors and subcontractors' employees are correctly registered: make a registration system available to the subcontractors it engages, or agree by mutual consent that the contractor and any subcontractors use an alternative registration method; make sure that data for its enterprise are effectively and correctly registered and sent to the database; give its employees a registration means compatible with the device on the workplace (only where a device or means other than the social security online application is used; see the exception); and inform its staff about the procedure. It does not register for its workers: as employer it cannot register in advance, and each person registers personally, immediately and on site.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"RSZ guidance (INSTRUCTION, not law): it requests changes to its own staff's registrations from RSZ within 30 days of the registration date, with supporting evidence. No legal text for the 30-day window was read.","evidenceIds":["e8"]},{"text":"Explanatory memorandum to the Programme Act bill (doc 56-1378/001, not law): the employer must ensure that its worker can register; registration can no longer be made in advance by the employer in place of the worker; an employer that has met its obligations is not responsible for the worker's forgetting, errors or refusal; employers need not provide a smartphone.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"Only for works on temporary or mobile construction sites whose total amount excluding VAT is EUR 500,000 or more (Welfare Act, art. 31bis, § 2; the RSZ employer page gives the same amount).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Legislation, from 1 January 2027 (Programme Act of 30 May 2026, art. 127, 3°, adding a last paragraph to art. 31sexies, § 2, Welfare Act): where the registration means used on the site is the social security online application, each person who presents on a temporary or mobile construction site must have their own registration means, by derogation from the preceding paragraphs, which make the employer responsible for delivering a compatible means to its workers and the execution directorate, contractor or subcontractor responsible for delivering one to a self-employed person. In that case the guidance duty to give employees a compatible means does not apply as a legal duty. The binding rule is stated in lk-47f4364c-db3f-4846-b262-8988321a843c.","evidenceIds":["e20"]},{"text":"Cleaning is outside this rule: the RSZ employer page extends the registration to works in immovable property 'met uitzondering van schoonmaakactiviteiten', and by law the presence registration section of the Welfare Act does not apply to the persons and the cleaning and maintenance activities covered by title 4, chapter 1, of the Programme Act of 26 December 2022 (art. 47). Certain cleaning activities have had their own registration of start, end and rest breaks since 1 September 2024 (RSZ guidance; lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87).","evidenceIds":["e16","e21","e22"]}],"timing":[{"text":"Legislation (default): from 1 January 2027, the date on which the royal decree of 16 September 2026, art. 8, puts chapter 1 of title 6 of the Programme Act of 30 May 2026 in force. Until then the current Checkinatwork rule applies (lk-1ab5af47-da96-4f74-8a42-5f8fe863ee83).","evidenceIds":["e17","e18","e19"]},{"text":"RSZ guidance (INSTRUCTION, not law): the IN and OUT registration for works in immovable property applies from 1 April 2027. Guidance does not amend art. 8 of the royal decree.","evidenceIds":["e16"]}],"limitations":["Source of the claims is RSZ guidance (rsz-ciao-who, rsz-ciao-employer-page) and the federal Working in Belgium page (INSTRUCTION), and the bill's explanatory memorandum (preparatory), not law. The binding texts from 1 January 2027 are stated in lk-57eb9e5f-8aba-4471-a767-051a1448963e (data to register), lk-3af77882-31ba-423b-b1da-e7b3eac5d5dc (responsibility for the registration device), lk-8d0d007c-fcb1-432b-9199-299fdf755dfe (each contractor and subcontractor takes the measures so that each person entering on its instructions can register before entering or leaving, and data are forwarded immediately) and lk-47f4364c-db3f-4846-b262-8988321a843c (registration at each arrival and departure).","Date conflict: this is conflict 1 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, covered by decision D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc. Under D-047877e9-2593-41f5-8123-bc55b8264a28 the default is the date of the instrument in force: the Check in and out at work rules apply from 1 January 2027 (royal decree of 16 September 2026, art. 8, putting chapter 1 of title 6 of the Programme Act of 30 May 2026 in force), so the current Checkinatwork rule ends on 31 December 2026. RSZ's 1 April 2027 is guidance only and does not amend art. 8; the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The sources for both readings are recorded in lk-aa1ec90e-95f6-4805-8dfc-0a5b353c2bd1.","The person's own registration (IN on arrival and OUT on leaving, immediately and on site, the means used, the employee's 30-day report to the employer) is stated in lk-967f1df8-7ac8-4563-b2f0-690eba381d53 and is not repeated here. A self-employed person who uses subcontractors is bound by these rules (lk-4329f37d-1c9d-493b-8e5b-54a35a662124).","Flie relevance: Flie may offer the means by which a worker registers personally, but must not register for a worker in advance under this rule, and records no official registration without RSZ's positive confirmation.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-10: split from lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7, which mixed these duties with the current Checkinatwork rule without dates. This record keeps the Check in and out at work duties and the bill memorandum, dated under D-047877e9-2593-41f5-8123-bc55b8264a28, adds the art. 31bis, § 2 threshold and two passages saying registration cannot be made in advance.","LR5 improvement 2026-12-12: the guidance duty to give employees a compatible registration means was stated without the binding derogation of the Programme Act of 30 May 2026, art. 127, 3° (art. 31sexies, § 2, last paragraph, Welfare Act, from 1 January 2027): where the social security online application is the registration means, each person must have their own means. The exception was added with that evidence and the title and action were qualified."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d8cfcc55-d7ac-4a95-b2c1-8bc789a606d7","evidenceIds":["e2","e3","e4","e5","e6","e8","e9","e10","e11","e12"],"note":"Successor for the Check in and out at work period, taken from evidence e4 to e9 and e13 to e16 of the original (same passages)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e17","e18","e19"],"note":"Default under D-047877e9-2593-41f5-8123-bc55b8264a28: 1 January 2027, the date the royal decree of 16 September 2026, art. 8 sets for chapter 1 of title 6 of the Programme Act of 30 May 2026. RSZ and other guidance give 1 April 2027 (Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d, conflict 1; D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc); the company's administrator sets the date it applies, recorded as the company's own unvalidated value. The guidance itself has no start for its 30-day window."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived Programme Act or royal decree; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14f76993-3116-4502-9c21-5377d7196ed4

- inputSha256: `32ed21dfa211cbfdd941161c33603bc3a7864e052a3911f96becaef73389d80f`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (cited), rsz-first-recruitment-reduction/p-cc9a65f625a39ac31de4d5a7 (cited), rsz-first-recruitment-reduction/p-0554004cb249ebe2ca916014 (cited), rsz-first-recruitment-reduction/p-bc86ecf9ac0ce8338ea73792 (cited), rsz-first-recruitment-reduction/p-08a05630b6aa10605fe3f154 (cited), rsz-first-recruitment-reduction/p-49aed2f0fe685be000c06c75 (cited), rsz-first-recruitment-reduction/p-2bc021509c7fef497ddff53a (cited), rsz-first-recruitment-reduction/p-02c4f78611e4566afe337b19 (cited), rsz-first-recruitment-reduction/p-2c8233c2371651663c90b01b (cited), rsz-first-recruitment-reduction/p-5c6d9c1ef4f168a90d1c2d2b (cited), rsz-first-recruitment-reduction/p-498e993ec88d8c0ed4af380d (cited), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (cited), rsz-first-recruitment-reduction-2026-12-08/p-4988cb4e2c1ba3be62a65321 (context), rsz-first-recruitment-reduction-2026-12-08/p-a351f5cecdbdf5ca2ce22461 (cited), rsz-first-recruitment-reduction-2026-12-08/p-6172c50c733d31659d1f3712 (context), contribution-reductions-royal-decree-2003-05-16/p-ee42c4ef836cec74ba288dc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14f76993-3116-4502-9c21-5377d7196ed4","kind":"obligation","title":"RSZ instructions 2026/4 (not law): the first-recruitment reduction needs no special formality; it is declared in the DmfA with reduction code (3315 for the 1st worker; 3324, 3333, 3342, 3352 and older G15/G16 codes for further ranks) and the right-opening date; the RSZ table for declarations before 2026/3 names block 90109 \"vermindering tewerkstelling\", the 2026/3 table names no block","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"Geen bijzondere formaliteiten."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 \"vermindering tewerkstelling\" met volgende gegevens:"},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-08a05630b6aa10605fe3f154","quote":"Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-49aed2f0fe685be000c06c75","quote":"Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2bc021509c7fef497ddff53a","quote":"Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-02c4f78611e4566afe337b19","quote":"Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2c8233c2371651663c90b01b","quote":"Vanaf 2017"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5c6d9c1ef4f168a90d1c2d2b","quote":"Datum van aanwerving van de 6de werknemer die het recht op de vermindering heeft geopend"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"* te kiezen uit 20 kwartalen vanaf de aanwerving van de werknemer die het recht op de vermindering geopend heeft."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"1 in blok 90110 \"vermindering werknemerslijn\""},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-498e993ec88d8c0ed4af380d","quote":"Bij aangifte via de webtoepassing worden de verminderingen automatisch berekend als ze worden aangeduid."},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-49aed2f0fe685be000c06c75","quote":"3333"},{"id":"e17","sourceId":"rsz-first-recruitment-reduction","passageId":"p-2bc021509c7fef497ddff53a","quote":"3342"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-02c4f78611e4566afe337b19","quote":"3352"},{"id":"e19","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5c6d9c1ef4f168a90d1c2d2b","quote":"3361"},{"id":"e20","sourceId":"rsz-first-recruitment-reduction","passageId":"p-bc86ecf9ac0ce8338ea73792","quote":"Voor 2026/3 :"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"Vanaf 2026/3 :"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3324 G1 - €1.000 12 KW"},{"id":"e23","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3333 G1 - €1.000 12 KW"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3342 G1 - €1.000 12 KW"},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-0554004cb249ebe2ca916014","quote":"3352 G1 - €1.000 12 KW"},{"id":"e26","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering."},{"id":"e27","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft."},{"id":"e28","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn"},{"id":"e29","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e30","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e31","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e32","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"of DBR ≥ 01/07/2026"},{"id":"e33","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e34","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-d730f26018bd398a596fa90a","quote":"(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>"}],"actor":{"text":"Employer (or its social secretariat) declaring the first-recruitment reduction in the quarterly DmfA.","evidenceIds":["e4"]},"action":{"text":"Declares the reduction, without any special formality, in the DmfA with the reduction code for the rank and the start date of the right (the hiring date of the worker who opened it): code 3315 for the 1st worker; 3324 to 3326 for the 2nd; 3333/3334 for the 3rd; 3342/3343 for the 4th; 3352/3353 for the 5th; 3360/3361 for the 6th (older rights only). For rights opened from 1 July 2026 the table gives one code per rank for the 2nd to 5th worker: 3324, 3333, 3342 and 3352 (G1, EUR 1,000, 12 quarters); 3325, 3326, 3334, 3343 and 3353 belong to rights opened before that date. The block is named only in the RSZ table headed 'Voor 2026/3' (block 90109 \"vermindering tewerkstelling\"); the table headed 'Vanaf 2026/3' gives the codes and forfaits without naming a block. A footnote marked 1 refers to block 90110 \"vermindering werknemerslijn\" (worker-line reduction).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e14","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]},"conditions":[{"text":"For the 2nd and later ranks the quarters are chosen within 20 quarters from the hire of the worker who opened the right. For rights opened from 1 July 2026 the reduction applies in at most 12 of those quarters, and only in quarters in which at least n workers (2 to 5, by rank) are employed at the same time (RSZ instructions; also art. 16, § 1, 2° to 5°, of the royal decree of 16 May 2003); for older rights the number of quarters per code is in the table. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba).","evidenceIds":["e13","e26","e27","e28","e29"]},{"text":"Per the RSZ table the codes for the 4th and 5th worker apply only to rights with a start date from 1 January 2016 to 31 December 2023 or from 1 July 2026, and those for the 6th worker only to rights with a start date from 1 January 2016 to 31 December 2023. No 4th- or 5th-worker right opens for a hire from 1 January 2024 to 30 June 2026.","evidenceIds":["e30","e31","e32","e33"]}],"exceptions":[{"text":"When the declaration is made through the RSZ web application, the reductions are calculated automatically once they are ticked.","evidenceIds":["e15"]}],"timing":[{"text":"The table distinguishes rights by start date (from 2016, from 2017, from 2024, before and from 1 July 2026); the new codes and forfaits apply from DmfA quarter 2026/3.","evidenceIds":["e2","e5","e11"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-cc9a65f625a39ac31de4d5a7, p-bc86ecf9ac0ce8338ea73792, p-08a05630b6aa10605fe3f154, p-49aed2f0fe685be000c06c75, p-2bc021509c7fef497ddff53a, p-02c4f78611e4566afe337b19, p-2c8233c2371651663c90b01b, p-5c6d9c1ef4f168a90d1c2d2b and p-498e993ec88d8c0ed4af380d (DmfA tables, lines 381-569).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive.","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","The tables were checked on 8 December 2026 against the live RSZ page, archived as rsz-first-recruitment-reduction-2026-12-08 (same 2026/4 text, apart from spacing and page navigation; its extraction keeps the table rows in order). Codes: 1st worker 3315 (rights from 1 January 2016; G20, EUR 3,100, in the situation before 1 July 2026, shown as 'Vanaf 2024' in the 'Voor 2026/3' table, and G21, EUR 2,000, from 1 July 2026, both unlimited in time); 2nd worker 3324/3325/3326; 3rd 3333/3334; 4th 3342/3343; 5th 3352/3353; 6th 3360/3361 (rights opened 2016-2023 only). The cost intervention for a social secretariat (EUR 36.45) is computed by RSZ outside the DmfA; its code is extracted as '20011', read as 2001 with footnote marker 1. The footnote marker '1 in blok 90110' indicates the employment-line reduction block. Block numbers and codes were not checked against the DmfA glossary.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: block 90109 is no longer presented as the current block: the archived RSZ text names it under the heading 'Voor 2026/3' only; the 'Vanaf 2026/3' table keeps the codes without naming a block. Which block applies from 2026/3 is not stated in the archived texts and was not checked against the DmfA glossary (not archived; unknown).","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e21","e27","e34"],"note":"The RSZ table with the present codes and amounts applies from quarter 2026/3, which starts on 1 July 2026; on the same day the present art. 16, § 1 of the royal decree of 16 May 2003 starts (Justel marker 10). Older codes in the record belong to rights opened earlier and applied before this date. The RSZ page is guidance and gives no start date for its explanations as such."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e

- inputSha256: `5a15215aa82495214cc2d24a7357762f830995fb5b8b568a709fceb03778e986`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (context), rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (cited), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (cited), contribution-reductions-royal-decree-2003-05-16/p-ee42c4ef836cec74ba288dc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e","kind":"definition","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction is not tied to a worker: the employer chooses each quarter the worker (non-overlapping employment lines) for a rank; the 1st-worker right lapses after 12 consecutive months without an eligible worker, while an nth-worker right can still be used within its 20 quarters while a balance of quarters remains","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest."},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden."},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren."},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"en er nog een saldo rechtopenende kwartalen beschikbaar is."},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest."},{"id":"e15","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen."},{"id":"e17","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e18","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden."},{"id":"e19","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022."},{"id":"e20","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"wordt voor de kwalificatie ‘nieuwe werkgever’ en voor het toekennen van de vermindering, nooit rekening gehouden met:\njongeren tot 31 december van het jaar dat zij 18 worden;\nleerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;\ndienstboden;\ngelegenheidsarbeiders in de land- en tuinbouwsector;\ngelegenheidswerknemers in de horeca"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"verenigingswerkers - socioculturele sector en sport - artikel 17\nalle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan."},{"id":"e23","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"Met (leerlingen), dienstboden, deeltijds leerplichtigen (, [7 gelegenheidswerknemers en flexi-jobwerknemers]7) wordt geen rekening gehouden voor wat betreft de toepassing van"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om voor de doelgroepvermindering in aanmerking te komen moet de werknemer uiteraard wel voldoen aan de algemene voorwaarden om van een doelgroepvermindering gebruik te kunnen maken, in het bijzonder wat betreft de prestaties, die, als de werknemer niet verbonden is door een minstens halftijdse arbeidsovereenkomst, 27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal"},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"Er is dus geen keuze binnen de simultane TBE bij welke werknemer de vermindering in rekening wordt gebracht, enkel binnen de juridische entiteit."},{"id":"e26","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-d730f26018bd398a596fa90a","quote":"(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>"}],"actor":{"text":"Employer with an open first-recruitment reduction right.","evidenceIds":["e1"]},"action":{"text":"May choose each quarter to which eligible worker it applies the reduction for a given rank, including successive workers in the same quarter, as long as the employment lines on which that rank is applied do not overlap; the worker who opened the right need no longer be employed.","evidenceIds":["e1","e2","e11"]},"conditions":[{"text":"An exact 'right opening' date is needed to apply the reductions correctly; an nth-worker reduction stays tied to the legal entity where the right-opening worker was hired. In a simultaneous technical business unit the choice of worker therefore exists only within that legal entity.","evidenceIds":["e8","e10","e25"]},{"text":"Workers who neither open a right, nor can be chosen for the reduction, nor count towards the number of workers (RSZ instructions): young people until 31 December of the year they turn 18, apprentices in alternating training (art. 1bis of the royal decree of 28 November 1969), domestic servants, occasional workers in agriculture, horticulture and hospitality, flexi-job workers, association workers under art. 17, and all workers outside the Act of 27 June 1969, such as job students and IBO trainees. Law: apprentices, domestic servants, pupils in part-time compulsory education, occasional workers and flexi-job workers are left out of account (royal decree of 16 May 2003, art. 16, § 2). An employer with one worker and one apprentice therefore has one worker for this purpose, not two. See lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39.","evidenceIds":["e9","e20","e21","e22","e23"]},{"text":"The chosen worker must also meet the general conditions for target-group reductions: without an at least half-time contract, performance of at least 27.5% of full time over the whole quarter.","evidenceIds":["e24"]},{"text":"Law: each reduction can be enjoyed for only one worker per simultaneous technical business unit, except for reductions already started before 1 January 2022 in units that existed as such on 1 January 2022 (royal decree of 16 May 2003, art. 16, § 4).","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"The 1st-worker right, opened for an unlimited time, lapses if for 12 consecutive months no eligible worker is employed; the initial conditions must then be met again. An nth-worker right can be resumed after more than 12 months without n workers as long as its 20 quarters have not expired and a balance of unused quarters is still available.","evidenceIds":["e3","e4","e5","e6","e12"]}],"timing":[{"text":"An nth-worker right runs for 20 quarters from the quarter of hire. For rights opened from 1 July 2026 the reduction can be applied in at most 12 of those 20 quarters (also royal decree of 16 May 2003, art. 16, § 1, 2° to 5°, law); older rights follow transitional schemes (lk-d993ccb1-e6a9-4b31-9bed-ed0703845710). It applies only in a quarter in which at least n workers are or were employed at the same time. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba). A new 20-quarter period can start only after 12 consecutive months with no more than n-1 workers at the same time. Replacement of a departed worker on the same reduction is allowed from 1 January 2022.","evidenceIds":["e5","e7","e11","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-f3f853a046224e55715f4d22, p-c296d8562e725d52906fce08 and p-42094ae3fe9bbe765188d735.","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e15","e26"],"note":"Start of art. 16, § 1 of the royal decree of 16 May 2003 as replaced by the royal decree of 30 June 2026 (Justel note 10), with 12 quarters for the 2nd to 5th worker. The limits per business unit, the excluded workers and the replacement of a departed worker date from 1 January 2022 (Justel note 7). The RSZ page is guidance and gives no start date for its explanations as such; rights opened before 1 July 2026 follow transitional rules."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba

- inputSha256: `133c806018023efe7110ce4239eb55a66f2d1c7e8d73cec1484e982a125a2f53`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (cited), rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (cited), rsz-first-recruitment-reduction/p-42094ae3fe9bbe765188d735 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), rsz-first-recruitment-reduction/p-7db3218b2ecef5924e28cb03 (cited), rsz-first-recruitment-reduction/p-8b8d478b836f940b5f2a1141 (context), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (cited), rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (context), rsz-first-recruitment-reduction/p-c17a150c55c9bf7536ce6b24 (context), programme-act-i-2002-12-24/p-25dbef82668e7852605714f1 (cited), programme-act-i-2002-12-24/p-e1090602b2acc0bab4a9c0da (cited), programme-act-i-2002-12-24/p-d9d4d5e309033fcbb07a16ee (context), contribution-reductions-royal-decree-2003-05-16/p-311519a2e3962efb0d54aa22 (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (cited), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (cited), programme-act-i-2002-12-24/p-dadb3e8409468677178e2c0b (context), contribution-reductions-royal-decree-2003-05-16/p-ee42c4ef836cec74ba288dc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba","kind":"threshold","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction requires additional employment within the technical business unit (TBE): heads on the hiring day must exceed the 12-month maximum (ignoring the 5 highest days) by at least one, and the increase must be kept for one month","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);"},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B)."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend."},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren."},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-42094ae3fe9bbe765188d735","quote":"een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"het recht als gevolg van een indienstname vóór 1 januari 2022, blijft behouden"},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-7db3218b2ecef5924e28cb03","quote":"B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet"},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-f3f853a046224e55715f4d22","quote":"voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets."},{"id":"e17","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"behalve in het geval meerdere 1ste of nde verminderingen bij 1 werkgever toegepast werden; dit was echter reeds uitzonderlijk"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"de werkgever zal dan moeten kiezen voor wie hij een bepaalde vermindering toepast"},{"id":"e19","sourceId":"programme-act-i-2002-12-24","passageId":"p-e1090602b2acc0bab4a9c0da","quote":"kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was."},{"id":"e20","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;\n- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.\nAls B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger."},{"id":"e21","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e22","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>"},{"id":"e23","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-eb61fc235205d54108b266fa","quote":"met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002."},{"id":"e24","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers, en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;"},{"id":"e25","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"\"nieuwe werkgever van een n-de werknemer\": een werkgever die sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding van een n-de werknemer voorafgaan, niet onderworpen is geweest aan de voornoemde wet van 27 juni 1969 voor een gelijktijdige tewerkstelling van meer dan n-1 werknemers"},{"id":"e26","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"\"nieuwe werkgever van een eerste werknemer\": een werkgever die nooit onderworpen is geweest aan de wet van 27 juni 1969"},{"id":"e27","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-d730f26018bd398a596fa90a","quote":"(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>"}],"actor":{"text":"Employer hiring a worker for whom it wants to open a first-recruitment reduction right (1st to 5th rank), in particular one that belongs to a technical business unit (TBE).","evidenceIds":["e1"]},"action":{"text":"For an employer that belongs to a simultaneous or historical TBE: opens the right only if the hire is additional employment and not a replacement within the TBE: A = the maximum number of heads employed at the same time in the TBE during the 12 months (day to day) before the hire, leaving out the 5 calendar days with the highest numbers; B = the workers hired on the first day by the new employer plus those still employed by the other employers in the TBE; the right opens if B exceeds A by at least one. By law only workers subject to the Act of 27 June 1969 count in A and B, and apprentices, domestic servants, pupils in part-time compulsory education, occasional workers and flexi-job workers are left out of both (royal decree of 16 May 2003, art. 15/1, last paragraph, with art. 343, § 1, 2° and 3°, of the Programme Act (I) of 24 December 2002).","evidenceIds":["e1","e2","e3","e4","e5","e16","e23","e24"]},"conditions":[{"text":"The additional employment must be maintained for one month after the hiring date, counted over the whole TBE.","evidenceIds":["e6"]},{"text":"A simultaneous TBE (closely cooperating, formally separate entities) fixes the rank at TBE level; a historical TBE (successive or split-off entities) fixes it at the level of the legal entity; workers previously employed in the TBE always count for the rank.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"In a simultaneous TBE, to apply for example the 3rd-worker reduction in one legal entity, that entity must itself employ at least 3 workers at the same time during the quarter; the RSZ worked example shows no right opening where ranks 1 and 2 are already taken in the TBE and the entity does not reach 3 workers.","evidenceIds":["e14","e15"]},{"text":"Law behind the RSZ test: art. 344 of the Programme Act (I) of 24 December 2002 refuses the reduction when the new worker replaces a worker who was employed in the same technical business unit during the twelve months before the hire, and art. 15/1 of the royal decree of 16 May 2003 (in force 1 January 2022) treats the new worker as a replacement when B, the total number of workers employed in the unit on the date of the hire, is not higher than A, the highest number employed there at the same time in the twelve months before, leaving out at most the 5 highest days. Art. 16, § 7, of that decree requires, for the reductions of the 2nd to 5th worker, that the additional employment lasts at least one month after the hire.","evidenceIds":["e19","e20","e21","e22"]},{"text":"This test comes on top of the new-employer conditions of art. 343, § 1, 2° and 3°, of the Programme Act (I) of 24 December 2002 (in short, during the twelve months before the hire no worker, or no more than n-1 workers at the same time, not counting the same categories); they are recorded in lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39.","evidenceIds":["e26","e25","e24"]}],"exceptions":[{"text":"Exception to the retention of rights opened by a hire before 1 January 2022: where several 1st or nth reductions were applied at one employer, the employer must choose for whom it applies a given reduction.","evidenceIds":["e17","e18"]}],"timing":[{"text":"These TBE counting rules apply to workers hired after 31 December 2021; rights opened by a hire before 1 January 2022 are kept.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"B must be at least A + 1; 5 tolerance days in the 12-month reference period; one month of maintained additional employment.","evidenceIds":["e3","e5","e6"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-5a850e48d5dcf47b7a707de7, p-c296d8562e725d52906fce08, p-f3f853a046224e55715f4d22, p-42094ae3fe9bbe765188d735, p-75fcdde9e0566e50485630a5 and p-7db3218b2ecef5924e28cb03. The TBE definition indicators (social link, socio-economic links, same premises) are in context passage p-c8581a6b2f190570fb5abe80, outside this package, and are not proposed. Assigned passage p-7db3218b2ecef5924e28cb03 holds a worked example of rank-taking in a simultaneous TBE (evidence e14).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. Its art. 15/1 lays down the A/B replacement test in law. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: the A/B test is now stated for an employer in a TBE, as RSZ describes it ('geen werknemer vervangen binnen een TBE'); for legal entities outside a TBE RSZ says 'verandert er niets' (e16), but how the replacement test applies to them is not stated in the archived text (unknown). The RSZ exception to the retention of pre-2022 rights (several reductions of the same rank at one employer) was added.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e21","e22","e27"],"note":"Latest start among the parts used here: the extension of art. 16, § 7 of the royal decree of 16 May 2003 (one month of additional employment) to the 4th and 5th worker, from 1 July 2026 (Justel marker 10). The counting test of art. 15/1 of that decree and arts. 343 and 344 of the Programme Act (I) of 24 December 2002 apply since 1 January 2022, for hires after 31 December 2021. The RSZ page is guidance and gives no start date for its explanations as such."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39

- inputSha256: `edec2775776c71b782fa480688c381bc4b5743546bd0dff83c5d84f9472778ea`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (cited), rsz-first-recruitment-reduction/p-5a850e48d5dcf47b7a707de7 (cited), rsz-first-recruitment-reduction/p-c296d8562e725d52906fce08 (cited), rsz-first-recruitment-reduction/p-f3f853a046224e55715f4d22 (context), programme-act-2026/p-821dbb1eaacf0e73a035722e (context), programme-act-2026/p-78993d62a1de8d4d364c39c6 (cited), programme-act-2026/p-fe9d09387da200dce30b8a0c (context), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (context), programme-act-2026/p-3d55dcc8a4346241fd3c2485 (cited), programme-act-2026/p-b17c1b122e772fb3a2ca20fe (context), programme-act-i-2002-12-24/p-25dbef82668e7852605714f1 (cited), programme-act-i-2002-12-24/p-e1090602b2acc0bab4a9c0da (cited), programme-act-i-2002-12-24/p-d9d4d5e309033fcbb07a16ee (context), programme-act-i-2002-12-24/p-dadb3e8409468677178e2c0b (cited), programme-act-i-2002-12-24/p-cea72d2c8017e2047ea51f65 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39","kind":"definition","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction: 'new employer' for a 1st worker means no worker subject to the 1969 social security act in the 12 months before the hire; for an nth worker (n = 2 to 5) no more than n-1 such workers at the same time; listed categories (young people to 18, apprentices, students, flexi-jobbers and others) are ignored","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Een werkgever die de 12 maanden voorafgaand aan de indienstname geen werknemer in dienst heeft gehad kan beschouwd worden als een nieuwe werkgever."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-5a850e48d5dcf47b7a707de7","quote":"Op het moment van indienstneming mag de werkgever nooit onderworpen zijn geweest aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders of, sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), hieraan niet meer onderworpen geweest zijn (nieuwe werkgever)."},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"nooit meer dan (n - 1) werknemers onderworpen aan de wet van 27 juni 1969 tegelijkertijd in dienst hebben gehad"},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Enkel werkgevers uit de privésector die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders, komen in aanmerking."},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"jongeren tot 31 december van het jaar dat zij 18 worden;"},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"leerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;"},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"flexi-jobwerknemers (ook niet met flexi-jobwerknemers met de notie FL in het blok"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"alle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c8581a6b2f190570fb5abe80","quote":"Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan."},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"de werknemer in dienst genomen door een werkgever die deel uitmaakt van een simultane TBE waar al een werknemer in dienst is"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De werknemer moet dus vóór zijn aanwerving aan geen enkele specifieke voorwaarde voldoen."},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal"},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-78993d62a1de8d4d364c39c6","quote":"Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026"},{"id":"e15","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"de werknemer in dienst genomen door een werkgever die deel uitmaakt van een historische TBE waarbij in de TBE bij de andere werkgever(s) het aantal werknemers afneemt"},{"id":"e16","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"het gaat met andere woorden over een meertewerkstelling bij de TBE die echter kleiner is dan het aantal in dienst getreden werknemers bij de werkgever."},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-3d55dcc8a4346241fd3c2485","quote":"In artikel 342, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 27 december 2021 en de wet van 16 oktober 2023, wordt het woord \"drie\" vervangen door het woord \"vijf\"."},{"id":"e18","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"De nde werknemer mag tevens geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is."},{"id":"e19","sourceId":"rsz-first-recruitment-reduction","passageId":"p-c296d8562e725d52906fce08","quote":"Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling."},{"id":"e20","sourceId":"programme-act-i-2002-12-24","passageId":"p-e1090602b2acc0bab4a9c0da","quote":"kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was."},{"id":"e21","sourceId":"programme-act-i-2002-12-24","passageId":"p-25dbef82668e7852605714f1","quote":"en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;"},{"id":"e22","sourceId":"programme-act-i-2002-12-24","passageId":"p-dadb3e8409468677178e2c0b","quote":"voor eerste aanwervingen van werknemers, en met name voor maximaal [3 vijf]3 werknemers."}],"actor":{"text":"Private-sector employer of workers subject to the Act of 27 June 1969 that hires a worker and wants the first-recruitment target-group reduction.","evidenceIds":["e4"]},"action":{"text":"Qualifies as a 'new employer' for a 1st worker if it was never subject to the Act of 27 June 1969, or was no longer subject to it during at least 12 consecutive months (day to day) before the hire; for an nth worker (n = 2, 3, 4 or 5), it may not have had more than n-1 workers subject to that Act at the same time during the 12 months (day to day) before the hire.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Ignored both for the 'new employer' test and for the reduction: young people until 31 December of the year they turn 18, apprentices in alternating training (art. 1bis RD 28 November 1969), domestic servants, occasional agricultural and hospitality workers, flexi-job workers, association workers under art. 17, and all workers outside the 1969 Act (job students, IBO trainees, volunteers, some interns).","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"The hired worker need not meet any prior condition, but the general target-group conditions apply: without an at least half-time contract, performance must reach 27.5% of full time over the whole quarter.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"No reduction for a 1st worker if the employer belongs to a simultaneous technical business unit (TBE) that already employs a worker.","evidenceIds":["e10"]},{"text":"No reduction for a 1st worker if the employer belongs to a historical TBE in which the number of workers at the other employer(s) falls (for example because workers were taken over), so that the additional employment in the TBE is smaller than the number of workers hired by the employer.","evidenceIds":["e15","e16"]},{"text":"No reduction for an nth worker (n = 2 to 5) who replaces a worker employed in the same technical business unit (TBE) during the 12 months (day to day) before the hire: the hire must be additional employment within the TBE (counting test in lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba). The Programme Act (I) of 24 December 2002, art. 344, lays down the same bar by law, for the 1st and every later worker.","evidenceIds":["e18","e19","e20"]},{"text":"By law, an employer is also not a new employer of an nth worker if, on the date of the hire, it belongs to a simultaneous TBE that already employs n workers (Programme Act (I) of 24 December 2002, art. 343, § 1, 3°).","evidenceIds":["e21"]}],"timing":[{"text":"Per RSZ the number of ranks returned to five from 1 July 2026; Programme Act 2026 art. 104 replaces the word 'drie' by 'vijf' in art. 342, first paragraph, of the Programme Act (I) of 24 December 2002 (the consolidated art. 342 now reads 'maximaal vijf werknemers'), and art. 108 brings the chapter into force on 1 July 2026.","evidenceIds":["e14","e17","e13","e22"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-48c21a68a699fcd695096989, p-5a850e48d5dcf47b7a707de7 and p-c296d8562e725d52906fce08. The end of the list of ignored workers (flexi-jobbers, association workers, workers outside the 1969 Act) is in context passage p-c8581a6b2f190570fb5abe80 (text lines 21-40, outside the package). The Programme Act 2026 passage p-78993d62a1de8d4d364c39c6 is context.","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive. The text was confirmed unchanged against the live page on 8 December 2026 (archived as rsz-first-recruitment-reduction-2026-12-08; same words apart from spacing and page navigation).","The snapshot is a flattened text export: tables are split into one cell per line and the order of some blocks is mixed (for example the end of the list of excluded workers appears in passage p-7db3218b2ecef5924e28cb03 after a worked example). Quotes are taken within single lines.","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: Programme Act 2026 art. 104 (p-3d55dcc8a4346241fd3c2485) added as evidence for the return to five ranks, and the RSZ historical-TBE exclusion for a 1st worker added to the exceptions.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e13","e17","e22"],"note":"Start of the extension from three to five workers in art. 342 of the Programme Act (I) of 24 December 2002 (Programme Act of 30 May 2026, arts. 104 and 108). The definitions of new employer in art. 343 and the bar on replacements in art. 344 apply since 1 January 2022 and gave the same test for fewer ranks before this date. The RSZ page is guidance and gives no start date for its explanations as such."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d993ccb1-e6a9-4b31-9bed-ed0703845710

- inputSha256: `0762b8c417ddcdf29c54737176782b04e937e52bf1c080304b9191343b21c943`
- dependencyDigests: `{}`
- passages: rsz-first-recruitment-reduction/p-48c21a68a699fcd695096989 (cited), rsz-first-recruitment-reduction/p-c8581a6b2f190570fb5abe80 (context), rsz-first-recruitment-reduction/p-8b8d478b836f940b5f2a1141 (context), rsz-first-recruitment-reduction/p-75fcdde9e0566e50485630a5 (cited), rsz-first-recruitment-reduction/p-9841dcaecd625a5d18945c4a (cited), rsz-first-recruitment-reduction/p-cc9a65f625a39ac31de4d5a7 (cited), rsz-first-recruitment-reduction/p-bc86ecf9ac0ce8338ea73792 (context), rsz-first-recruitment-reduction/p-08a05630b6aa10605fe3f154 (cited), rsz-first-recruitment-reduction/p-49aed2f0fe685be000c06c75 (context), rsz-first-recruitment-reduction/p-0554004cb249ebe2ca916014 (context), programme-act-2026/p-827740c8739e22977acf1fae (context), programme-act-2026/p-2e4f8b45a5558ad840c3b83c (cited), programme-act-2026/p-3d55dcc8a4346241fd3c2485 (context), programme-act-2026/p-821dbb1eaacf0e73a035722e (cited), programme-act-2026/p-78993d62a1de8d4d364c39c6 (cited), programme-act-2026/p-fe9d09387da200dce30b8a0c (context), rsz-first-recruitment-reduction-2026-12-08/p-4988cb4e2c1ba3be62a65321 (context), rsz-first-recruitment-reduction-2026-12-08/p-a351f5cecdbdf5ca2ce22461 (cited), rsz-first-recruitment-reduction-2026-12-08/p-6172c50c733d31659d1f3712 (context), rsz-first-recruitment-reduction-2026-12-08/p-cb44317884cc484316403820 (context), rsz-first-recruitment-reduction-2026-12-08/p-24d1a54234f232e4ce32116f (cited), rsz-first-recruitment-reduction-2026-12-08/p-b9fd4198166e307c838fa719 (context), rsz-first-recruitment-reduction-2026-12-08/p-bf83bba60092d4496a432a02 (cited), rsz-first-recruitment-reduction-2026-12-08/p-9d90a055ab17c48ffafb6043 (context), programme-act-2026/p-7511aeba68caa1e34022c685 (context), programme-act-i-2002-12-24/p-ba7f9f5924f32b7974348962 (context), programme-act-i-2002-12-24/p-bc16d7332da5307539568bb2 (cited), programme-act-i-2002-12-24/p-1bad26eb9ac218f81124bb3d (context), contribution-reductions-royal-decree-2003-05-16/p-eb61fc235205d54108b266fa (context), contribution-reductions-royal-decree-2003-05-16/p-200fefb1ebc12c6d3d9d39a0 (cited), contribution-reductions-royal-decree-2003-05-16/p-d730f26018bd398a596fa90a (cited), contribution-reductions-royal-decree-2003-05-16/p-ee42c4ef836cec74ba288dc9 (cited), contribution-reductions-royal-decree-2003-05-16/p-2141e1486eb9c873b2fc7e61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d993ccb1-e6a9-4b31-9bed-ed0703845710","kind":"financial","title":"RSZ instructions 2026/4 (not law): first-recruitment reduction amounts: 1st worker flat-rate G21 of EUR 2,000 per quarter without time limit (also for running rights from 1 July 2026); 2nd to 5th worker G1 of EUR 1,000 for at most 12 quarters within 20 for rights opened from 1 July 2026; older rights keep G14/G15/G16 schemes","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 )."},{"id":"e2","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen."},{"id":"e3","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR."},{"id":"e4","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"1ste G21 2.000,00 , onbeperkt in de tijd"},{"id":"e5","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering."},{"id":"e6","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn ."},{"id":"e7","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"5de 12 x G1 12 x 1.000,00"},{"id":"e8","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt"},{"id":"e9","sourceId":"rsz-first-recruitment-reduction","passageId":"p-08a05630b6aa10605fe3f154","quote":"Wordt berekend door RSZ"},{"id":"e10","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"2de 5 x G14 4 x G15 4 x G16 5 x 1.550,00 4 x 1.050,00 4 x 450,00"},{"id":"e11","sourceId":"rsz-first-recruitment-reduction","passageId":"p-9841dcaecd625a5d18945c4a","quote":"3de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00"},{"id":"e12","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"Het recht op de vermindering voor een 4de, 5de en 6de werknemer dat geopend werd voor 1 januari 2024 kan nog verder toegepast worden volgens de voorwaarden die bij opening recht golden"},{"id":"e13","sourceId":"rsz-first-recruitment-reduction","passageId":"p-75fcdde9e0566e50485630a5","quote":"Reeds toegekende verminderingen (na 1 januari 2024 en vóór 1 juli 2026) voor een 2de en een 3de werknemer blijven doorlopen volgens de regels die golden voor 1 juli 2026."},{"id":"e14","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt"},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-2e4f8b45a5558ad840c3b83c","quote":"G21 is gelijk aan 2000 euro."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-78993d62a1de8d4d364c39c6","quote":"Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026."},{"id":"e17","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e18","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e19","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"of DBR ≥ 01/07/2026"},{"id":"e20","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-a351f5cecdbdf5ca2ce22461","quote":"6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023"},{"id":"e21","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-24d1a54234f232e4ce32116f","quote":"8 kwartalen*"},{"id":"e22","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-bf83bba60092d4496a432a02","quote":"G1 (1000 €)"},{"id":"e23","sourceId":"rsz-first-recruitment-reduction-2026-12-08","passageId":"p-bf83bba60092d4496a432a02","quote":"G2 (400 €)"},{"id":"e24","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR."},{"id":"e25","sourceId":"rsz-first-recruitment-reduction","passageId":"p-cc9a65f625a39ac31de4d5a7","quote":"1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016"},{"id":"e26","sourceId":"rsz-first-recruitment-reduction","passageId":"p-48c21a68a699fcd695096989","quote":"Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel."},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-821dbb1eaacf0e73a035722e","quote":"De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer"},{"id":"e28","sourceId":"programme-act-i-2002-12-24","passageId":"p-bc16d7332da5307539568bb2","quote":"G1 is gelijk aan 1 000 euro."},{"id":"e29","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling"},{"id":"e30","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren"},{"id":"e31","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft."},{"id":"e32","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-ee42c4ef836cec74ba288dc9","quote":"ten belope van 36,45 EUR per kwartaal waarvoor de werkgever effectief de doelgroepvermindering waarin voorzien bij artikel 16, § 1, 1° heeft genoten."},{"id":"e33","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-200fefb1ebc12c6d3d9d39a0","quote":"kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt."},{"id":"e34","sourceId":"contribution-reductions-royal-decree-2003-05-16","passageId":"p-d730f26018bd398a596fa90a","quote":"(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>"}],"actor":{"text":"Employer entitled to a first-recruitment reduction right for a 1st to 5th worker.","evidenceIds":["e1"]},"action":{"text":"Applies, per quarter and for one natural person per rank: for a 1st worker the flat-rate reduction G21 (EUR 2,000), unlimited in time; for a 2nd, 3rd, 4th or 5th worker whose right starts on or after 1 July 2026, the flat-rate reduction G1 (EUR 1,000) for at most 12 quarters chosen by the employer within 20 quarters from the quarter in which the right first existed.","evidenceIds":["e2","e3","e4","e5","e7","e15","e28","e29","e30","e31"]},"conditions":[{"text":"The reduction for an nth worker applies only in a quarter during which at least n workers were employed at the same time. By law the additional employment must also last at least one month after the date of hire, otherwise the reduction for the 2nd to 5th worker cannot be enjoyed (royal decree of 16 May 2003, art. 16, § 7; see lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba).","evidenceIds":["e6","e33"]},{"text":"An employer affiliated with a social secretariat receives EUR 36.45 towards affiliation costs for each quarter in which it claims the 1st-worker reduction (not prorated; calculated by RSZ outside the DmfA).","evidenceIds":["e8","e9","e32"]}],"exceptions":[{"text":"Rights opened before 1 July 2026 keep their earlier schemes: for a 2nd worker 5 x G14 (EUR 1,550), 4 x G15 (EUR 1,050), 4 x G16 (EUR 450); for a 3rd to 6th worker G15 and G16 quarters as listed; 4th to 6th-worker rights opened before 1 January 2024 continue under their opening conditions, and 2nd and 3rd-worker rights granted between 1 January 2024 and 30 June 2026 continue under the pre-July-2026 rules.","evidenceIds":["e10","e11","e12","e13","e27"]},{"text":"Per the RSZ table: no 4th- or 5th-worker right can open for start dates from 1 January 2024 to 30 June 2026 (only 2016-2023 or from 1 July 2026); the 6th-worker rank exists only for rights opened 2016-2023; rights opened in 2016 had other splits (3rd worker 5 x G15 and 8 x G16; 5th and 6th worker 5 x G1 of EUR 1,000 and 4 x G2 of EUR 400).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"timing":[{"text":"Per RSZ, from 1 July 2026 the 1st-worker reduction is capped at G21 (EUR 2,000), also for running reductions. From 1 January 2024 to 30 June 2026 the 1st-worker reduction was capped at G20 (EUR 3,100); the RSZ 2026/3 table shows G20 as the last applicable forfait for 1st-worker rights with start date from 1 January 2016.","evidenceIds":["e3","e16","e26","e24","e25","e14"]}],"quantities":[{"text":"G21 = EUR 2,000; G1 = EUR 1,000; G20 = EUR 3,100 (until 30 June 2026); G14 = EUR 1,550; G15 = EUR 1,050; G16 = EUR 450; 12 of 20 quarters; EUR 36.45 per quarter.","evidenceIds":["e4","e7","e10","e14","e8","e28","e32"]}],"limitations":["Research package rq-9b3086f45a0bfc94b754bba57be7d3bd. Passages p-48c21a68a699fcd695096989, p-75fcdde9e0566e50485630a5, p-9841dcaecd625a5d18945c4a, p-cc9a65f625a39ac31de4d5a7 and p-08a05630b6aa10605fe3f154. Programme Act 2026 passages p-2e4f8b45a5558ad840c3b83c and p-78993d62a1de8d4d364c39c6 are context; the amending act itself is covered by lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab, which this proposition does not duplicate (that one states the statutory amendment, this one the RSZ amounts and durations).","Source: RSZ administrative instructions for the DmfA, edition 2026/4, chapter on the first-recruitment target-group reduction (text-only snapshot). This is an administrative instruction of the social security office, not legislation; it explains the Programme Act (I) of 24 December 2002 (archived in consolidated form as programme-act-i-2002-12-24; see arts. 336 and 342 to 344), the Act of 16 October 2023 on various social security provisions (not archived) and the Programme Act of 30 May 2026 (archived as programme-act-2026; arts. 103 to 108 amend the reduction from 1 July 2026, see lk-a1e63b42-1fe5-4517-8237-4d6dcf4c88ab). The royal decree of 16 May 2003 is archived in consolidated form (contribution-reductions-royal-decree-2003-05-16, text updated to 7 July 2026); its art. 16, as amended by the royal decree of 30 June 2026, grants the reductions for workers hired from 1 July 2026. The transitional rules under Programme Act 2026 art. 107 were not found in the archive.","The 2026/4 snapshot cited by the older evidence is a flattened text export (one table cell per line, some blocks out of order). The tables were checked on 8 December 2026 against the live page, archived as rsz-first-recruitment-reduction-2026-12-08 (same text apart from spacing and page navigation, table rows kept in order); the values above match it. Quotes are taken within single lines.","The opening sentence of p-48c21a68a699fcd695096989 ('maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026)') is a historical summary; the amounts are the maximum for full-time performance and are reduced for part-time work under the general target-group rules (not in this package).","For Flie: Flie does not compute DmfA reductions; these rules matter for payroll-export reconciliation and for showing an administrator which hire may open which reduction rank. Any value shown is the company's or its social secretariat's, not a Flie determination.","LR5 improvement 2026-12-11: timing corrected: G20 (EUR 3,100) was the 1st-worker cap from 1 January 2024 to 30 June 2026 for rights with start date from 1 January 2016, not a forfait for rights opened from 2024 ('Vanaf 2024' is the period). Authority: the archived Programme Act 2026 chapter only adds 'G21 is gelijk aan 2000 euro' to art. 336 § 1 (art. 103), replaces 'drie' by 'vijf' in art. 342, first paragraph (art. 104), changes the French text of arts. 343 and 353ter (arts. 105-106), leaves the transitional rules for rights begun before 1 July 2026 to a royal decree (art. 107, e27) and sets entry into force on 1 July 2026 (art. 108). For workers hired from 1 July 2026 the legal basis is archived: art. 336, § 1, of the Programme Act (I) of 24 December 2002 sets the amounts G1, G14, G15, G16, G20 and G21 (programme-act-i-2002-12-24, p-bc16d7332da5307539568bb2, p-1bad26eb9ac218f81124bb3d), and art. 16, § 1, of the royal decree of 16 May 2003, as replaced by the royal decree of 30 June 2026, grants G21 for the 1st worker during the whole employment and G1 for the 2nd to 5th worker for at most 12 quarters within 20 (contribution-reductions-royal-decree-2003-05-16, p-200fefb1ebc12c6d3d9d39a0); art. 16bis of that decree sets the EUR 36.45. The application of G21 to running 1st-worker rights and the schemes for rights opened before 1 July 2026 are taken from RSZ guidance only: the archived consolidation prints art. 16 only in its present wording, and the transitional royal decree and the Act of 16 October 2023 were not found in the archive.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e16","e29","e30","e34"],"note":"Start of the amounts G21 (Programme Act of 30 May 2026, arts. 103 and 108) and of the 12 quarters G1 for the 2nd to 5th worker (art. 16, § 1 of the royal decree of 16 May 2003, Justel marker 10). The older schemes in the exceptions belong to rights opened before this date. The RSZ page is guidance and gives no start date for its explanations as such."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-125e7a3c-5b54-40f5-9177-6df828745f37

- inputSha256: `43da37a503f60ad7bbc3796a6c1b981f3bc4b6f4bb017d9b84e4f2312e6db3c3`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-06b84144933b9151e3ec49ff (context), rsz-royal-decree-1969/p-f18c1c947fd3f764a3caf647 (cited), rsz-royal-decree-1969/p-fcd5fba816247e35e85bd6a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-125e7a3c-5b54-40f5-9177-6df828745f37","kind":"exception","title":"RSZ royal decree 1969 art. 55: RSZ may waive surcharges, late interest, the late-declaration indemnity and the art. 54bis fixed indemnity when contributions are paid or the declaration filed before the end of the second month after the quarter, or for proven force majeure, and may reduce them by up to 50% (interest 25%) for exceptional circumstances after all contributions are paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"afzien van de toepassing van de bijdrageopslagen en de verwijlintresten, bedoeld bij artikel 54, eerste lid, wanneer de bijdragen betaald werden v"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"Onder dezelfde voorwaarden kan hij afzien van de toepassing van de vergoeding, bedoeld (bij artikel 54ter,"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"aantoont dat hij wegens behoorlijk bewezen overmacht, onmogelijk zijn verplichtingen heeft kunnen nakomen binnen de vastgestelde termijn."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"met ten hoogste 50 pct. en het bedrag van de nog verschuldigde verwijlintresten met ten hoogste 25 pct. verminderen."},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"kan de Rijksdienst voor sociale zekerheid het bedrag van de forfaitaire vergoedingen bedoeld in artikel 54ter met ten hoogste 50 p.c. verminderen."},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"(5)<KB 2013-12-04/06, art. 1, 163; Inwerkingtreding : 01-10-2013>"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"De Rijksdienst voor maatschappelijke zekerheid mag, onder de voorwaarden bepaald door zijn beheerscomit"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"en goedgekeurd door de Minister van Sociale Voorzorg"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"(Onder dezelfde voorwaarden kan hij afzien van de vaste vergoeding, bedoeld in artikel 54bis.)"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-f18c1c947fd3f764a3caf647","quote":"De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en van de vaste vergoeding bedoeld in artikel 54bis kan door de Rijksdienst voor Sociale Zekerheid op 100 pct. worden gebracht wanneer de werkgever, die zijn bijdragen niet gewoonlijk buiten de termijnen"}],"actor":{"text":"RSZ (National Social Security Office), on the employer's or receiver's showing.","evidenceIds":["e8"]},"action":{"text":"May waive or reduce contribution surcharges, late interest and declaration indemnities in the cases of art. 55.","evidenceIds":["e1","e3","e5","e6","e10"]},"conditions":[{"text":"Full waiver when contributions were paid, or the declaration filed, before the end of the second month after the quarter, under conditions set by the RSZ management committee and approved by the Minister; or when force majeure is duly proven.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},{"text":"Reductions of up to 50% (surcharges, indemnities) and 25% (interest) require proof of exceptional circumstances and prior payment of all overdue contributions.","evidenceIds":["e5","e6"]}],"timing":[{"text":"'End of the second month after the quarter' wording in force since 1 October 2013.","evidenceIds":["e2","e7"]}],"quantities":[{"text":"Up to 50% and 25% reductions (paras. 3 to 5, which allow higher reductions in special cases, are not detailed here).","evidenceIds":["e5","e6"]},{"text":"Para. 3/1: RSZ may raise the 50% reduction of surcharges and of the art. 54bis fixed indemnity to 100% for an employer that does not habitually pay late, paid the contributions of quarter K before the end of the third month after that quarter and paid quarter K+1 on time (not detailed further).","evidenceIds":["e11","e7"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-f18c1c947fd3f764a3caf647 is art. 55. Para. 3/1 (100% reduction for an employer that is not a habitual late payer) is summarised under quantities; paras. 3 to 5 (special reductions for claims on public bodies, management-committee equity decisions, 2009 quarters and vehicle solidarity contribution) are not detailed.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","This is a discretionary power of RSZ, not a right of the employer.","For Flie: context only.","LR5 improvement 2026-12-11: both reviews noted the omitted para. 3/1 (e11); it is summarised under quantities. The art. 54bis fixed indemnity (e10) and the Minister's approval of the management committee's conditions (e9) were added.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-10-01","evidenceIds":["e7"],"note":"Royal decree of 28 November 1969, art. 55: the latest amendment marker (royal decree of 4 December 2013, art. 1) is in force from 1 October 2013. Other parts of the article are older; an earlier wording applied before that date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca

- inputSha256: `5853384680ba90b597e916c25b00087ad5e10df998eda364f8d147ebc16f5eec`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-bc2c13f68cc4a54755c32192 (context), rsz-royal-decree-1969/p-507ce632e278c8bd3e3a9d41 (cited), rsz-royal-decree-1969/p-8363fba96cb38cd32bd592c3 (context), rsz-royal-decree-1969/p-99e3eef37f1c437e07ceb8fe (cited), rsz-royal-decree-1969/p-d34f6e5d72c90a30c98b5148 (context), labour-act-1971/p-aed6f064a130d2550d5d5ae8 (context), labour-act-1971/p-51ce779de9f4a93954cf8def (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), flexi-job-act-2015-11-16/p-f1c160fcdf42a9afa201be99 (cited), flexi-job-act-2015-11-16/p-df8bf2bbf90f3a6131585f5e (cited), flexi-job-act-2015-11-16/p-777b6cbeaf69a9d8960a0eaa (context), flexi-job-act-2015-11-16/p-507279eb7cb6f93a361ae698 (context), social-security-act-1969/p-810194da1ba63880aac46468 (context), social-security-act-1969/p-8376d1754d4c32ad1275def3 (cited), social-security-act-1969/p-f9f25d3289a96e8c88a923d4 (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-0a4a897a5d43b75bb4ddeacf (context), interprofessional-agreement-2023-2024-act-2023-07-31/p-e8aa37ad9c7135dd5b179c84 (cited), interprofessional-agreement-2023-2024-act-2023-07-31/p-4775445c78f709ae36218e3a (context), various-fiscal-provisions-act-2026-02-10/p-ab6759248c8eab51632da036 (context), various-fiscal-provisions-act-2026-02-10/p-9538f5ae2620ff4d1798990a (cited), various-fiscal-provisions-act-2026-02-10/p-ce8b9af85c8cd411f28dd9ee (context), various-fiscal-provisions-act-2026-02-10/p-6b41d99aff1ab9f8a49869ef (cited), various-fiscal-provisions-act-2026-02-10/p-8aa6d1345de630f7de00e4de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca","kind":"exception","title":"RSZ royal decree 1969 art. 19 para. 2, 29deg: the net pay for 240 voluntary overtime hours under Labour Act art. 25bis and, only for employers or users in PC 302 (hotel industry) with a registered cash system, for 360 overtime hours under art. 31/1 of the Act of 16 November 2015 is not wage; hours worked from 1 January to 31 March 2026 under the 2023 scheme are deducted from the 2026 exempt hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2,"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-507ce632e278c8bd3e3a9d41","quote":"in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-99e3eef37f1c437e07ceb8fe","quote":"(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-51ce779de9f4a93954cf8def","quote":"Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet"},{"id":"e11","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comit"},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem"},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-df8bf2bbf90f3a6131585f5e","quote":"(2)<W 2026-05-18/09, art. 4, 018; Inwerkingtreding : 01-04-2026>"},{"id":"e14","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f1c160fcdf42a9afa201be99","quote":"worden verhoogd tot 300 uren per kalenderjaar bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het paritair comit"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-8376d1754d4c32ad1275def3","quote":"de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f1c160fcdf42a9afa201be99","quote":"Zij worden verhoogd tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem"},{"id":"e17","sourceId":"interprofessional-agreement-2023-2024-act-2023-07-31","passageId":"p-e8aa37ad9c7135dd5b179c84","quote":"De 100 uren bedoeld in artikel 25bis, § 1, eerste lid, van de Arbeidswet van 16 maart 1971 worden in alle sectoren verhoogd tot 220 uren"},{"id":"e18","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-9538f5ae2620ff4d1798990a","quote":"\", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026\""},{"id":"e19","sourceId":"various-fiscal-provisions-act-2026-02-10","passageId":"p-6b41d99aff1ab9f8a49869ef","quote":"Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026."}],"actor":{"text":"Employer whose workers perform voluntary overtime under Labour Act art. 25bis; the art. 31/1 regime of the 2015 Act concerns only employers or, for temporary work, users whose activity falls under PC 302 (hotel industry) and that use a registered cash system in every place of business.","evidenceIds":["e1","e11","e12"]},"action":{"text":"Does not count as wage the net pay for up to 240 voluntary overtime hours under Labour Act art. 25bis and, within the PC 302 regime of art. 31/1 of the 2015 Act, for 360 overtime hours performed under that article.","evidenceIds":["e1"]},"conditions":[{"text":"Overtime hours under art. 31, first paragraph, of the 2015 Act (a PC 302 regime of up to 300 hours per calendar year, raised to 360 hours by the second paragraph for workers of employers that use a registered cash system in every place of business and declared it to the tax administration) that are exempted under art. 14 para. 3bis of the Act of 27 June 1969 (net pay for overtime in the horeca sector) are deducted from the exempt hours.","evidenceIds":["e2","e14","e15","e16"]},{"text":"Overtime performed between 1 January and 31 March 2026 under art. 2, §§ 1 and 2, of the Act of 31 July 2023 is deducted from the hours exempted in 2026. That article raised the 100 hours then in Labour Act art. 25bis to 220 hours in all sectors for set periods; art. 53 of the Act of 10 February 2026 added the period from 1 January to 31 March 2026, with effect from 1 January 2026.","evidenceIds":["e3","e4","e17","e18","e19"]},{"text":"Labour Act art. 25bis: voluntary overtime at the worker's initiative and with the worker's agreement, only to the extent the employer wishes, up to 360 hours per calendar year, under an express, prior, written agreement for one year; the overtime premium does not apply to 240 of those 360 hours; part-time workers may use it only under restrictions (para. 4).","evidenceIds":["e6","e7","e8","e10"]},{"text":"Art. 31/1 of the 2015 Act raises the 360 hours of Labour Act art. 25bis to 450 hours only for employers or users whose activity falls under PC 302 and that use a registered cash system in every place of business; a construction employer outside PC 302 is not within it.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Point 29deg inserted by royal decree of 9 July 2026, in force 1 April 2026.","evidenceIds":["e5"]},{"text":"Labour Act art. 25bis (360 hours, 240 without premium) and art. 31/1 of the 2015 Act (450 hours) in their current wording since 1 April 2026 (Act of 18 May 2026).","evidenceIds":["e9","e13"]}],"quantities":[{"text":"240 hours (Labour Act art. 25bis, the 240 of the 360 voluntary hours per calendar year without overtime premium); 360 hours (2015 Act art. 31/1, PC 302 only, within its 450-hour ceiling).","evidenceIds":["e1","e6","e8","e11"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-507ce632e278c8bd3e3a9d41 holds art. 19 para. 2, 26deg-29deg; footnote 33 is in p-99e3eef37f1c437e07ceb8fe (context). Points 24deg, 25deg and 27deg (earlier 120-hour schemes of 2020, 2021 and 2023) are historical and not covered.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","Labour Act art. 25bis (labour-act-1971) sets the 360 voluntary hours per calendar year, 240 of them without overtime premium; art. 31/1 of the 2015 Act (flexi-job-act-2015-11-16) refers to those hours. 29deg itself states no period for the exempt hours. Art. 2 of the Act of 31 July 2023 (the 2023 scheme) is archived as published (interprofessional-agreement-2023-2024-act-2023-07-31, p-e8aa37ad9c7135dd5b179c84), with periods up to 30 June 2025. Art. 67 of the Programme Act of 18 July 2025 (programme-act-2025-07-18, p-a8497067759df0dfcd9fa88f) extended it to 31 December 2025 and art. 53 of the Act of 10 February 2026 (various-fiscal-provisions-act-2026-02-10, p-9538f5ae2620ff4d1798990a) to 31 March 2026.","For Flie: Flie records overtime hours; whether hours were agreed as voluntary overtime under these schemes is an office decision. A counter could be a display aid, not a rule.","LR5 improvement 2026-12-11: the archived art. 31/1 of the Act of 16 November 2015 shows that the 360-hour exemption concerns only the PC 302 regime; title, actor, action and quantities now say so, and a construction employer relies only on the 240 hours of Labour Act art. 25bis. The per-calendar-year basis is settled by the archived Labour Act art. 25bis (e6-e10). Art. 14 para. 3bis of the Act of 27 June 1969 (e15) and art. 31 of the 2015 Act (e14, e16) were read for the deduction condition.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e5","e9","e13"],"note":"Royal decree of 28 November 1969, art. 19 (royal decree of 9 July 2026, art. 1), Labour Act art. 25bis and Act of 16 November 2015 (both amended by the Act of 18 May 2026): all three amendments are in force from 1 April 2026. The clause that deducts hours worked from 1 January to 31 March 2026 only concerns the count for the year 2026. Other hour limits applied before 1 April 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2024-07-17 p-a05a4fff5edb6230f38cdfd0 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel uitvoering te geven aan artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen (hierna: "koninklijk besluit nr. 38").
```

### royal-decree-2024-07-17 p-6103db8a5140ebf49e5a18b8 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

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

### royal-decree-2024-07-17 p-f5ec7d25df20e7e7089cc217 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2024/07/17/2024203814/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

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

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### council-of-state-advice-74803-programme-act-2023 p-f992c62a2b92c740ee55c643 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Afdeling 1 – Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting
van het sociaal statuut der zelfstandigen
```

### council-of-state-advice-74803-programme-act-2023 p-ecee34de15814329a7994ff8 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Artikel 66
2. Het ontworpen artikel 15/1 van het koninklijk besluit nr. 38 bepaalt dat
opdrachtgevers van de in dit artikel vermelde werken die een deel of het geheel van de prijs
betalen aan een aannemer van wie, op het ogenblik van de betaling, op basis van een voor het
publiek toegankelijke gegevensbank werd vastgesteld dat hij sociale schulden heeft, verplicht is
vijftien procent van het door hem verschuldigde bedrag, exclusief BTW, in te houden en te
storten aan het Rijksinstituut. In tegenstelling tot de regelingen die voorzien zijn voor sociale
schulden in de artikelen 30bis en 30ter van de wet van 27 juni 1969 ‘tot herziening van de
besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders’,
wordt de bedoelde inhouding niet beperkt tot het bedrag van de schulden van de aannemer of de
onderaannemer op het ogenblik van de betaling.46-47
2.1. Het bestaan van sociale schulden moet volgens het ontworpen artikel 15/1, § 4,
van het koninklijk besluit nr. 38 worden vastgesteld “op basis van een voor het publiek
toegankelijke gegevensbank”, die in het voorontwerp niet verder wordt gedefinieerd.
Uit de antwoorden van de gemachtigde is gebleken dat daarmee in essentie wordt
gedoeld op de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst
voor sociale zekerheid, bedoeld in artikel 30bis, § 4, zesde lid, van de voormelde wet van
27 juni 1969.48
De wettelijke grondslag van de voor het publiek toegankelijke gegevensbank
wordt geboden door dat artikel 30bis, § 4, zesde lid, van de voormelde wet van 27 juni 1969.49
```

### council-of-state-advice-74803-programme-act-2023 p-181609fd1262ce9958ac057a (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Hoewel geen nieuwe gegevensbank wordt opgericht, voorziet het voorontwerp wel in een
bijkomende toepassing ervan. In advies 42.591/1-2-3 van 28 en 29 maart 2007,50 maakte de
afdeling Wetgeving van de Raad van State reeds een voorbehoud omtrent de verenigbaarheid van
de toegang tot die gegevensbank met het recht op bescherming van het privéleven dat onder meer
gegarandeerd wordt door artikel 22 van de Grondwet, zonder dat die kwestie echter ten gronde
werd onderzocht.
Sinds de oprichting van de gegevensbank bedoeld in artikel 30bis, § 4, zesde lid,
van de voormelde wet van 27 juni 1969 is de algemene verordening gegevensbescherming51 in
46
Artikelen 30bis, § 4, derde lid, en 30ter, § 4, derde lid, van de wet van 27 juni 1969.
47
Zie ook ontworpen artikel 15/1, § 4, derde lid, van het koninklijk besluit nr. 38, luidens hetwelk de Koning bepaalt
binnen welke termijn en volgens welke modaliteiten het eventueel saldo dat de stortingen van het bedrag van de
sociale schulden overschrijdt wordt terugbetaald.
‡LW-CILXKAGAD-HEIADVT‡
48
Zoals vervangen door artikel 55 van de programmawet van 27 april 2007.
49
Zoals vervangen door artikel 55 van de programmawet van 27 april 2007.
50
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Het afgeleverde attest is geldig tijdens de 20 dagen die volgen op de uitreiking ervan.
Stappen:
• De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest
voor het beperken van de inhouding via de website
https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
• De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
• De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze
en ontvangt een gestructureerde mededeling;
• Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld
wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen
voorziet geen beperking.
Voor het fiscale luik:
De aanvraag voor het attest moet online ingediend worden door uw (onder)aannemer op de website
van FOD Financiën.
6
Dit attest is geldig voor 20 dagen. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
• Het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u
moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
• Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw): u
```

### rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
moet 15% van het totaalbedrag van de factuur (excl. BTW) inhouden.
f. Sancties bij nalatigheid van betaling van de inhouding op factuur
Voor het sociale luik:
• Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever
of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag
van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt
wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de
inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de
inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de
(onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor
zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde
onderworpen aan de inhoudingsplicht.
• Hoofdelijke aansprakelijkheid
• De opdrachtgever die voor de bedoelde werken (activiteiten vermeld in bijlagen) een
beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het
afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale
```

### council-of-state-advice-74803-programme-act-2023 p-672c8645bcf0dc854d00719b (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
bekomen, te behouden of te doen behouden, ofwel geen of minder bijdragen te betalen of te doen betalen dan die
welk hij of een ander verschuldigd is, gebruik maken van valse namen, valse hoedanigheden of valse adressen, of
‡LW-CILXKAGAD-HEIADVT‡
enige andere frauduleuze handeling aanwenden om te doen geloven aan het bestaan van een valse persoon, een valse
onderneming, een fictief ongeval of enige andere fictieve gebeurtenis of om op andere wijze misbruik te maken van
het vertrouwen”.
63
Artikelen 42 en 43 van het Strafwetboek.
64
Deze opmerkingen worden gemaakt onder voorbehoud van wat in de algemene opmerking is uiteengezet over de
verenigbaarheid van de verplichte vermelding van de naam van de werkende vennoten en helpers in de KBO met
richtlijn (EU) 2017/1132 van het Europees Parlement en de Raad van 14 juni 2017 aangaande bepaalde aspecten van
het vennootschapsrecht.
74.803/1-2-3-4 advies Raad van State/avis du Conseil d’État 63/187
plaatsvinden dan krachtens regels die zijn aangenomen door een democratisch verkozen
beraadslagende vergadering. Een delegatie aan een andere macht is evenwel niet in strijd met het
wettelijkheidsbeginsel voor zover de machtiging voldoende nauwkeurig is omschreven en
betrekking heeft op de tenuitvoerlegging van maatregelen waarvan de “essentiële elementen”
voorafgaandelijk door de wetgever vastgesteld zijn.65
Bijgevolg moeten de ‘essentiële elementen’ van de verwerking van
```

### council-of-state-advice-74803-programme-act-2023 p-f42a146fc079ef5174cdaa99 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
persoonsgegevens in de wet zelf worden vastgelegd. In dat verband is de afdeling Wetgeving van
oordeel dat ongeacht de aard van de betrokken aangelegenheid, de volgende elementen in
beginsel ‘essentiële elementen’ uitmaken: 1°) de categorie van verwerkte gegevens; 2°) de
categorie van betrokken personen; 3°) de met de verwerking nagestreefde doelstelling; 4°) de
categorie van personen die toegang hebben tot de verwerkte gegevens; en 5°) de
maximumtermijn voor het bewaren van de gegevens.66
4.2. Vermits de categorie van betrokken personen als een essentieel element van de
verwerking van persoonsgegevens moet worden beschouwd, kan het uitbreiden van het personeel
toepassingsgebied van de regeling niet zonder meer worden gedelegeerd.
Afdeling 2 – Wijzigingen van het Wetboek van economisch recht
5. Bij deze afdeling zijn geen andere opmerkingen te maken dan aan de orde in de
algemene opmerking bij dit hoofdstuk.
Afdeling 3 – Inwerkingtreding en overgangsbepalingen
6. Bij deze afdeling zijn geen bijkomende opmerkingen te maken.
HOOFDSTUK 2 – MENTAAL WELZIJN OP HET WERK VOOR ZELFSTANDIGEN
Afdeling 1 – Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal
statuut der zelfstandigen
```

### council-of-state-advice-74803-programme-act-2023 p-461586df1deccabf0f24ccc9 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Artikel 80
7. Het ontworpen artikel 20, § 2bis/1, eerste lid, van het koninklijk besluit nr. 38
bepaalt dat een “aantal minimale diensten [dienen] te worden ingevuld” (“doivent être garantis”)
door de in paragraaf 1 bedoelde sociale verzekeringskassen en de in paragraaf 3 bedoelde
‡LW-CILXKAGAD-HEIADVT‡
65
Vaste rechtspraak van het Grondwettelijk Hof: zie inzonderheid GwH 18 maart 2010, nr. 29/2010, B.16.1;
GwH 20 februari 2020, nr. 27/2020, B.17.
66
Adv.RvS 68.936/AV van 7 april 2021 over een voorontwerp dat heeft geleid tot de wet van 14 augustus 2021
‘betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie’, opmerking 101 (Parl.St.
Kamer 2020-21, nr. 55-1951/001, 119). Zie ook GwH 10 maart 2022, nr. 33/2022, B.13.1; GwH 22 september 2022,
nr. 110/2022, B.11.2; GwH 16 februari 2023, nr. 26/2023, B.74.1; GwH 17 mei 2023, nr. 75/2023, B.55.2.1.
64/187 advies Raad van State/avis du Conseil d’État 74.803/1-2-3-4
Nationale Hulpkas. Enkel de diensten bedoeld onder het ontworpen artikel 20, § 2bis/1, tweede
lid, 1°, 4° en 5°, van het koninklijk besluit nr. 38 zijn verplicht “voor alle kassen”.
7.1. Gevraagd of daaruit volgt dat de diensten onder 2° en 3° wel door minstens één
aanbieder moeten worden ingericht, maar dat de sociale verzekeringskassen en de Nationale
Hulpkas onderling kunnen afspreken wie deze diensten uiteindelijk voor zijn rekening neemt,
stelde de gemachtigde:
```

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-581d76b9-3466-41bc-acbe-1a7546151bda)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-581d76b9-3466-41bc-acbe-1a7546151bda)

```text
Art. 15/1.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening
van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten
uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium
ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten
uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld
in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1,
derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en
diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap
verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
```

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-581d76b9-3466-41bc-acbe-1a7546151bda)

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

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-581d76b9-3466-41bc-acbe-1a7546151bda)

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

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-952817f3cc0f16228b7eb2d4 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 63.
<Opgeheven bij W 2025-12-08/05, art. 4, 003; Inwerkingtreding : 01-01-2026>
TITEL 4. - Ontwikkelingssamenwerking
ENIG HOOFDSTUK. - Wijziging van de programmawet van 20 december 2020 - Wijziging van de vereffeningsmodaliteiten voor de Belgische deelname aan de algemene en selectieve kapitaalsverhoging van de Internationale Bank voor Wederopbouw en Ontwikkeling
```

### programme-act-2023-12-22 p-23d186a4b7dc169a2794c7f9 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 64. Artikel 95 van de programmawet van 20 december 2020 wordt vervangen als volgt:
"Art. 95. Een bedrag van 103.205.655 (honderd en drie miljoen tweehonderdenvijfduizend zeshonderdvijfenvijftig) USD wordt verrekend ten laste van de vastleggingskredieten van de algemene uitgavenbegroting voor het begrotingsjaar 2020, sectie 14 - FOD Buitenlandse Zaken, Buitenlandse Handel en Ontwikkelingssamenwerking organisatieafdeling 54, activiteitenprogramma 33, basisallocatie 84.23.06.
Dit bedrag zal in 2020 worden vastgelegd en in 5 schijven uitbetaald gedurende de volgende begrotingsjaren:
2020: 20.641.131 USD
2021: 0
2022: 20.641.131 USD
2023: 20.641.131 USD
2024: 41.282.262 USD.".
TITEL 5. - Zelfstandigen
HOOFDSTUK 1. - Register en werkende vennoten en helpers en inhoudingsplicht voor zelfstandigen
Afdeling 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 65. In hoofdstuk II van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen wordt een artikel 15/1 ingevoegd, luidende:
"Art. 15/1. § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
2° opdrachtgever: eenieder die opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan, uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° sociale schulden:
- de opeisbare sociale bijdragen in hoofdsom en de aanhorigheden en administratieve geldboeten zoals bedoeld in dit besluit of in zijn uitvoeringsbesluit;
- de bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke zoals bedoeld in artikel 15, § 1, derde lid;
- de jaarlijkse forfaitaire bijdrage bedoeld in artikel 91 van de wet van 30 december 1992 houdende sociale en diverse bepalingen, de verhogingen bedoeld in artikel 93 van dezelfde wet, alsook de door de vennootschap verschuldigde aanhorigheden.
Worden niet beschouwd als sociale schulden in de zin van dit artikel:
- de bedragen bedoeld in het vorige lid, voor zover de som van deze bedragen niet meer bedraagt dan 558,55 euro. Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast;
- de bedragen bedoeld in het vorige lid, voor zover de betalingstermijn ervan nog niet vervallen is op het moment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2 nagaat of er sociale schulden zijn;
- de bedragen bedoeld in het vorige lid, voor zover zij het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;
- de bedragen bedoeld in het vorige lid, voor zover er in hoofde van de schuldenaar reeds een schuld bestaat zoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het bedrag bedoeld in 5°, verhogen tot maximaal 5.000 euro.
Het toepassingsgebied kan worden uitgebreid tot zelfstandigen die activiteiten uitoefenen in andere sectoren, na het advies te hebben ingewonnen van de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld. Het advies wordt gegeven binnen vier maanden nadat het verzoek werd gedaan door de minister bevoegd voor het sociaal statuut der zelfstandigen.
§ 2. Met het oog op het bestrijden van sociale fraude en een betere inning van de sociale zekerheidsbijdragen, beheert het Rijksinstituut voor de sociale verzekeringen der zelfstandigen een gegevensbank, waarin de in dit artikel bedoelde sociale schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en onderaannemers. Daartoe kan het Rijksinstituut een beroep doen op de gegevensbank betreffende de aangifte van werken bedoeld in artikel 30bis, § 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders teneinde de daarin beschikbare gegevens over de aangifte van werken te gebruiken om de aannemers en onderaannemers bedoeld in dit artikel te vatten.
```

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Deze gegevens worden maximaal vijf jaar bewaard in de gegevensbank.
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
§ 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt. De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2.
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan de in § 4 bedoelde verplichting, kan de opdrachtgever of aannemer aan de hand van de gegevens bedoeld in paragraaf 2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit artikel.
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen.
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.".
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2023-12-22 p-094699b71f8780533071e873 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 66. In artikel 17bis van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° een paragraaf 1ter wordt ingevoegd, luidende:
" § 1ter. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de vennootschap die de formaliteiten betreffende de werkend vennoot voorzien in artikel 23bis/1 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.
Zijn hoofdelijk gehouden tot de betaling van die administratieve geldboete, elke bestuurder of zaakvoerder van de vennootschap die de formaliteiten betreffende de werkend vennoot, waarvan sprake in het eerste lid, niet of niet correct heeft uitgevoerd";
2° een paragraaf 1quater wordt ingevoegd, luidende:
" § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in artikel 23bis.";
3° een paragraaf 1quinquies wordt ingevoegd, luidende:
" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.";
4° in paragraaf 2 wordt het eerste lid vervangen als volgt:
"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.";
5° een paragraaf 2/1 wordt ingevoegd, luidende:
" § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000 euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.".
```

### programme-act-2026 p-6d3df61857b34ccc5971cbf7 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Art. 141. Dit hoofdstuk treedt in werking op 1 juli 2026.
TITEL 8. - Zelfstandigen
HOOFDSTUK 1. - Wijzigingen van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen
```

### programme-act-2026 p-dc87e38539ba4a87762e31f5 (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 142. In artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° paragraaf 4 wordt vervangen als volgt:
" § 4. Wanneer het Rijksinstituut voor de sociale verzekeringen der zelfstandigen vaststelt dat een aannemer of onderaannemer sociale schulden heeft, wordt de aannemer of onderaannemer hiervan in kennis gesteld met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt.
De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving de sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de sociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het publiek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting.
Van zodra de aannemer of onderaannemer geen sociale schulden meer heeft, wordt deze niet langer als schuldenaar van sociale schulden aangeduid in de voor het publiek toegankelijke gegevensbank bedoeld in het vorige lid.";
2° in paragraaf 5 worden de woorden "de in § 4 bedoelde verplichting" vervangen door de woorden "de in § 6 bedoelde verplichting" en worden de woorden "de gegevens bedoeld in paragraaf 2" vervangen door de woorden "de gegevens bedoeld in paragraaf 4";
3° in paragraaf 6 worden de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2" vervangen door de woorden "voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 4".
```

### programme-act-2026 p-68630e150f3dac5bd771768c (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf, lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 143. In artikel 17ter van hetzelfde koninklijk besluit, laatst gewijzigd bij de programmawet van 22 december 2023, wordt tussen het vierde en het vijfde lid een lid ingevoegd, luidende:
"Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt, meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid, artikel 17bis, § 1bis of artikel 17bis, § 1ter.".
```

### rsvz-withholding p-3affbc604c201fc2c9a6870d (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Om welke activiteiten gaat het?
De inhoudingsplicht in het sociaal statuut van de zelfstandigen geldt in de bouw- en schoonmaaksector ("werken in onroerende staat"). Wegens praktische redenen werd een niet-exhaustieve lijst met 28 activiteiten opgesteld die onder het toepassingsgebied van het artikel 30bis, §1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders (bouw- en schoonmaaksectoren) vallen.
Het gaat om dezelfde activiteiten als deze die onder het toepassingsgebied van de inschrijvingsverplichting voor werkende vennoten en helpers bij de Kruispuntbank van Ondernemingen vallen.
Bekijk de lijst met de activiteiten die onder het toepassingsgebied vallen
```

### rsvz-withholding p-fc4f6ce8d1e9452c02bf26cd (cited by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Wat verstaat men onder sociale schulden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen?
De volgende bedragen worden beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De opeisbare sociale bijdragen als zelfstandige (in hoofdsom en de aanhorigheden) alsook de administratieve geldboeten wegens niet-naleving van de inschrijvingsverplichting van de werkende vennoten en helpers in de KBO en de niet-naleving van de inhoudingsplicht. De administratieve geldboeten voor laattijdige en fictieve aansluiting en de eventueel gemaakte kosten zullen worden opgenomen in een latere fase.
De bedragen verschuldigd in de hoedanigheid van hoofdelijke aansprakelijke (rechtspersonen zijn samen met hun vennoten of mandatarissen hoofdelijk gehouden tot de betaling van de bijdragen en administratieve geldboeten die laatstgenoemden verschuldigd zijn; dit geldt ook voor de zelfstandige, met betrekking tot de door zijn helper verschuldigde bijdragen en administratieve geldboeten).
De jaarlijkse forfaitaire bijdrage evenals de aanhorigheden die de vennootschap verschuldigd is.
Volgende bedragen worden niet beschouwd als sociale schulden voor de toepassing van de inhoudingsplicht in het sociaal statuut van de zelfstandigen:
De bedragen bedoeld hierboven voor zover de som van deze bedragen niet meer bedraagt dan een jaarlijks geïndexeerde drempelwaarde (vastgelegd op 2.647,00 euro voor het referentiejaar 2026). De invoering van de inhoudingsplicht zal gefaseerd verlopen in functie van het bedrag van de samengevoegde sociale schuld, te beginnen met de grootste samengevoegde sociale schulden.
De bedragen bedoeld hierboven waarvan de betalingstermijn nog niet vervallen is.
De bedragen bedoeld hierboven die het voorwerp uitmaken van een correct nageleefd afbetalingsplan bij het socialeverzekeringsfonds of bij de gerechtsdeurwaarder.
Opgelet! De sociale schulden blijven in principe verschuldigd en opeisbaar door je socialeverzekeringsfonds als hun vervaldag overschreden is, zelfs al zouden deze schulden niet in rekening gebracht worden in het kader van de inhoudingsplicht in het sociaal statuut van de zelfstandigen.
```

### rsvz-withholding p-afb09957dc88331aaa99ce81 (context by lk-3a1a1a63-7bd5-411f-be27-e567c85388bf)

```text
Ik ben opdrachtgever
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (context by lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### dpa-advice-2024-05-programme-act-withholding p-14ec21b06fe5f3fd655e0a8d (cited by lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
diensten die, betreffende bepaalde categorieën van ondernemingen, belast zijn met de
eenmalige inzameling en het actualiseren van de gegevens bedoeld in artikel III.18 van het
Wetboek van economisch recht (hierna: "koninklijk besluit beheerders-initiator") in die zin
moet worden gewijzigd dat het RSVZ wordt aangewezen als beheerder (als bedoeld in deze
norm) van de identificatiegegevens van de werkende vennoten en helpers.
25. Uit het bovenstaande volgt dat het RSVZ de verwerkingsverantwoordelijke is voor dit eerste
luik. In de hierboven uiteengezette context verzoekt de Autoriteit de aanvrager om het
voorontwerp voorspelbaarder te maken wat betreft de identiteit van de
verwerkingsverantwoordelijke en het voorontwerp aan te passen zodat het RSVZ
uitdrukkelijk als de verwerkingsverantwoordelijke wordt aangeduid.
Wat het tweede luik betreft
26. De Autoriteit merkt op dat noch het voorontwerp noch de voorbereidende werkzaamheden de
verwerkingsverantwoordelijke(n) op duidelijke wijze vaststellen. Bij e-mail van 1 december
2023 verklaarde de aanvrager dat de identiteit van de verwerkingsverantwoordelijke werd
vermeld in artikel 66 van het voorontwerp tot invoeging van een nieuw artikel 15/1 bij
koninklijk besluit nr. 38, dat bepaalt dat : «[...] het Rijksinstituut voor de sociale verzekeringen
der zelfstandigen een gegevensbank (beheert), waarin de in dit artikel bedoelde sociale
schulden worden opgenomen van de eveneens in dit artikel bedoelde aannemers en
onderaannemers»(§2).
27. De Autoriteit is van mening dat de aanvrager terecht het RSVZ aanwijst als
```

### dpa-advice-2024-05-programme-act-withholding p-f74c44234cc9d2c4ca5141a0 (cited by lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
verwerkingsverantwoordelijke. Maar, dit staat echter niet uitdrukkelijk in de wettekst. De
Autoriteit verzoekt de aanvrager dan ook het voorontwerp te wijzigen zodat expliciet
wordt vermeld dat het RSVZ de verwerkingsverantwoordeijke is.
28. Daarnaast merkt de Autoriteit op dat het RSVZ ook gegevens over opdrachtgevers zal moeten
verwerken om de in titel b hierboven genoemde doelen te bereiken. De uitvoering van de
inhoudingsplicht berust namelijk op het toezicht op de naleving van deze verplichting en de
mogelijkheid voor het RSVZ om een administratieve boete op te leggen aan opdrachtgevers
die deze verplichting niet nakomen. Omdat een dergelijke verplichte verwerking momenteel
niet bestaat, creëert het voorontwerp een nieuwe verwerking door te voorzien in de controle
en sanctionering van opdrachtgevers. In het voorontwerp wordt niet duidelijk aangegeven dat
Advies 05/2024 - 11/27
het RSVZ in deze situatie ook de verwerkingsverantwoordelijke zal zijn. De Autoriteit verzoekt
de aanvrager dan ook het voorontwerp te wijzigen zodat expliciet wordt vermeld dat
het RSVZ de verwerkingsverantwoordeijke is.
d. De categorieën gegevens die nodig zijn om de doeleinden te bereiken en de
categorieën betrokkenen van wie de gegevens worden verwerkt
Wat betreft het eerste luik
29. De artikelen 70 en 71 van het voorontwerp bepalen dat de gegevens die vennootschappen (in
het geval van werkende vennoten) en zelfstandigen (in het geval van helpers) aan de KBO
moeten doorgeven, de volgende zijn: de identificatiegegevens van de werkende vennoot /
```

### dpa-advice-2024-05-programme-act-withholding p-a63a94b85a4fd3b9b39b2dc2 (context by lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
van de helper, d.w.z. de naam, voornaam, rijksregisternummer of bisnummer van de
werkende vennoot / van de helper, evenals de begin- en einddatum van zijn activiteit als
werkende vennoot/helper in de vennootschap. De Autoriteit merkt op dat het voorontwerp
definities geeft voor de begrippen "werkende vennoot" 14 en "helper"15 die specifiek zijn voor
de tenuitvoerlegging van de nagestreefde doelstellingen.
30. In dit verband herinnert de Autoriteit eraan dat het rijksregisternummer uitsluitend mag
worden gebruikt onder de voorwaarden vastgelegd in artikel 8 van de wet van 8 augustus
1983 tot regeling van een Rijksregister van de natuurlijke personen. Het rijksregisternummer
mag in principe enkel worden gebruikt voor zover de betrokken instantie(s) over de vereiste
machtiging beschik(t)(ken) krachtens de wet van 8 augustus 1983 tot regeling van een
Rijksregister van de natuurlijke personen (artikel 8, § 1) 16. Overeenkomstig deze bepaling is
er geen machtiging vereist om het rijksregisternummer te gebruiken wanneer in dit gebruik
uitdrukkelijk is voorzien door of krachtens een wet, een decreet of een ordonnantie. In de
overige gevallen wordt de machtiging om het rijksregisternummer te gebruiken door de
minister van Binnenlandse Zaken toegekend, onder de voorwaarden bepaald in de artikelen 5
en 8 van de wet van 8 augustus 1983.
14
Zie artikel 70 van het voorontwerp dat een nieuw artikel 23bis/1 van het Koninklijk Besluit nr. 38 voorstelt.
15
Zie artikel 71 van het voorontwerp dat een nieuw artikel 23bis/2 van het Koninklijk Besluit nr. 38 voorstelt.
```

### dpa-advice-2024-05-programme-act-withholding p-f278c9966f292b5c90a2b93c (context by lk-61c5a639-3a72-4ed2-9449-4723255d8915)

```text
persoonsgegevens na te gaan wie in feite het doel van de verwerking nastreeft en controle
heeft over de verwerking.
Wat betreft het eerste luik
24. De Autoriteit merkt op dat noch het voorontwerp noch de voorbereidende werkzaamheden de
verwerkingsverantwoordelijke(n) op duidelijke wijze vaststellen. Gevraagd naar de identiteit
van de verwerkingsverantwoordelijke, verduidelijkte de aanvrager bij e-mail van 1 december
13
Zowel de Groep 29 – voorganger van de EDPB – als het Europees Comité voor gegevensbescherming hebben benadrukt dat
het concept verwerkingsverantwoordelijke vanuit een feitelijk perspectief moet worden benaderd. Zie: Groep 29, Advies 1/2010
over de begrippen "verantwoordelijke voor de verwerking" en "verwerker", 16 februari 2010, blz. 9
(https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2010/wp169_en.pdf) en
Gegevensbeschermingsautoriteit, Overzicht van de begrippen verwerkingsverantwoordelijke/verwerker in het licht van de
Verordening (EU) nr. 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van
natuurlijke personen in verband met de verwerking van persoonsgegevens (AVG) en enkele specifieke toepassingen voor vrije
beroepen zoals advocaten, blz.1
(https://www.gegevensbeschermingsautoriteit.be/sites/privacycommission/files/documents/Begrippen_VW_OA.pdf ).
Advies 05/2024 - 10/27
2023 dat het RSVZ als vererkingsverantwoordelijke moet worden beschouwd en dat dit kan
worden afgeleid uit de voorbereidende werkzaamheden, waarin wordt gesuggereerd dat het
koninklijk besluit van 26 juni 2003 houdende aanwijzing van de overheden, administraties en
```

### rsvz-index-royal-decree-2025-11-25 p-36536957895e4e7b599e5155 (context by lk-581d76b9-3466-41bc-acbe-1a7546151bda, lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Tekst
```

### rsvz-index-royal-decree-2025-11-25 p-81cb17e8ca081ab0a73e28b2 (cited by lk-581d76b9-3466-41bc-acbe-1a7546151bda, lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Artikel 1. Met het oog op de berekening van de bijdragen verschuldigd voor het jaar 2026:
1° wordt de breuk bedoeld in artikel 11, § 3, derde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, vervangen bij de wet van 22 november 2013, vastgesteld op 676,50/630,85;
2° wordt de breuk bedoeld in artikel 14, § 1, van hetzelfde besluit, gewijzigd bij de wetten van 30 maart 1994, 21 december 2007, 22 november 2013 en 12 juli 2022, vastgesteld op 676,50/142,75.
```

### rsvz-index-royal-decree-2025-11-25 p-cb7f929800f8beb7018a62ca (cited by lk-581d76b9-3466-41bc-acbe-1a7546151bda, lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 2. Dit koninklijk besluit treedt in werking op 1 januari 2026.
```

### dlpa-withholding-self-employed-2026-10-01 p-a1c29d4f3fec3af9eb3cc400 (context by lk-581d76b9-3466-41bc-acbe-1a7546151bda)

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

### dlpa-withholding-self-employed-2026-10-01 p-234261845802ecc2b5a7d0f5 (cited by lk-581d76b9-3466-41bc-acbe-1a7546151bda)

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

### dlpa-withholding-self-employed-2026-10-01 p-7c1d5dff22339172a4742dfb (context by lk-581d76b9-3466-41bc-acbe-1a7546151bda)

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

### rsvz-index-royal-decree-2025-11-25 p-0efdaa1f225394d0a34901c7 (context by lk-581d76b9-3466-41bc-acbe-1a7546151bda)

```text
Art. 3. De minister bevoegd voor Sociale Zaken en de minister bevoegd voor Zelfstandigen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### royal-decree-38-1967 p-1021c54531de4522bf34e157 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 17ter.[1 De administratieve geldboete waarvan sprake in het vorige artikel wordt opgelegd door de houder
van de managementfunctie van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, bedoeld in
```

### royal-decree-38-1967 p-18a048a20d4381df95883dd1 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
artikel 21, § 5, belast met het dagelijks beheer van het Rijksinstituut, of daartoe door hem aangewezen
ambtenaren van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen.
De beslissing wordt genomen nadat de betrokkene de mogelijkheid geboden werd zijn verweermiddelen naar
voren te brengen. [3 Deze verweermiddelen moeten worden ingediend binnen een termijn van dertig dagen vanaf
de datum van de kennisgeving beoogd in het vierde lid.]3
Deze beslissing vermeldt het bedrag van de geldboete en is met redenen omkleed. Deze beslissing wordt bij
een ter post aangetekend schrijven meegedeeld aan de betrokken zelfstandige [5 of, in geval van een sanctie
bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap]5. Deze mededeling
bevat eveneens een afschrift van de stukken die de toepassing van de administratieve geldboete staven,
alsmede een verzoek tot betaling van de administratieve geldboete.
[5 De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren
uiterlijk binnen een termijn van twaalf maanden na:
- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel
17bis, § 1, 1° ;
- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat
betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;
- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of
1quinquies.]5
[6 Indien de betrokkene noch in België, noch in het buitenland een gekende woonplaats of verblijfplaats heeft, of
indien de vennootschap geen gekend adres heeft, kan de kennisgeving van de mogelijkheid tot het opleggen van
```

### royal-decree-38-1967 p-a6871f1e056673b13f961a38 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
de administratieve geldboete en de beslissing tot het opleggen van een administratieve geldboete met een
aangetekende zending of elk ander middel dat de datum en de verzekerde aflevering van de zending waarborgt,
meegedeeld worden aan de hoofdelijk aansprakelijke bedoeld in, naargelang het geval, artikel 15, § 1, derde lid,
```

### royal-decree-38-1967 p-c86bfa37bb258569bb146e84 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
artikel 17bis, § 1bis of artikel 17bis, § 1ter.]6
De erkende sociale verzekeringskassen voor zelfstandigen worden belast met de inning en de invordering van
de administratieve geldboete.
[5 In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene
fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de
vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse
bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de
zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt,
of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de
opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete
betekend wordt, of het laatst aangesloten was, bevoegd.]5
[2 In de gevallen bedoeld in het artikel 17bis, § 1bis, [3 wordt het bedrag van de ten onrechte betaalde bijdragen
door het betrokken fonds aangewend, na aftrek van de bedragen bijkomend ontvangen]3 voor beheerskosten,
voor de betaling van de boete die door de betrokken persoon verschuldigd is.]2
```

### royal-decree-38-1967 p-c9843e905de211d1e55aaaf6 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
[4 Vanaf de datum waarop het fonds een administratieve geldboete vordert, wordt elke daaropvolgende
betaling, in afwijking van de artikelen 1253 en 1256 van het Burgerlijk Wetboek, prioritair door het betrokken
fonds aangewend voor de betaling van die administratieve geldboete.]4
Voor wat betreft de inning en de invordering ervan worden deze administratieve geldboeten gelijkgesteld met
verschuldigde sociale bijdragen.]1
----------
Pagina 19 van 38 Copyright Belgisch S taatsblad 09-06-2026
(1)<Ingevoegd bij W 2009-12-23/04, art. 88, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2012-12-27/06, art. 43, 057; Inwerkingtreding : 10-01-2013>
(3)<W 2015-12-16/28, art. 5, 067; Inwerkingtreding : 18-01-2016>
(4)<W 2016-07-01/01, art. 15, 069; Inwerkingtreding : 01-07-2016. Temporeel toepassingsgebied en
overgangsbepalingen: art. 18 >
(5)<W 2023-12-22/06, art. 67, 098; Inwerkingtreding : 01-07-2024>
(6)<W 2026-05-30/01, art. 143, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-6f73017ee65383cf65a7c6d6 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 17quater.[1 De zelfstandige [2 of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies,
desgevallend de betrokken vennootschap]2 die de beslissing, waarbij de administratieve geldboete wordt
opgelegd, betwist, kan op straffe van verval binnen een termijn van twee maanden vanaf de kennisgeving van de
beslissing, bij wege van een verzoekschrift beroep instellen bij de arbeidsrechtbank. Dit beroep schorst de
uitvoering van de beslissing waarbij de administratieve geldboete wordt opgelegd.
De bepaling van het eerste lid wordt vermeld in de beslissing waarbij de administratieve geldboete wordt
opgelegd.]1
----------
(1)<Ingevoegd bij W 2009-12-23/04, art. 89, 054; Inwerkingtreding : 01-04-2010>
(2)<W 2023-12-22/06, art. 68, 098; Inwerkingtreding : 01-07-2024>
```

### programme-act-2026 p-318680cd8e87937aa97864ab (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
Art. 144. In artikel 23bis/3 van hetzelfde koninklijk besluit, ingevoegd bij de programmawet van 22 december 2023, worden de volgende wijzigingen aangebracht:
1° in het tweede lid worden de woorden "van dit artikel" vervangen door de woorden "van de gegevensverwerking";
2° het artikel wordt aangevuld met een lid, luidende:
"Indien de vennootschap of de zelfstandige de verplichting tot mededeling van de gegevens met betrekking tot de werkende vennoten of helpers, bedoeld in de artikelen 23bis/1 en 23bis/2, niet heeft vervuld, is het Rijksinstituut gemachtigd om zelf over te gaan tot de inschrijving en de bijwerking van deze gegevens in de Kruispuntbank van Ondernemingen.".
HOOFDSTUK 2. - Wijzigingen van de programmawet van 27 december 2004
```

### royal-decree-38-1967 p-4c6c87b18309417acc0e3a2c (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
[5 § 1quater. Loopt een administratieve geldboete van 500 tot 4.000 euro op per vastgestelde inbreuk, de
zelfstandige die de formaliteiten betreffende de helper voorzien in artikel 23bis/2 niet of niet correct heeft vervuld
binnen de in hetzelfde artikel bepaalde termijnen en wanneer deze inbreuk vastgesteld is door een bevoegde
ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen of door een persoon bedoeld in
```

### royal-decree-38-1967 p-480d18105e50960318975559 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
artikel 23bis.]5
[5 § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op
per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of
aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is
door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag
van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar
aangepast.]5
```

### royal-decree-38-1967 p-072f5b1e24ca60449d04edec (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
§ 2. [5 De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een
administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in §
1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.]5
In geval van beroep tegen de beslissing van de bevoegde ambtenaar kunnen de arbeidsgerechten, wanneer
verzachtende omstandigheden aanwezig zijn, het bedrag van een opgelegde administratieve geldboete onder het
in het artikel 17bis vermelde minimumbedrag verminderen, zonder dat de geldboete lager mag zijn dan 40 pct.
van het minimum van het in artikel 17bis bepaalde bedrag.
In dezelfde beslissing waarin hij een administratieve geldboete oplegt, kan de bevoegde ambtenaar geheel of
gedeeltelijk uitstel van de tenuitvoerlegging van de betaling van die geldboete toekennen.
Het uitstel is enkel mogelijk indien de bevoegde ambtenaar in de referteperiode geen andere administratieve
geldboete heeft opgelegd aan de betrokkene.
De referteperiode is de periode van [4 vijf jaar]4 voorafgaand aan de datum waarop de inbreuk gepleegd wordt
die achteraf aanleiding geeft tot de beslissing tot oplegging van een administratieve geldboete waarin de
bevoegde ambtenaar het uitstel toekent.
Het uitstel geldt voor een proefperiode van [4 vijf jaar]4. De proefperiode gaat in vanaf de datum van
kennisgeving van de beslissing tot oplegging van de administratieve geldboete.
Het uitstel wordt van rechtswege herroepen wanneer een nieuwe inbreuk wordt gepleegd binnen de
proefperiode en deze nieuwe inbreuk leidt tot een beslissing tot de oplegging van een nieuwe administratieve
geldboete.
Het uitstel wordt herroepen in dezelfde beslissing waarin een administratieve geldboete wordt opgelegd voor
```

### royal-decree-38-1967 p-2f2ee966dc507a7bc4fe10a6 (cited by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
de nieuwe inbreuk gepleegd gedurende de proefperiode.
De administratieve geldboete waarvan de betaling uitvoerbaar wordt door de herroeping van het uitstel, wordt
zonder beperking samengevoegd met deze die wordt opgelegd voor de nieuwe inbreuk.
In geval van beroep tegen de beslissing van de bevoegde ambtenaar hebben de arbeidsgerechten dezelfde
bevoegdheden als deze ambtenaar wat betreft het uitstel. Alle voornoemde nadere regels betreffende het uitstel
zijn van toepassing.
[5 § 2/1. Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging
van de administratieve geldboete bedoeld in § 1, kan een administratieve geldboete van 1.000 tot 4.000 euro
worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1bis, kan een administratieve geldboete van het dubbele van het bedrag
bedoeld in § 1bis worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in de §§ 1ter en 1quater, kan een administratieve geldboete van 1000 tot 8000
euro worden opgelegd.
Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de
administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het
bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.]5
Pagina 18 van 38 Copyright Belgisch S taatsblad 09-06-2026
```

### royal-decree-38-1967 p-0f8b25bafad149baef83f111 (context by lk-9c6785f7-e02f-4dd5-b9c0-fba3340524d0)

```text
§ 3. Voor de toepassing van § 1, 3°, bepaalt de Koning wat dient te worden verstaan onder " vaststelling van
een geval van fiscale fraude ".
```

### rsz-checkinatwork-who-registers p-6154398cd81386848247801c (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Buitenlandse aannemers
Als buitenlandse aannemer kunt u zelf aanwezigheidsregistraties doen door de QR-codes van Limosa1-documenten te scannen via de mobiele onlinedienst. U heeft daarvoor geen beveiligde toegang tot het portaal nodig.
Om de onlinedienst Checkinatwork te gebruiken en aanwezigheden te registreren, raadplegen en annuleren, kunt u via een speciale procedure een beveiligde toegang tot het portaal van de Belgische sociale zekerheid aanvragen. Dat doet u via dit aanvraagformulier .pdf - Nieuw venster.
Om het formulier in te vullen, heeft u de volgende gegevens nodig:
een Belgisch ondernemingsnummer (KBO-nummer);
een hoofdtoegangsbeheerder van de eigen onderneming. Deze hoofdtoegangsbeheerder heeft een Belgisch rijksregisternummer of een bisnummer nodig.
Als u niet beschikt over deze identificatienummers, wordt u tijdens het invullen van het formulier doorverwezen naar de onlinediensten (Aangifte van Werken en Limosa) waarmee u ze kunt krijgen.
Binnen de twee weken na uw aanvraag ontvangt u de toegangen voor de Hoofdtoegangsbeheerder per post. Meer informatie vindt u op de Limosawebsite Nieuw venster.
```

### rsz-checkinatwork-who-registers p-eaf117bae389eaad25c77925 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Aanwezigheidsregistraties voor schoonmaak- en onderhoudsactiviteiten
Iedereen die schoonmaak- of onderhoudswerkzaamheden uitvoert op een werkplek (Belgische en buitenlandse werknemers, zelfstandigen, zelfstandige helpers, uitzendkrachten, ...) in het kader van een contract dat valt onder een aangifte van werken, moet zijn aanwezigheid IN en UIT registreren in de CIaO-toepassing.
Schoonmaakactiviteiten vallen dus niet meer onder de IN-aanwezigheidsregistratie die specifiek is voor de CAW-toepassing.
Meer informatie over de IN en OUT aanwezigheidsregistratie vindt u op onze portaalsite voor ondernemingen en burgers.
```

### rsz-checkinatwork-who-registers p-f6de65862102a389aaa66c25 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Checkinatwork
```

### rsz-ciao-employer-page p-4d616d226fa12353566d1ab2 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wettelijke basis
De wettelijke basis van de aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten, en de levering van stortklaar beton vindt u in afdeling 4 van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van het werk.
```

### rsz-ciao-employer-page p-6022d6527defab1c947d7bf2 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Aanwezigheidsregistratie voor schoonmaakactiviteiten
Sinds 1 september 2024 is de registratie van het begin en het einde van de activiteiten en rustpauzes verplicht voor elke persoon die bepaalde schoonmaakactiviteiten uitvoert.
Het gaat enkel om ‘activiteiten die als doel hebben een onroerend goed schoon te maken voor rekening van een derde partij’ en waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan een bepaald drempelbedrag, namelijk:
30.000 euro zonder onderaannemer,
5.000 euro met 1 onderaannemer,
geen drempelbedrag voor 2 of meer onderaannemers.
De aanwezigheidsregistratie is dus verplicht wanneer een ketenaangifte in Aangifte van werken vereist is.
De registratie ‘in’ moet worden gedaan wanneer de persoon die het werk uitvoert het werk begint. De registratie ‘out’ moet gebeuren aan het einde van de activiteit. Ook rustpauzes moeten geregistreerd worden.
```

### rsz-ciao-employer-page p-6dfa727febf574a53032dc63 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor schoonmakers .pdf - Nieuw venster
Poster 1 voor de werkplaats – schoonmaak .pdf - Nieuw venster
Poster 2 voor de werkplaats – schoonmaak .pdf - Nieuw venster
```

### rsz-ciao-employer-page p-bf2d5860fa9e4739d2bb0668 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Wettelijke basis
De wettelijke basis voor de aanwezigheidsregistratie in de schoonmaaksector vindt u in de Programmawet 26/12/2022, titel 4, hoofdstuk 1, art. 22 tot 48, en hoofdstuk 2, art. 49 (§9 art. 30 bis van de wet van 27/06/69).
In onderstaande tabel vindt u het overzicht van het toepassingsgebied.
```

### rsz-ciao-employer-page p-fe9d97a5a9be092557970fc6 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Regelmatige en klassieke schoonmaak
Schoonmaak- of onderhoudsdienst Beschrijving CIaO van toepassing (volgens de drempelwaarden)
1. Bouwwerkzaamheden Reinigen voor of na renovatiewerkzaamheden. ja
2. Conventionele schoonmaak van professionele gebouwen en gemeenschappelijke ruimten. Schoonmaken van gebouwen (bijv. kantoren) en gemeenschappelijke ruimtes in particuliere woningen, zoals hallen, trappen, liften, parkeergarages, zwembaden, enz. ja
3. Dienstencheques Schoonmaakwerken waarbij werknemers worden ingezet via het dienstenchequesysteem, bv. bij particulieren. nee
4. Eigen personeel Een locatie zoals de eigen gebouwen schoonmaken met eigen personeel (bijv. een schoonmaakploeg van de school). nee
5. Privédoeleinden Schoonmaakdiensten voor particulieren (met uitzondering van dienstencheques). ja
6. Ruiten Binnen- en buitenkant van glas, muren en erkerramen, op de vloer en boven de grond. ja
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### programme-act-2022-12-26 p-6c7148898fa1096b613572df (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 25. � 1. Het registratiesysteem bedoeld in artikel 24, � 1, eerste lid, 1�, en de registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�, geven de volgende gegevens weer:
1� de identificatiegegevens van de natuurlijke persoon;
2� al naargelang het geval, het adres of de geografische omschrijving van de arbeidsplaats;
3� de hoedanigheid waarin een natuurlijke persoon zich bevindt op de arbeidsplaats;
4� de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5� wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt verricht;
6� het tijdstip van de registratie van aankomst op de arbeidsplaats en dat van vertrek van de arbeidsplaats evenals rustpauzes.
� 2. De gegevens, bedoeld in � 1, zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6�, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
� 3. Na advies van de Gegevensbeschermingsautoriteit, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid:
1� de eigenschappen van het registratiesysteem;
2� de nadere regels betreffende het bijhouden van het registratiesysteem;
3� de inlichtingen die het registratiesysteem moet bevatten betreffende de op te nemen gegevens;
4� de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5� de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6� welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.
Onderafdeling 2. - Verwerkingsverantwoordelijke
```

### cleaning-attendance-royal-decree-2024 p-971fc297d1ed247a2000ce8d (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 12. Elke in artikel 23, 1°, g), 2° en 3°, van de programmawet van 26 december 2022 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 5, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 5, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 5, 3° bedoelde middel.
HOOFDSTUK V. - Slotbepalingen
```

### cleaning-attendance-royal-decree-2024 p-1f28e9376a85a3ca085e3fd0 (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 13. Dit besluit treedt in werking op 1 september 2024.
```

### cleaning-attendance-royal-decree-2024 p-287fe3173ff59e845a0b5e40 (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87)

```text
Art. 14. De minister bevoegd voor Werk, de minister bevoegd voor Sociale zaken, de minister bevoegd voor Middenstand, Zelfstandigen en K.M.O.'s, zijn, ieder wat hen betreft, belast met de uitvoering van dit besluit.(1) Verwijzingen naar het Belgisch Staatsblad
Programmawet van 26 december 2022, Belgisch Staatsblad 30 december 2022
```

### programme-act-2022-12-26 p-63bfc0831ceebbe3c3c790cf (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 46. Artikel 169 � 1, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
" � 1. De documenten, controlemiddelen, systemen van tijdsopvolging, registers, bedoeld bij de artikelen 162 tot 165, en de gegevensbank bedoeld in artikel 24, � 2, van de programmawet van 26 december 2022, worden voor de toepassing van deze afdeling, gelijkgesteld met het document, bedoeld in artikel 160.".
Afdeling 7. - Slotbepaling en inwerkingtreding
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (cited by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (context by lk-e31ab330-eea3-48e1-ab4d-8fdac69a6a87, lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### rsz-ciao-who p-14bea87936127c0c5b783a42 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Inhoud
Werkgevers
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Buitenlandse ondernemingen, zelfstandigen en werknemers
```

### rsz-ciao-who p-f4204a25ab33f47b40264dd8 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Werkgevers
Als werkgever, aannemer of onderneming die een contract heeft met een opdrachtgever, moet u ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers correct geregistreerd zijn. U moet:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats
uw personeel informeren over de registratieprocedure. Uw medewerkers vinden meer informatie over de registratie onder Check in and out at work op het portaal Burger van de sociale zekerheid.
Zelf gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
```

### rsz-ciao-who p-487602b358727ca124d4c4dc (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Fouten in de registratie melden
Neem binnen de 30 dagen na de registratiedatum contact op met de RSZ om wijzigingen aan registraties van uw eigen personeel aan te vragen. U moet daarbij ook de nodige bewijsstukken leveren.
```

### workinginbelgium-check-in-and-out-at-work p-fcc6baffc68bf812b21c946c (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wat moet er precies geregistreerd worden?
Iedereen die bepaalde werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton uitvoert, zal de eigen aankomst op en het vertrek van de werkplaats moeten registreren.
Er zijn twee soorten registraties: in en out. De registratie ‘in’ gebeurt wanneer de persoon die het werk uitvoert op de werkplaats aankomt. De registratie ‘out’ gebeurt wanneer de persoon die het werk uitvoert de werkplaats verlaat.
```

### workinginbelgium-check-in-and-out-at-work p-97a1cba0740e7e32089681ac (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wie is verantwoordelijk voor de registratie in Check in and out at work?
De verantwoordelijkheid voor de registratie ligt zowel bij de onderneming die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. Als werkgever kunt u de registratie niet op voorhand doen.
```

### workinginbelgium-check-in-and-out-at-work p-e07971dba20d4822bfd7ac02 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Werkgevers
Als werkgever, aannemer of onderneming dat een contract heeft met een opdrachtgever gebruikt u de onlinedienst Check in and out at work om de registraties van uw personeel te raadplegen.
U moet ervoor zorgen dat uw werknemers, onderaannemers en werknemers van onderaannemers geregistreerd zijn. Daarvoor moet u:
een registratiesysteem ter beschikking stellen van de onderaannemers op wie u beroep doet, of met wederzijdse instemming overeenkomen dat de aannemer en eventuele onderaannemers een alternatieve registratiewijze toepassen,
ervoor zorgen dat gegevens voor uw onderneming effectief en correct geregistreerd worden en doorgestuurd worden naar de gegevensbank,
uw werknemers een registratiemiddel bezorgen dat compatibel is met het registratieapparaat op de arbeidsplaats, en
uw personeel informeren over de registratieprocedure.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### rsz-ciao-employer-page p-0641e6d451465f0caf204963 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Wat houdt de registratie in Check in and out at work precies in?
De verantwoordelijkheid voor de registratie ligt zowel bij u als ondernemer die iemand aan het werk zet, als bij de persoon die het werk uitvoert.
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs registreren zelf hun aanwezigheid op de werkplek, onmiddellijk en ter plaatse. De registratie kan niet op voorhand gebeuren.
Er zijn twee soorten registraties: in en out. Het moment waarop de registraties precies moeten gebeuren, zal afhangen van het werk dat wordt uitgevoerd.
```

### rsz-ciao-employer-page p-1bf8629313e90e92cfb2937d (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Vanaf 1 april 2027 wordt deze verplichte aanwezigheidsregistratie uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton, voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag, exclusief btw, gelijk is aan of hoger is dan 500.000 euro.
Er zal een ‘in’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert op de werkplaats aankomt. Er zal een ‘out’ moeten geregistreerd worden wanneer de persoon die het werk uitvoert de werkplaats verlaat. Rustpauzes moeten niet geregistreerd worden.
```

### rsz-ciao-who p-1a5c618601d342f94901b74c (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten en stagiairs
Werknemers, zelfstandigen, uitzendkrachten, jobstudenten, en stagiairs gebruiken Check in and out at work om:
zichzelf onmiddellijk en ter plaatse te registreren, en
hun eigen registraties te raadplegen.
Zelfstandigen die beroep doen op onderaannemers zijn gebonden aan dezelfde regels als werkgevers.
Organisaties die gebruik maken van een uitzendkracht moeten het registratiemiddel ter beschikking stellen aan die uitzendkracht, en/of de registratiemethode contractueel vastleggen.
```

### chamber-doc-56-1378-001-programme-act-bill p-0eec6baacefd0a3f7f8bf0aa (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 118 Art. 118
Dit artikel verduidelijkt het principe dat de gegevens Cet article clarifie le principe selon lequel les données
van de aanwezigheidsregistratie onmiddellijk moeten de présence doivent être immédiatement transmises à
worden doorgestuurd naar de gegevensbank. De (on- la base de données. Le (sous) entrepreneur prend les
der)aannemer dient de nodige maatregelen te nemen mesures nécessaires à ce que chaque personne puisse
opdat elke persoon die in zijn opdracht de arbeidsplaats s’enregistrer avant de pénétrer ou de quitter, pour son
betreedt en verlaat zich kan registreren. compte, sur le chantier temporaire ou mobile.
```

### chamber-doc-56-1378-001-programme-act-bill p-cc1ac5656cb7c8a297212a25 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 119 Art. 119
Overeenkomstig artikel 31sexies Welzijnswet moet elke Conformément à l’article 31sexies de la loi sur le
natuurlijke persoon die zich aanbiedt op een tijdelijke of bien-être des travailleurs, toute personne physique qui
mobiele bouwplaats onmiddellijk zijn aanwezigheid op se présente sur un chantier temporaire ou mobile doit
de bouwplaats registreren. Deze bepaling wordt aange- immédiatement enregistrer sa présence sur le chantier.
past vanwege de uitbreiding tot de verplichte registratie Cette disposition est modifiée en raison de l’extension
bij het verlaten van de bouwplaats (check-OUT) en het de l’enregistrement obligatoire au départ du chantier
afschaffen van de anticipatieve registratiemogelijkheid. (check-OUT) et de la suppression de la possibilité
Voortaan moeten betrokkenen hun aanwezigheid op de d’enregistrement anticipé. Désormais, les personnes
bouwplaats bij elke aankomst en bij elk vertrek in real concernées doivent enregistrer leur présence sur le
time registreren. Om die manier kan op elk ogenblik de chantier en temps réel à chaque arrivée et à chaque
reële aanwezigheid van de betrokken personen geverifi- départ. De cette manière, la présence réelle des per-
eerd worden. Hiertoe wordt in paragraaf 1 gepreciseerd sonnes concernées peut être vérifiée à tout moment. À
dat de registratie bij elke aankomst en vertrek dient te cette fin, le paragraphe 1er précise que l’enregistrement
gebeuren. Verder wordt de mogelijkheid tot registratie doit se faire à chaque arrivée et à chaque départ. En
vanop een andere plaats dan de werf, voorzien bij outre, la possibilité d’enregistrement à un autre endroit
paragraaf 3, opgeheven. De werkgever moet ervoor que le chantier, prévu au paragraphe 3, est supprimée.
zorgen dat zijn werknemer zich kan registreren. De L’employeur doit veiller à ce que son travailleur puisse
werknemer zelf is verantwoordelijk voor de registratie s’enregistrer. Le travailleur est lui-même responsable
van zijn aanwezigheid op de arbeidsplaats met behulp de l’enregistrement de sa présence sur le lieu de travail
```

### chamber-doc-56-1378-001-programme-act-bill p-976cc57040869f2d6e6edf55 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
van de door de werkgever verstrekte middelen zoals een à l’aide des moyens fournis par l’employeur, tels qu’un
QR-code of een andere methode. Als de werkgever aan code QR ou une autre méthode. Si l’employeur a rempli
zijn verplichtingen heeft voldaan, is hij niet verantwoor- ses obligations, il n’est pas responsable des oublis, des
delijk voor vergetelheden, fouten, of weigering van de erreurs ou du refus de l’employé de s’enregistrer. Il n’est
werknemer om zich te registreren. Het is niet voorzien pas prévu que l’employeur doive fournir un smartphone
dat de werkgever zijn werknemers een smartphone moet à ses travailleurs afin de garantir les enregistrements
verstrekken om te zorgen voor de nodige registraties. nécessaires.
```

### chamber-doc-56-1378-001-programme-act-bill p-fd595d3102647f417149f456 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 120 Art. 120
Deze bepaling betreft een terminologische correc- Cette disposition concerne une correction termino-
tie van de verwijzing naar de beraadslaging van het logique de la référence à la délibération du Comité de
Informatieveiligheidscomité (IVC). sécurité de l’information (CSI).
```

### chamber-doc-56-1378-001-programme-act-bill p-57fe24a02968b59a674e9171 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 117 Art. 117
De aanwezigheidsregistratie op de werf dient in real L’enregistrement des présences sur le chantier doit se
time ter plaatse te gebeuren. De registratie kan niet lan- faire en temps réel sur place. L’inscription ne peut plus
ger vanop een andere plaats gebeuren. Artikel 31quater, se faire à partir d’un autre lieu. L’article 31quater, § 2,
```

### chamber-doc-56-1378-001-programme-act-bill p-b44acee27e44d941da2e6c1a (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
§ 2, eerste en tweede lid, van de Welzijnswet wordt in alinéas, 1er et 2, de la loi sur le bien-être des travailleurs
die zin aangepast. De registratie kan niet langer vooraf est adapté en ce sens. L’enregistrement ne peut plus
door de werkgever worden gedaan in de plaats van de être effectué à l’avance par l’employeur à la place du
werknemer. De werknemer zelf is verantwoordelijk voor travailleur. Le travailleur est lui-même responsable de
het registreren van zijn aanwezigheid op de arbeidsplaats, l’enregistrement de sa présence sur le lieu de travail, au
op het moment van de activiteit. De registratie moet moment de l’activité. L’enregistrement doit être effectué
worden uitgevoerd door de werknemer zelf. par le travailleur lui-même.
De aanduiding van de actoren verantwoordelijk voor La désignation des acteurs responsables de la livrai-
de levering, de plaatsing en de goede werking van het son, de l’installation et du bon fonctionnement de l’appa-
registratieapparaat op de bouwplaats blijft onveranderd. reil d’enregistrement sur le chantier reste inchangée.
De bestaande bewoordingen van de wet zijn techno- Les termes actuels de la loi sont neutres sur le plan
logieneutraal en geschikt voor toekomstige technolo- technologique et appropriés aux technologies futures.
gieën. Zo kan de registratie bv. klassiek gebeuren via Ainsi, l’enregistrement peut par exemple se faire de
een badgesysteem waarvoor de aannemer-werkgever manière classique via un système de badges, pour
dan ook een badge ter beschikking moet stellen aan lequel l’entrepreneur-employeur doit alors mettre un
zijn werknemer of de zelfstandige die in zijn opdracht badge à la disposition de son employé ou du travailleur
de arbeidsplaats betreedt maar de registratie kan even indépendant qui accède au lieu de travail pour son
goed gebeuren door een QR-code. compte, mais l’enregistrement peut tout aussi bien se
faire via un code QR.
Ook de sancties voor de werkgever, zijn aangestelde of Les sanctions pour l’employeur, son préposé ou son
```

### chamber-doc-56-1378-001-programme-act-bill p-5a2801dc268be09cbf4422a3 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
lasthebber, blijven ongewijzigd. Het niet-naleven van de mandataire restent aussi inchangées. Le non-respect
verplichtingen uit hoofde van de Welzijnswet kan worden des obligations en vertu de la loi sur le bien-être des
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1378/001 93
bestraft met een sanctie van niveau 3 of 4 (art. 132 van travailleurs sont passibles d’une sanction de niveau 3
Sociaal Strafwetboek). ou 4 (art. 132 du Code pénal social).
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### rsz-ciao-employer-page p-73690db743d47a0ba420829d (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Informeer uw medewerkers
Breng uw medewerkers op de hoogte van de verplichting tot registratie en de manier waarop ze zich kunnen registreren:
Brochure voor medewerkers .pdf - Nieuw venster
Poster 1 voor de werkplaats .pdf - Nieuw venster
Poster 2 voor de werkplaats .pdf - Nieuw venster
```

### royal-decree-2026-09-16 p-4617b88c54dead12f42851db (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 7. In artikel 11 van hetzelfde besluit wordt de bepaling onder 5 Art. 7. Dans l’article 11 du même arrêté, le 5o est abrogé.
opgeheven.
```

### royal-decree-2026-09-16 p-234af3c95525b1b18e73b4d0 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 8. Treden in werking op 1 januari 2027: Art. 8. Entrent en vigueur le 1er janvier 2027 :
1o Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 1o le Chapitre 1er du Titre 6 de la loi-programme du 30 mai 2026;
o
2 dit besluit. 2o le présent arrêté.
```

### royal-decree-2026-09-16 p-6175793e8ece9fa4d3e1ed76 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 9. De minister bevoegd voor Werk, de minister bevoegd voor Art. 9. Le ministre qui a l’Emploi dans ses attributions, le ministre
Sociale Zaken en de minister bevoegd voor Sociale Fraudebestrijding qui a les Affaires sociales dans ses attributions et le ministre qui a la
zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit. Lutte contre la Fraude sociale dans ses attributions sont chargés, chacun
en ce qui le concerne, de l’exécution du présent arrêté.
Gegeven te Brussel, 16 september 2026. Donné à Bruxelles, le 16 septembre 2026.
FILIP PHILIPPE
Van Koningswege: Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
D. CLARINVAL D. CLARINVAL
De Minister van Sociale Zaken, Le Ministre des Affaires sociales,
F. VANDENBROUCKE F. VANDENBROUCKE
De Minister van Sociale Fraudebestrijding, Le Ministre de la Lutte contre la Fraude sociale,
R. BEENDERS R. BEENDERS
*
FEDERALE OVERHEIDSDIENST ECONOMIE, SERVICE PUBLIC FEDERAL ECONOMIE,
K.M.O., MIDDENSTAND EN ENERGIE P.M.E., CLASSES MOYENNES ET ENERGIE
[C − 2026/006891] [C − 2026/006891]
7 SEPTEMBER 2026. — Koninklijk besluit tot wijziging van het 7 SEPTEMBRE 2026. — Arrêté royal modifiant l’arrêté royal du
koninklijk besluit van 12 maart 2002 betreffende de nadere regels 12 mars 2002 relatif aux modalités de pose de câbles qui pénètrent
voor het leggen van kabels die in de territoriale zee of het nationaal dans la mer territoriale ou dans le territoire national ou qui sont
```

### programme-act-2026 p-25f371e1113041ed758bc460 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 122. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht, wordt het artikel 6/5, ingevoegd bij het koninklijk besluit van 12 mei 2019, opgeheven.
```

### programme-act-2026 p-217a232c81a3b94c5be967dc (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 123. Dit hoofdstuk treedt in werking op 1 juli 2026.
Wat echter artikel 6/5 van het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van sociaal strafrecht betreft, blijft dit van toepassing op overtredingen die vóór die datum zijn begaan, zelfs als ze worden vastgesteld vanaf 1 juli 2026.
TITEL 6. - Strijd tegen sociale fraude
HOOFDSTUK 1. - Wijzigingen betreffende de verplichte registratie op tijdelijke of mobiele bouwplaatsen
Afdeling 1. - Wijziging van hoofdstuk 5 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### programme-act-2026 p-6393a50b6bff817441c78085 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 124. In artikel 31ter, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
a) de bepaling onder 5° wordt vervangen als volgt:
"5° wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;";
b) de bepaling onder 6° wordt vervangen als volgt:
"6° het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;";
c) het lid wordt aangevuld met de bepaling onder 7°, luidende:
"7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.".
```

### programme-act-2026 p-641cebde95f9dd3aa4ddd8f1 (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 126. In artikel 31quinquies, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "onmiddellijk worden" ingevoegd tussen de woorden "geregistreerd en" en de woorden "doorgestuurd naar";
2° het derde lid wordt vervangen als volgt:
"Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.".
```

### programme-act-2026 p-28c919c227d4b4a905e3c395 (cited by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 127. In artikel 31sexies van dezelfde wet, ingevoegd bij de wet van 8 december 2013, en gewijzigd bij de wet van 26 december 2022, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, worden de woorden "en dagelijks" opgeheven;
2° paragraaf 1 wordt aangevuld met de woorden "bij elke aankomst en vertrek";
3° paragraaf 2 wordt aangevuld met een lid, luidende als volgt:
"Wanneer het registratiemiddel dat op de bouwplaats wordt gebruikt de onlineapplicatie van de sociale zekerheid is, moet, in afwijking van de voorgaande leden, elke persoon die zich op een tijdelijke of mobiele bouwplaats aanbiedt, zelf over een registratiemiddel beschikken.";
4° paragraaf 3 wordt opgeheven.
```

### programme-act-2026 p-6f45c7903d3e138bf58d2fab (context by lk-c864e5b5-b6e1-4b94-b5b6-7f4b280d29ad)

```text
Art. 128. In artikel 31septies, eerste lid, van dezelfde wet, ingevoegd bij de wet van 8 december 2013, worden de woorden "een voorafgaande machtiging vanwege de afdeling sociale zekerheid van het sectoraal comité van de sociale zekerheid en van de gezondheid bedoeld in artikel 37 van voormelde wet" vervangen door de woorden "een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité bedoeld in artikel 41 van voormelde wet".
```

### rsz-first-recruitment-reduction p-9841dcaecd625a5d18945c4a (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
4de 12 x G1 12 x 1.000,00
5de 12 x G1 12 x 1.000,00
1ste werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G21. Indien de werkgever aangesloten is bij een sociaal secretariaat, heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt (deze tussenkomst wordt niet geproratiseerd).
2de, 3de, 4de en 5de werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G1 voor maximaal 12 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering. De werkgever bepaalt zelf de kwartalen waarin hij de vermindering wenst aan te rekenen, voor zover hij voor het gekozen kwartaal aan alle voorwaarden voldoet. Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2, respectievelijk 3, 4 en 5, werknemers tegelijkertijd werkzaam geweest zijn .
Forfaits en absolute bedragen bij maximale verminderingen en bij volledige prestaties(in EUR) voor rechten met begindatum vóór 1 juli 2026 (zie ook de hierboven besproken overgangsmaatregelen):
telling forfaits absolute bedragen in EUR
1ste G21 2.000,00 , onbeperkt in de tijd
2de 5 x G14 4 x G15 4 x G16 5 x 1.550,00 4 x 1.050,00 4 x 450,00
3de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
4de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
5de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
6de 5 x G15 4 x G15 4 x G16 5 x 1.050,00 4 x 1.050,00 4 x 450,00
1ste werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G21 . Indien de werkgever aangesloten is bij een sociaal secretariaat, heeft hij recht op een tussenkomst in de aansluitingskosten van 36,45 EUR voor de kwartalen waarin hij een doelgroepvermindering voor de aanwerving van een 1ste werknemer aanvraagt (deze tussenkomst wordt niet geproratiseerd).
2de werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G14 voor maximaal 5 kwartalen, vervolgens G15 voor maximaal 4 kwartalen en daarna een forfaitaire vermindering G16 voor maximaal 4 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering. De werkgever bepaalt zelf de kwartalen waarin hij de vermindering wenst aan te rekenen, voor zover hij voor het gekozen kwartaal aan alle voorwaarden voldoet. Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 2 werknemers tegelijkertijd werkzaam geweest zijn.
3de, 4de, 5de en 6de werknemer
De werkgever geniet voor één fysieke persoon een forfaitaire vermindering G15 voor maximaal 9 kwartalen en G16 voor maximaal 4 kwartalen op te nemen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering. De werkgever bepaalt zelf de kwartalen waarin hij de vermindering wenst aan te rekenen, voor zover hij voor het gekozen kwartaal aan alle voorwaarden voldoet. Deze vermindering kan slechts toegepast worden als in de loop van het kwartaal minstens 3, respectievelijk 4, 5 en 6, werknemers tegelijkertijd werkzaam geweest zijn .
```

### rsz-first-recruitment-reduction p-cc9a65f625a39ac31de4d5a7 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Te vervullen formaliteiten
Geen bijzondere formaliteiten.
Bijkomende informatie 1
Bijkomende informatie DmfA - aangifte van de vermindering voor eerste aanwervingen
Vanaf 2026/3 :
Werknemer Situatie voorafgaand aan 01/07/2026 Situatie vanaf 01/07/2026
Code Laatste
toepasbare
FF Laatste
toepasbare
periode Code Forfait Periode
1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016
3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt
2de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW
3325 G15 - €1.050 4 KW 3325 G15 - €1.050 4 KW
3326 G16 - € 450 4 KW 3326 G16 - €450 4 KW
DBR ≥ 01/07/2026
3324 G1 - €1.000 12 KW
```

### rsz-first-recruitment-reduction p-0554004cb249ebe2ca916014 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
3333 G15 - €1.050 9 KW 3333 G15 - €1.050 9 KW
3334 G16 - €450 4 KW 3334 G16 - €450 4 KW
DBR ≥ 01/07/2026
3333 G1 - €1.000 12 KW
4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3342 G15 - €1.050 9 KW DBR < 01/07/2026
3343 G16 - €450 4 KW 3342 G15 - €1.050 9 KW
3343 G16 - €450 4 KW
DBR ≥ 01/07/2026
3342 G1 - €1.000 12 KW
5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3352 G15 - €1.050 9 KW DBR < 01/07/2026
3353 G16 - €450 4 KW 3352 G15 - €1.050 9 KW
3353 G16 - €450 4 KW
DBR ≥ 01/07/2026
3352 G1 - €1.000 12 KW
```

### rsz-first-recruitment-reduction p-bc86ecf9ac0ce8338ea73792 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW
3361 G16 - €450 4 KW 3361 G16 - €450 4 KW
Voor 2026/3 :
De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 "vermindering tewerkstelling" met volgende gegevens:
Doelgroep-
vermindering
Indienst-neming
Forfait/
bedrag
Duur
Verminderings-
code
Berekenings-
basis
Bedrag van
de vermindering
Begindatum recht
1ste werknemer
Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend
```

### rsz-first-recruitment-reduction p-08a05630b6aa10605fe3f154 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Tussenkomst in de administratiekosten
voor een ESS
36,45 €
kwartalen waarin de vermindering eerste aanwerving werd gevraagd
20011
/
/
Wordt berekend door RSZ
(buiten DMFA)
/
2de werknemer
Vanaf 2016
G14 (1550 €)
5 kwartalen*
3324
/
ja
Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend
G15 (1050 €)
4 kwartalen*
```

### rsz-first-recruitment-reduction p-49aed2f0fe685be000c06c75 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3325
/
ja
idem
G16 (450 €)
4 kwartalen*
3326
/
ja
idem
3de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3333
/
ja
Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
8 kwartalen*
```

### rsz-first-recruitment-reduction p-2bc021509c7fef497ddff53a (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
3334
/
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3333 / ja idem
G16 (450 €)
4 kwartalen*
3334
/
ja
idem
4de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3342
/
ja
Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
```

### rsz-first-recruitment-reduction p-02c4f78611e4566afe337b19 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
4 kwartalen*
3343
/
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3342 / ja idem
G16 (450 €)
4 kwartalen*
3343
/
ja
idem
5de werknemer
In 2016
G1 (1000 €)
5 kwartalen*
3352
/
ja
Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend
```

### rsz-first-recruitment-reduction p-2c8233c2371651663c90b01b (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
G2 (400 €)
4 kwartalen*
3353
/
ja
idem
Vanaf 2017
G15 (1050€)
9 kwartalen*
3352
/
ja
idem
G16 (450 €)
4 kwartalen*
3353
/
ja
idem
6de werknemer
```

### rsz-first-recruitment-reduction p-5c6d9c1ef4f168a90d1c2d2b (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
In 2016
G1 (1000 €)
5 kwartalen*
3360
/
ja
Datum van aanwerving van de 6de werknemer die het recht op de vermindering heeft geopend
G2 (400 €)
4 kwartalen*
3361
/
ja
idem
Vanaf 2017
G15 (1050€)
9 kwartalen*
3360
/
ja
idem
```

### rsz-first-recruitment-reduction p-498e993ec88d8c0ed4af380d (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4)

```text
G16 (450 €)
4 kwartalen*
3361
/
ja
idem
* te kiezen uit 20 kwartalen vanaf de aanwerving van de werknemer die het recht op de vermindering geopend heeft.
1 in blok 90110 "vermindering werknemerslijn"
Bij aangifte via de webtoepassing worden de verminderingen automatisch berekend als ze worden aangeduid.
```

### rsz-first-recruitment-reduction p-75fcdde9e0566e50485630a5 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
2de kwartaal 2022
B: er wordt recht geopend op de 6de , rang 6 mogelijk omdat er een meertewerkstelling is en slechts rang 1 tem 5 worden ingevuld door de mathematische verschuiving van 5 werknemers van A naar B.
volgende kwartalen kan de 6de verder worden toegepast
Overgangsbepalingen
het recht als gevolg van een indienstname vóór 1 januari 2022, blijft behouden
behalve in het geval meerdere 1ste of nde verminderingen bij 1 werkgever toegepast werden; dit was echter reeds uitzonderlijk
de werkgever zal dan moeten kiezen voor wie hij een bepaalde vermindering toepast
de nieuwe regels met betrekking tot de ranginname bij een simultane TBE gelden niet voor het verleden
de toepassing binnen een simultane TBE van de eerste aanwervingen voor eenzelfde rang, blijft mogelijk wanneer binnen een juridische entiteit het recht geopend was vóór 1 januari 2022 en dit bij verschillende juridische entiteiten
het recht op de eerste aanwervingen dat geopend werd vóór 1 januari 2022, door een indienstname die volgens de nieuwe regels niet meer in aanmerking zou komen, blijft behouden
wanneer vóór 1 januari 2022 het recht geopend werd door een flexi-jobwerknemer, kan dat recht na 31 december 2021 worden verdergezet door een gewone werknemer, maar omdat de flexi-jobwerknemer niet meer in rekening wordt gebracht om na te gaan of er een tewerkstelling was voor die bepaalde rang in de loop van de 12 voorafgaande maanden, kan het recht ook opnieuw worden geopend als aan alle voorwaarden wordt voldaan.
Het recht op de vermindering voor een 4de, 5de en 6de werknemer dat geopend werd voor 1 januari 2024 kan nog verder toegepast worden volgens de voorwaarden die bij opening recht golden voor de resterende kwartalen binnen de 20 kwartalen te rekenen vanaf het kwartaal waarin de werkgever voor het eerst recht had op deze doelgroepvermindering.
Reeds toegekende verminderingen (na 1 januari 2024 en vóór 1 juli 2026) voor een 2de en een 3de werknemer blijven doorlopen volgens de regels die golden voor 1 juli 2026.
Afhankelijk van de begindatum van de opening van het recht is de nieuwe of een overgangsmaatregel dus van toepassing.
Bedrag van de vermindering
Forfaits en absolute bedragen bij maximale verminderingen en bij volledige prestaties(in EUR), voor rechten met begindatum vanaf 1 juli 2026:
telling forfaits absolute bedragen in EUR
1ste G21 2.000,00 , onbeperkt in de tijd
2de 12 x G1 12 x 1.000,00
3de 12 x G1 12 x 1.000,00
```

### contribution-reductions-royal-decree-2003-05-16 p-eb61fc235205d54108b266fa (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 15/1. [1 In toepassing van artikel 344 van de wet van 24 december 2002, moet men, voor het bepalen van de hoedanigheid van vervanger van een werknemer, het volgende vergelijken:
- A: het maximum aantal werknemers dat gelijktijdig bij de technische bedrijfseenheid in dienst was in de loop van de twaalf maanden die de indiensttreding voorafgaan, waarbij geen rekening wordt gehouden met het hoogste aantal werknemers dat tewerkgesteld was op eenzelfde kalenderdag en dit voor maximum 5 dagen in diezelfde referteperiode van 12 maanden;
- B: het totale aantal werknemers dat bij de technische bedrijfseenheid in dienst is op de datum dat de nieuwe werknemer in dienst treedt.
Als B niet groter is dan A, dan wordt de nieuw aangeworven werknemer beschouwd als een vervanger.
Voor de toepassing van dit hoofdstuk wordt een werknemer beschouwd als zijnde in dienst wanneer hij op grond van zijn tewerkstelling onderworpen is aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van de werknemers die niet in aanmerking worden genomen voor het onderzoek naar de hoedanigheid van nieuwe werkgever zoals bedoeld in artikel 343, § 1, 2° en 3°, van de wet van 24 december 2002.]1
----------
(1)<Ingevoegd bij KB 2022-01-27/12, art. 3, 068; Inwerkingtreding : 01-01-2022>
```

### contribution-reductions-royal-decree-2003-05-16 p-200fefb1ebc12c6d3d9d39a0 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 16.§ 1.[10 § 1. Een doelgroepvermindering voor eerste aanwervingen wordt op de volgende wijze toegekend:
1° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G21 gedurende zijn volledige tewerkstelling, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 2°, van de programmawet van 24 december 2002, een eerste werknemer in dienst neemt;
2° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum twee werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een tweede werknemer in dienst neemt;
3° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum drie werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een derde werknemer in dienst neemt;
4° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vier werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vierde werknemer in dienst neemt;
5° de werkgever geniet voor een werknemer die hij aanwerft vanaf 1 juli 2026, een vermindering G1 voor maximum 12 kwartalen, voor zover hij tijdens deze kwartalen minimum vijf werknemers in dienst heeft. De betreffende kwartalen moeten zich in een periode van 20 kwartalen situeren, die een aanvang neemt vanaf het kwartaal dat de werkgever, in de hoedanigheid van nieuwe werkgever in de zin van artikel 343, § 1, 3°, van de programmawet van 24 december 2002, een vijfde werknemer in dienst neemt.]10
§ 2. Met (leerlingen), dienstboden, deeltijds leerplichtigen (, [7 gelegenheidswerknemers en flexi-jobwerknemers]7) wordt geen rekening gehouden voor wat betreft de toepassing van § 1. <KB 2004-01-21/33, art. 64, 002; Inwerkingtreding : 01-01-2004>
[7 § 3. Per werkgever kan de vermindering voor de n-de werknemer, bedoeld in § 1, telkens maar één keer per kwartaal worden genoten.
§ 4. De verminderingen bedoeld in § 1, kunnen telkens maar voor één werknemer per simultane technische bedrijfseenheid genoten worden.
De bepaling van het vorige lid is niet van toepassing op de vóór 1 januari 2022 reeds aangevatte verminderingen voor simultane technische bedrijfseenheden die als dusdanig bestonden op 1 januari 2022.
§ 5. In afwijking van § 3, wanneer de n-de werknemer bedoeld in § 1, in de loop van het betrokken kwartaal uit dienst gaat en een andere n-de werknemer in datzelfde kwartaal in dienst komt, dan kan de werkgever voor deze laatste werknemer de vermindering voor de n-de werknemer verder toepassen.
§ 6. [10 Wanneer werknemers deel uitmaken van een technische bedrijfseenheid, moet voor de bepaling van de rang n, zoals bedoeld in artikel 343, § 1, 3° van de wet van 24 december 2002, eerst het aantal werknemers in rekening gebracht worden dat op dezelfde dag in dienst treedt en die vervanger zijn in de zin van artikel 15/1. Deze werknemers openen bovendien geen recht op de vermindering eerste aanwervingen.]10
§ 7. De verminderingen voor de n-de werknemer, bedoeld in § 1, 2°[10 tot 5°]10, kunnen maar genoten worden indien de betrokken werkgever in het betrokken kwartaal gelijktijdig minstens n werknemers tewerkstelt en de bijkomende tewerkstelling minstens één maand na de datum van indiensttreding aanhoudt.]7
----------
(1)<KB 2013-03-04/12, art. 1, 028; Inwerkingtreding : 01-10-2012. In afwijking van het eerste lid, voor de werknemers die vóór het 4e kwartaal 2012 in dienst werden genomen, Inwerkingtreding : 01-01-2013>
(2)<KB 2014-02-16/02, art. 2, 033; Inwerkingtreding : 01-01-2014>
(3)<KB 2015-02-22/13, art. 2, 036; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-01-26/05, art. 1, 037; Inwerkingtreding : 01-01-2016>
(5)<KB 2017-01-31/03, art. 1, 045; Inwerkingtreding : 01-01-2017>
(6)<KB 2021-01-05/01, art. 1, 064; Inwerkingtreding : 01-01-2021>
```

### contribution-reductions-royal-decree-2003-05-16 p-d730f26018bd398a596fa90a (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
(7)<KB 2022-01-27/12, art. 4, 068; Inwerkingtreding : 01-01-2022>
(8)<KB 2023-11-13/03, art. 2, 079; Inwerkingtreding : 01-01-2024>
(9)<KB 2023-11-13/03, art. 3, 079; Inwerkingtreding : 01-01-2024>
(10)<KB 2026-06-30/01, art. 2, 092; Inwerkingtreding : 01-07-2026>
```

### rsz-first-recruitment-reduction-2026-12-08 p-4988cb4e2c1ba3be62a65321 (context by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Bijkomende informatie 1
Bijkomende informatie DmfA - aangifte van de vermindering voor eerste aanwervingen
Vanaf 2026/3 :
Werknemer Situatie voorafgaand aan 01/07/2026 Situatie vanaf 01/07/2026
Code Laatste
toepasbare
FF Laatste
toepasbare
periode Code Forfait Periode
1ste werknemer Datum begin recht (DBR) ≥ 01/01/2016 DBR ≥ 01/01/2016
3315 G20 - €3.100 Onbeperkt 3315 G21 - €2.000 Onbeperkt
2de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
3324 G14 - €1.550 5 KW 3324 G14 - €1.550 5 KW
3325 G15 - €1.050 4 KW 3325 G15 - €1.050 4 KW
3326 G16 - € 450 4 KW 3326 G16 - €450 4 KW
DBR ≥ 01/07/2026
3324 G1 - €1.000 12 KW
3de werknemer DBR ≥ 01/01/2016 DBR ≥ 01/01/2016 &
< 01/07/2026
```

### rsz-first-recruitment-reduction-2026-12-08 p-a351f5cecdbdf5ca2ce22461 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3333 G15 - €1.050 9 KW 3333 G15 - €1.050 9 KW
3334 G16 - €450 4 KW 3334 G16 - €450 4 KW
DBR ≥ 01/07/2026
3333 G1 - €1.000 12 KW
4de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3342 G15 - €1.050 9 KW DBR < 01/07/2026
3343 G16 - €450 4 KW 3342 G15 - €1.050 9 KW
3343 G16 - €450 4 KW
DBR ≥ 01/07/2026
3342 G1 - €1.000 12 KW
5de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
of DBR ≥ 01/07/2026
3352 G15 - €1.050 9 KW DBR < 01/07/2026
3353 G16 - €450 4 KW 3352 G15 - €1.050 9 KW
3353 G16 - €450 4 KW
DBR ≥ 01/07/2026
3352 G1 - €1.000 12 KW
6de werknemer DBR ≥ 01/01/2016 & ≤ 31/12/2023 DBR ≥ 01/01/2016 & ≤ 31/12/2023
3360 G15 - €1.050 9 KW 3360 G15 - €1.050 9 KW
```

### rsz-first-recruitment-reduction-2026-12-08 p-6172c50c733d31659d1f3712 (context by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3361 G16 - €450 4 KW 3361 G16 - €450 4 KW
Voor 2026/3 :
De doelgroepvermindering voor eerste aanwervingen wordt aangegeven in blok 90109 "vermindering tewerkstelling" met volgende gegevens:
Doelgroep-
vermindering
Indienst-neming
Forfait/
bedrag
Duur
Verminderings-
code
Berekenings-
basis
Bedrag van
de vermindering
Begindatum recht
1ste werknemer
Vanaf 2024 G20 (3100€) onbeperkt in de tijd 3315 / ja Datum van aanwerving van de 1ste werknemer die het recht op de vermindering heeft geopend
Tussenkomst in de administratiekosten
voor een ESS
```

### contribution-reductions-royal-decree-2003-05-16 p-ee42c4ef836cec74ba288dc9 (cited by lk-14f76993-3116-4502-9c21-5377d7196ed4, lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 16bis. <Ingevoegd bij KB 2004-01-21/33, art. 65; Inwerkingtreding : 01-01-2004> § 1. Het bedrag van de bijdrage voor administratiekosten verschuldigd aan een erkend sociaal secretariaat bedoeld in artikel 345 van de programmawet van 24 december 2002, wordt door de Rijksdienst voor sociale zekerheid ten laste genomen ten belope van 36,45 EUR per kwartaal waarvoor de werkgever effectief de doelgroepvermindering waarin voorzien bij artikel 16, § 1, 1° heeft genoten.
§ 2. Per kwartaal in de loop van de eerste maand van het tweede kwartaal dat volgt stelt de Rijksdienst voor sociale zekerheid het bedrag vast dat aan elk erkend sociaal secretariaat voor werkgevers is verschuldigd aan de hand van de binnen de wettelijke termijn ingediende kwartaalaangiften.
Bij het verstrijken van die maand maakt de Rijksdienst voor sociale zekerheid een kredietnota over aan het erkend sociaal secretariaat voor werkgevers.
Het bedrag verschuldigd voor een kwartaal op basis van de laattijdig ingediende kwartaalaangiften of aan de hand van de verbeterde kwartaalaangiften wordt opgesteld in de loop van de eerste maand van het tweede kwartaal dat volgt op dat van de ontvangst of de verbetering ervan. Een kredietnota wordt overgemaakt bij het verstrijken van die maand.
§ 3. Na ontvangst van het akkoord van het erkend sociaal secretariaat voor werkgevers betreffende het bedrag van de kredietnota stort de Rijksdienst voor sociale zekerheid dit bedrag op het krediet van het sociaal secretariaat bij DE POST.
§ 4. Een bedrag bestemd om de kosten te dekken die voortvloeien uit de toepassing van dit besluit wordt ingeschreven op de begroting van de Rijksdienst voor sociale zekerheid ten titel van administratiekosten.
HOOFDSTUK V. - Jonge werknemers.
```

### rsz-first-recruitment-reduction p-c296d8562e725d52906fce08 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Indien hij deel uitmaakt van een historische TBE, mag hij geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de 1ste werknemer opent het recht van de werkgever op deze doelgroepvermindering voor één werknemer voor onbepaalde tijd. Als echter, gedurende 12 openeenvolgende maanden er geen werknemers in dienst zijn die in aanmerking komen, vervalt het recht en moet terug aan de beginvoorwaarden voldaan zijn. In sommige gevallen is het dus mogelijk dat het recht niet opnieuw kan worden geopend.
Aanwerving van een nde werknemer (met n = 2, 3, 4 of 5)
Op het moment van indienstneming mag de werkgever sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), nooit meer dan (n - 1) werknemers onderworpen aan de wet van 27 juni 1969 tegelijkertijd in dienst hebben gehad. De nde werknemer mag tevens geen werknemer vervangen die in de loop van de 12 maanden (dag op dag) voorafgaand aan de indienstneming in dezelfde technische bedrijfseenheid werkzaam geweest is.
De indienstname van de nde werknemer opent voor een periode van 20 kwartalen met ingang van het kwartaal van indienstneming, het recht van de werkgever op de doelgroepvermindering voor een nde werknemer, in zoverre tijdens het betreffende kwartaal minstens n werknemers tegelijkertijd bij de werkgever tewerkgesteld zijn of zijn geweest. Een volgende periode van 20 kwartalen kan enkel beginnen na een periode van 12 opeenvolgende maanden gedurende welke niet meer dan (n - 1) werknemers tegelijkertijd in dienst zijn geweest.
Ook als gedurende langer dan 12 maanden het recht voor een vermindering voor een nde werknemer niet kan worden ingevuld (geen n werknemers gelijktijdig in dienst), kan dat recht in tegenstelling tot het recht op de vermindering voor een 1ste, terug worden opgenomen na afloop van deze 12 maanden zolang de periode van 20 kwartalen niet verstreken zijn en er nog een saldo rechtopenende kwartalen beschikbaar is. Het is na 12 maanden echter ook mogelijk om indien aan de voorwaarden voldaan wordt, opnieuw een periode van 20 kwartalen op te starten met een nieuw saldo.
Voorwaarde vervanging:
Om het recht op de vermindering te openen mag de nieuwe werknemer geen werknemer vervangen binnen een TBE. Het moet dus gaan om een meertewerkstelling.
Dit geldt zowel voor de doelgroepvermindering eerste aanwerving van een 1ste werknemer als voor de daarop volgende verminderingen (2de, 3de, 4de of 5de werknemer).
Om na te gaan of er geen 'vervanging' is binnen een TBE, gaat men als volgt te werk:
eerst bepaalt men het maximum aantal werknemers (koppen) dat gelijktijdig binnen de TBE tewerkgesteld was in de loop van de 12 maanden (dag op dag) die de indienstname voorafgaan (A);
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht; er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
vervolgens neemt men het totaal aantal werknemers dat op de eerste dag door de nieuwe werkgever in dienst genomen wordt, verhoogd met het aantal werknemers dat eventueel nog tewerkgesteld is door andere werkgevers in de TBE (B).
Indien (B) ten minste één meer bedraagt dan (A), wordt het recht op de doelgroepvermindering eerste aanwerving van een 1ste (2de, 3de, 4de of 5de) werknemer geopend.
Voorbeeld
Werkgever A neemt in februari 2022 zijn 1ste en 2de werknemer in dienst die het recht openen op de doelgroepvermindering eerste aanwervingen voor een 1ste en 2de werknemer. Op 15 januari 2023 start werkgever B die met werkgever A een historische TBE vormt, met één van de twee werknemers van werkgever A. Werkgever A heeft dus nog maar één werknemer in dienst waarvoor hij verder de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer blijft genieten (saldo van de nog niet opgenomen kwartalen, maar dan met het forfait G18).
Werkgever B daarentegen kan niet genieten van de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer, omdat zijn werknemer een werknemer van werkgever A vervangt die daar werkzaam was gedurende de 12 maanden voorafgaand aan zijn indiensttreding (namelijk zichzelf). Werkgever B kan evenmin de doelgroepvermindering eerste aanwervingen voor een 2de werknemer verkrijgen, want hij heeft slechts één werknemer tegelijkertijd in dienst in de loop van het 1ste kwartaal 2023.
Betrokken werknemers
Voorwaarden toekenning:
Het betreft alle werknemers die onderworpen zijn aan de wet van 27 juni 1969 behalve de reeds opgesomde werknemers. De werknemer moet dus vóór zijn aanwerving aan geen enkele specifieke voorwaarde voldoen. Om voor de doelgroepvermindering in aanmerking te komen moet de werknemer uiteraard wel voldoen aan de algemene voorwaarden om van een doelgroepvermindering gebruik te kunnen maken, in het bijzonder wat betreft de prestaties, die, als de werknemer niet verbonden is door een minstens halftijdse arbeidsovereenkomst, 27,5% moeten bedragen van voltijdse prestaties tijdens het ganse kwartaal (µ(glob) ten minste gelijk aan 0,275).
```

### rsz-first-recruitment-reduction p-f3f853a046224e55715f4d22 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
De vermindering is niet gebonden aan een bepaalde werknemer. De werkgever kan dus elk kwartaal opnieuw kiezen voor welke werknemer hij de vermindering toepast. Het is dus best mogelijk dat de werknemer die oorspronkelijk het recht opende, niet meer in dienst is.
Wanneer een werknemer uit dienst treedt en vervangen wordt door een andere werknemer, kan vanaf 1 januari 2022 de nieuwe werknemer de vermindering die toegepast kon worden op de uit dienst getreden werknemer, verderzetten. In algemene zin kan een vermindering voor een bepaalde rang in de loop van een kwartaal bij meerdere werknemers worden toegepast, zolang de tewerkstellingslijn waarop de vermindering wordt toegepast, niet overlapt met een andere tewerkstellingslijn waarop ze reeds wordt toegepast. Dit geldt ook voor een werknemer die deeltijds gaat werken en dus een andere tewerkstellingslijn moet opstarten omdat de Q/S wijzigt.
Tellingen
Geen deel uitmakend van een TBE:
voor juridische entiteiten die geen deel uitmaken van een TBE, verandert er niets. Er wordt gekeken naar de voorwaarde waaraan de werknemer moet voldoen en naar de rang die kan ingenomen worden bij de werkgever.
Deel uitmakend van een TBE:
voor juridische entiteiten die wel deel uitmaken van een TBE, wijzigt de bepaling voor de ranginname
zoals gezegd, wordt bij simultane TBE's de rang bepaald binnen de TBE, dus niet binnen de juridische entiteit
wanneer er een meertewerkstelling is, kan de indiensttreding van een werknemer binnen een TBE het recht op de eerste aanwervingen openen, maar steeds met een rang rekening houdend met eventueel overgenomen werknemers
er wordt een tolerantie ingevoerd van maximaal 5 kalenderdagen waarop een tijdelijke verhoging van het aantal werknemers in de referteperiode van 12 maanden niet in rekening wordt gebracht
er zijn geen extra voorwaarden gekoppeld aan deze 'tolerantiedagen'; in de telberekening worden de 5 dagen met het hoogste aantal werknemers niet langer meegeteld om de maximumtewerkstelling te bepalen in de referteperiode van 12 maanden
wanneer bijvoorbeeld tijdens de referteperiode een evenement heeft plaatsgehad en er uitzonderlijk voor een zeer beperkte periode personeel werd aangetrokken, zal er met deze dagen geen rekening worden gehouden bij het nagaan of er een meertewerkstelling was
om te verzekeren dat de bijkomende tewerkstelling(en) op het moment van indienstname effectief een meer duurzame extra tewerkstelling is (zijn), wordt de voorwaarde toegevoegd dat deze meertewerkstelling 1 maand aangehouden moet worden ná datum van indienstname; het gaat om het aantal werknemers binnen de gehele TBE
De ranginname bij een simultane TBE wordt gekoppeld aan de juridische entiteit waar de rang initieel wordt ingenomen en kan nadien niet meer bij een andere juridische entiteit van de TBE worden ingevuld. Er is dus geen keuze binnen de simultane TBE bij welke werknemer de vermindering in rekening wordt gebracht, enkel binnen de juridische entiteit.
Bij de ranginname wordt steeds rekening gehouden met de werknemers die reeds voorheen in de TBE tewerkgesteld waren.
Dat wil zeggen dat als het aantal werknemers bij een (nieuwe) juridische entiteit dat geen deel uitmaakt van de meertewerkstelling binnen de TBE, groter is dan 5, de werknemer geen rang kan innemen die het recht opent op de vermindering ondanks een meertewerkstelling.
Voorbeeld
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 2 werknemers in dienst en bij werkgever A met initieel 14 werknemers vertrekt 1 werknemer. Het gaat dus om een meertewerkstelling van 1 werknemer, die rang 2 zal innemen (en niet zoals vóór 1 januari 2022 rang 1). De vermindering eerste aanwervingen voor een 2de werknemer kan dus bij werkgever B worden toegepast.
Een nieuwe werkgever B die deel uitmaakt van een historische TBE neemt 11 werknemers in dienst en bij werkgever A met initieel 10 werknemers vertrekken 9 werknemers. Het gaat dus om een meertewerkstelling van 2 werknemers, die echter geen rang openen die recht geeft op de vermindering (rang 1 tot en met 6 wordt reeds ingenomen door werknemers die geen deel uitmaken van de meertewerkstelling. De vermindering eerste aanwervingen kan dus bij werkgever B niet worden toegepast.
Regels voor de toepassing van de vermindering
```

### rsz-first-recruitment-reduction p-42094ae3fe9bbe765188d735 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Het recht op de vermindering wordt nagegaan op het moment dat een werknemer in dienst treedt. Dat wil zeggen dat:
een werknemer die in dienst treedt na 31 december 2021, voor de telling en de ranginname de nieuwe regels met betrekking tot simultane en historische TBE's volgt
wanneer werknemers opeenvolgend in de loop van het kwartaal in dienst treden, zij de vermindering voor een 1ste of een nde werknemer binnen eenzelfde kwartaal kunnen verderzetten zolang hun tewerkstellingsperiodes niet overlappen
zo kan in de loop van een kwartaal de doelgroepvermindering voor een 1ste werknemer toegepast worden op elkaar opvolgende werknemers
de werkgever kan zelf kiezen op wie hij de vermindering toepast, zelfs op tewerkstellingslijnen binnen het kwartaal die de opening van het recht voorafgaan maar met de beperking dat er geen overlap is voor de toepassing van een bepaalde rang tussen de periodes gedekt door de tewerkstellingslijnen
de vermindering voor een nde werknemer gekoppeld blijft aan de juridische entiteit bij wie de rechtopenende werknemer in dienst is getreden.
in tegenstelling tot de vermindering 1ste werknemer, de vermindering wel verder uitgeput kan worden binnen de periode van 20 kwartalen te rekenen vanaf het kwartaal van indienstname van de nde werknemer, ook wanneer meer dan 12 maanden geen n werknemers tegelijkertijd in dienst waren
met flexi-werknemers (ongeacht de notie FL in de DmfA) en gelegenheidswerknemers in de horeca geen rekening meer wordt gehouden (zij komen dus niet meer in aanmerking om een vermindering te openen, maar tellen ook niet mee om de rang te bepalen of om te beoordelen of er sprake is van meertewerkstelling).
Een exacte datum 'opening recht' is noodzakelijk om de verminderingen correct te kunnen uitvoeren.
Voorbeelden
Ranginname simultane TBE bijkomende juridische entiteit
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
2
2
```

### rsz-first-recruitment-reduction p-5a850e48d5dcf47b7a707de7 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
klandizie
administratieve organisatie en/of personeelsbeheer.
Om een onderscheid te maken én een aparte telling voor de ‘rang’ in te voeren werden 2 definities ingevoerd:
simultane technische bedrijfseenheid
deze functioneert grotendeels als één geheel (nauw samenwerkende entiteiten), maar bestaat formeel uit verschillende juridische entiteiten
het bepalen van de rang gebeurt op het niveau van de technische bedrijfseenheid
het niveau om de vermindering toe te passen blijft nog steeds de juridische entiteit
eenmaal de rang bepaald, blijft deze vastgeklikt aan de juridische entiteit en kan de vermindering toegepast worden met respect voor de algemene voorwaarden die eraan gekoppeld zijn wat betreft het aantal in dienst zijnde werknemers bij die entiteit
omdat de technische bedrijfseenheid quasi als één werkgever gezien wordt wat betreft de telling, zal wanneer binnen de technische bedrijfseenheid 5 werknemers tegelijkertijd werkzaam zijn , er geen mogelijkheid meer zijn om nog een bijkomend recht te openen (gaat maar tot rang 5 voor nieuwe tewerkstellingen vanaf 1 juli 2026 )
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen een TBE
om de vermindering voor bijvoorbeeld een 3de te kunnen toepassen bij één van de juridische entiteiten binnen de TBE, moeten er in die juridische entiteit in de loop van het kwartaal minstens 3 werknemers tegelijkertijd tewerkgesteld zijn
historische technische bedrijfseenheid
het gaat om juridische entiteiten die elkaar chronologisch opvolgen en/of die het gevolg zijn van afsplitsingen maar waarbij op het moment van indienstname van een nieuwe werknemer, de beide juridische entiteiten niets meer met elkaar te maken hebben
het principe van de meertewerkstelling ten opzichte van de situatie juist voor de indienstname van de nieuwe werknemer blijft behouden (totaal aantal werknemers / koppen in de TBE op de dag van indienstname ten opzichte van het maximum aantal werknemers / koppen dat gelijktijdig in de TBE tewerkgesteld was in de loop van de 12 maanden die de indienstname voorafgaan)
het bepalen van de rang gebeurt nog steeds op het niveau van de juridische entiteit
elke vermindering (1ste, 2de, 3de , ...) kan maar één maal toegepast worden binnen dezelfde juridische entiteit (maar eventueel meermaals binnen de technische bedrijfseenheid).
Aanwerving van een 1ste werknemer
Op het moment van indienstneming mag de werkgever nooit onderworpen zijn geweest aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders of, sedert ten minste 12 opeenvolgende maanden die de indienstneming voorafgaan (van dag op dag), hieraan niet meer onderworpen geweest zijn (nieuwe werkgever).
Is deze voorwaarde vervuld, dan moet men nagaan of de werkgever samen met andere werkgevers geen zelfde technische bedrijfseenheid uitmaakt.
Indien hij deel uitmaakt van een simultane TBE waar al een werknemer in dienst is, is de vermindering voor een 1ste werknemer immers niet mogelijk.
```

### rsz-first-recruitment-reduction p-7db3218b2ecef5924e28cb03 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
2
3
2
B
1
4
2
4
opening
recht
4de
2de kwartaal 2022
B: er wordt geen recht geopend omdat de mogelijke rang 1 en 2 al ingenomen zijn in de TBE en rang 3 nog niet; er wordt niet voldaan aan de voorwaarde dat er minstens 3 werknemers tegelijkertijd bij de juridische entiteit werkzaam moeten zijn om het recht op de eerste aanwerving voor een 3de werknemer te kunnen openen.
3de kwartaal 2022
B: neemt 3 extra werknemers op hetzelfde moment in dienst
B: rang 4 mogelijk
B: omdat de werkgever op dat moment ook 4 werknemers tegelijkertijd in dienst heeft, wordt het recht op de eerste aanwerving voor een 4de werknemer geopend
B: geen recht op vermindering voor 2de en 3de werknemer want reeds 3 werknemers in dienst in de simultane TBE.
4de kwartaal 2022
A: 3de rang is reeds ingenomen in TBE, er kan geen nieuw recht meer worden geopend.
```

### rsz-first-recruitment-reduction p-48c21a68a699fcd695096989 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Eerste aanwervingen
Deze doelgroepvermindering wordt toegekend aan nieuwe werkgevers gedurende een aantal kwartalen voor maximaal 6 werknemers (3 werknemers vanaf 1 januari 2024 en opnieuw 5 werknemers vanaf 1 juli 2026 ).
Vanaf 1 januari 2024 voorziet de wet diverse bepalingen inzake sociale zekerheid van 16 oktober 2023 de schrapping van de vermindering voor een 4de, 5de en 6de werknemer met een overgangsmaatregel. Daarnaast werd de vermindering voor een 1ste werknemer beperkt tot een maximaal forfait G20 van 3.100,00 EUR.
Vanaf 1 juli 2026 voorziet de programmawet van 30 mei 2026 opnieuw in de vermindering voor een 4de en een 5de werknemer. De verminderingen voor de 2de, 3de, 4de en 5de werknemer kunnen gedurende 12 kwartalen toegepast worden binnen een periode van 20 kwartalen.
De overgangsmaatregelen die golden voor rechten met begindatum vóór 1 januari 2024 blijven doorlopen.
Voor rechten met begindatum vanaf 1 januari 2024 en vóór 1 juli 2026 gelden eveneens overgangsmaatregelen.
De vermindering voor een 1ste werknemer wordt (ook voor reeds lopende verminderingen) beperkt tot een maximaal forfait G21 van 2.000,00 EUR.
Afhankelijk van de begindatum van de opening van het recht is dus de nieuwe regeling of een overgangsmaatregel van toepassing.
Betrokken werkgevers
Een werkgever die de 12 maanden voorafgaand aan de indienstname geen werknemer in dienst heeft gehad kan beschouwd worden als een nieuwe werkgever. Als de werknemer voldoet aan de voorwaarden komt hij in aanmerking voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer. Kan niet in aanmerking komen voor de vermindering voor een 1ste werknemer:
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een simultane TBE waar al een werknemer in dienst is
de werknemer in dienst genomen door een werkgever die deel uitmaakt van een historische TBE waarbij in de TBE bij de andere werkgever(s) het aantal werknemers afneemt (omdat bijvoorbeeld één of meerdere werknemers mee werden overgenomen); het gaat met andere woorden over een meertewerkstelling bij de TBE die echter kleiner is dan het aantal in dienst getreden werknemers bij de werkgever.
De werkgever die 12 opeenvolgende maanden geen werknemers in dienst heeft gehad, moet terug aan de voorwaarden voldoen om in aanmerking te komen voor de doelgroepvermindering eerste aanwervingen voor een 1ste werknemer.
De werkgever die de 12 maanden voorafgaand aan de indienstname geen 'n' werknemers gelijktijdig in dienst heeft gehad ('n' = 2, 3, 4 of 5), kan in aanmerking komen voor de doelgroepvermindering eerste aanwervingen voor een nde werknemer.
Enkel werkgevers uit de privésector die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders, komen in aanmerking. In de bespreking die volgt wordt voor de kwalificatie ‘nieuwe werkgever’ en voor het toekennen van de vermindering, nooit rekening gehouden met:
jongeren tot 31 december van het jaar dat zij 18 worden;
leerlingen in het kader van het alternerend leren zoals bepaald in artikel 1bis van het koninklijk besluit van 28 november 1969;
dienstboden;
gelegenheidsarbeiders in de land- en tuinbouwsector;
gelegenheidswerknemers in de horeca
```

### rsz-first-recruitment-reduction p-c8581a6b2f190570fb5abe80 (cited by lk-1d1ce5e9-7f4d-4128-810d-30c019a9da7e, lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
flexi-jobwerknemers (ook niet met flexi-jobwerknemers met de notie FL in het blok 'tewerkstelling – inlichtingen' in de DmfA)
verenigingswerkers - socioculturele sector en sport - artikel 17
alle andere werknemers die niet onder de socialezekerheidswet van 27 juni 1969 vallen (jobstudenten, IBO'ers, vrijwilligers, bepaalde stagiairs, …).
Voor de doelgroepvermindering eerste aanwervingen is het dus alsof werknemers die tot een van deze categorieën behoren niet bestaan.
Technische bedrijfseenheid (TBE)
Omdat het begrip 'nieuwe werkgever voor een 1ste werknemer' en het bepalen van de rang voor de daarop volgende in dienst genomen werknemers, afhangen van het al dan niet behoren tot een 'simultane' TBE en ook om het begrip 'vervanging' te kunnen plaatsen, is het concept 'TBE' zeer belangrijk. Een omschrijving werd dan ook geïntroduceerd in de regelgeving zelf van de doelgroepvermindering eerste aanwervingen.
Als onderdeel van een TBE worden de juridische entiteiten beschouwd die
gemeenschappelijke personen hebben (sociale band)
werknemers die van de ene juridische entiteit overstappen naar een andere
werknemers die zelfstandig beginnen met dezelfde of een gelijkaardige activiteit
voortgezette ondernemingen met een andere eigenaar maar met (gedeeltelijk) hetzelfde personeel
na faillissement overgenomen werknemers in toepassing van hoofdstuk III van CAO 32bis worden niet mee in rekening genomen om te besluiten dat er een sociale band is; als op een andere manier een sociale band aanwezig is, worden ze wel mee in rekening gebracht bij de tellingen
en gelijkaardige of aanvullende activiteiten hebben, zoals bijvoorbeeld (socio-economische verwevenheid)
bankfilialen die opsplitsen in verschillende filialen – juridische entiteiten
verzelfstandigde informaticadiensten binnen eenzelfde groep
.... .
Het kan gaan over juridische entiteiten die gelijktijdig bestaan of juridische entiteiten die elkaar opvolgen.
Mogelijke elementen die ook kunnen wijzen op een socio-economische verwevenheid zijn:
plaats: wanneer de gebouwen waar de activiteiten worden uitgeoefend op dezelfde plaats of in elkaars nabijheid liggen;
bedrijfsmateriaal: geheel of gedeeltelijk hetzelfde
```

### rsz-first-recruitment-reduction p-8b8d478b836f940b5f2a1141 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
2de kwartaal 2022
B: er wordt geen recht geopend, rang 1 tem 6 is niet meer mogelijk omdat de 10 eerste werknemers rang 1 tem 10 invullen; hier zou het dus gaan om de 11de rang
B: het gaat om de louter mathematische verschuiving van het aantal werknemers van A naar B.
Ranginname historische TBE voortzetting 3
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
5
B
11
10
16
13
opening
recht
6de
```

### rsz-first-recruitment-reduction p-c17a150c55c9bf7536ce6b24 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
1ste kwartaal 2023
B: 4de kan verder toegepast worden.
ranginname historische TBE bijkomende juridische entiteit (splitsing) 1
WG
2022-1
2022-2
2022-3
2022-4
2023-1
A
2
2
2
3
2
B
1
4
2
4
```

### programme-act-i-2002-12-24 p-25dbef82668e7852605714f1 (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 343.<W 2003-12-22/42, art. 49, 006 ; Inwerkingtreding : 01-01-2004> § 1. [4 Voor de toepassing van deze onderafdeling wordt verstaan onder:
1° "datum van indiensttreding": de dag waarop de contractuele arbeidsrelatie aanvangt;
2° "nieuwe werkgever van een eerste werknemer": een werkgever die nooit onderworpen is geweest aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor de tewerkstelling van werknemers andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers of die, sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding voorafgaan, hieraan niet meer onderworpen was en die, op de datum van indiensttreding van de eerste werknemer, geen deel uitmaakt van een simultane technische bedrijfseenheid waar al een werknemer in dienst is; is evenwel geen nieuwe werkgever van een eerste werknemer, de werkgever die deel uitmaakt van een historische technische bedrijfseenheid, en bij wie op de datum van indiensttreding van de eerste werknemer, tevens één of meer werknemers die vervanger zijn in de zin van artikel 344, in dienst treden;
3° "nieuwe werkgever van een n-de werknemer": een werkgever die sedert ten minste twaalf opeenvolgende maanden die de datum van indiensttreding van een n-de werknemer voorafgaan, niet onderworpen is geweest aan de voornoemde wet van 27 juni 1969 voor een gelijktijdige tewerkstelling van meer dan n-1 werknemers, andere dan leerlingen, dienstboden, deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers, en die op de datum van indiensttreding van een n-de werknemer geen deel uitmaakt van een simultane technische bedrijfseenheid waar al n werknemers in dienst zijn;
De Koning verduidelijkt, bij een besluit vastgesteld na overleg in de Ministerraad, hoe de telling van de n-de werknemer bedoeld in het eerste lid, 3°, dient te gebeuren in geval de werkgever deel uitmaakt van een technische bedrijfseenheid;
4° "technische bedrijfseenheid": de eenheid bestaande uit meerdere juridische entiteiten, met een aantoonbare sociale band door middel van minstens één gemeenschappelijk betrokken persoon, ongeacht zijn functie binnen die entiteiten, en met een gemeenschappelijkheid die zich uit in een simultane of historische socio-economische verwevenheid, respectievelijk simultane of historische technische bedrijfseenheid genoemd;
Voor het bepalen van de sociale band bedoeld in het eerste lid, 4°, worden de werknemers, overgenomen in toepassing van hoofdstuk III van CAO 32bis, niet in aanmerking genomen;
5° "simultane technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, in de tijd naast elkaar actief zijn en een sociale band en een socio-economische verwevenheid met elkaar hebben;
6° "historische technische bedrijfseenheid": twee of meer ondernemingen die op de datum van indiensttreding van de nieuwe werknemer voor wie de werkgever de doelgroepvermindering, bedoeld in deze onderafdeling, wenst toe te passen, een sociale band en een voorafgaandelijke socio-economische verwevenheid met elkaar hebben. De verwevenheid van de verschillende entiteiten is beperkt tot een periode van 12 maanden.]4
§ 2. [4 ...]4
§ 3. [4 ...]4
[1 § 3/1. [4 ...]4
§ 3/2. [4 ...]4]1
[3 § 3/3. [4 ...]4]3
§ 4. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat wordt verstaan onder leerlingen, dienstboden [4 , deeltijds leerplichtigen, gelegenheidswerknemers en flexi-jobwerknemers]4.
----------
(1)<W 2013-12-26/09, art. 19, 052; Inwerkingtreding : 01-01-2014>
(2)<W 2015-07-20/13, art. 18, 062; Inwerkingtreding : 01-09-2015>
(3)<W 2015-12-26/04, art. 15, 065; Inwerkingtreding : 01-01-2016>
(4)<W 2021-12-27/01, art. 126, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-e1090602b2acc0bab4a9c0da (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 344.[1 De in artikel 343 bedoelde werkgever kan het voordeel van deze onderafdeling niet genieten wanneer de nieuw in dienst genomen werknemer een werknemer vervangt die in de loop van de twaalfmaanden voorafgaand aan de datum van indiensttreding bij dezelfde technische bedrijfseenheid in dienst was.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat onder vervanger wordt verstaan.]1
----------
(1)<W 2021-12-27/01, art. 127, 098; Inwerkingtreding : 01-01-2022>
```

### programme-act-i-2002-12-24 p-d9d4d5e309033fcbb07a16ee (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 345. (§ 1.) Wanneer de nieuwe werkgever voor de aanwerving van een eerste werknemer van het voordeel geniet zoals bedoeld in artikel 342, dan worden de bijdragen voor de administratiekosten die hij, voor de betrokken werknemer, verschuldigd is aan een erkend sociaal secretariaat voor werkgevers, ten laste genomen door de Rijksdienst voor Sociale Zekerheid volgens de nadere regels en ten belope van de bedragen die zijn bepaald bij koninklijk besluit zolang hij van de voordelen geniet zoals bedoeld in artikel 342. <W 2007-04-27/35, art. 42, 026; Inwerkingtreding : 01-04-2007>
(§ 2. Bij een besluit vastgesteld na overleg in de Ministerraad, kan de Koning, voor de werkgevers van de sectoren die gelegenheidswerknemers tewerkstellen in de zin van de uitvoeringsbesluiten van de wet tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die onderworpen zijn aan het geheel der regelingen als bedoeld in artikel 21, § 1, van de wet van 29 juni 1981 en voor de categorieën van werknemers tewerkgesteld door deze werkgevers die Hij bepaalt, bepalen dat de bijdragen voor de administratiekosten die de werkgever verschuldigd is aan een erkend sociaal secretariaat van werkgevers voor de bedoelde werknemers ten laste worden genomen door de Rijksdienst voor sociale zekerheid volgens de modaliteiten en ten belope van de bedragen die Hij bepaalt. Hij bepaalt eveneens de periode tijdens welke dit voordeel wordt toegekend.) <W 2007-04-27/35, art. 42, 026; Inwerkingtreding : 01-04-2007>
Onderafdeling 5. - Jonge werknemers.
```

### contribution-reductions-royal-decree-2003-05-16 p-311519a2e3962efb0d54aa22 (context by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba)

```text
Art. 15. De toepassing van de doelgroepvermindering voor eerste aanwervingen is beperkt tot de werkgevers van de privé-sector bedoeld in artikel 335 van de wet van 24 december 2002.
```

### programme-act-i-2002-12-24 p-dadb3e8409468677178e2c0b (cited by lk-4e4343ec-da0a-43b9-8482-2ca93f9730ba, lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 342.Voor zover ze kunnen beschouwd worden als nieuwe werkgevers, kunnen de werkgevers bedoeld in artikel 335 aanspraak maken op een doelgroepvermindering tijdens een aantal kwartalen, die gespreid zijn over een periode van een aantal kwartalen, voor eerste aanwervingen van werknemers, en met name voor maximaal [3 vijf]3 werknemers.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de periode waarin de vermindering wordt toegekend en de periode waarin de vermindering moet worden uitgeput.
----------
(1)<W 2015-12-26/04, art. 14, 065; Inwerkingtreding : 01-01-2016>
(2)<W 2023-10-16/03, art. 9, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 104, 123; Inwerkingtreding : 01-07-2026>
```

### programme-act-2026 p-821dbb1eaacf0e73a035722e (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 107. De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad, de overgangsregeling die geldt voor de toepassing van de doelgroepverminderingen voor de aanwervingen van een eerste, tweede en/of derde werknemer die in toepassing van artikel 342 van de programmawet (I) van 24 december 2002, zijn aangevat voor de datum van inwerkingtreding van dit hoofdstuk.
```

### programme-act-2026 p-78993d62a1de8d4d364c39c6 (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 108. Dit hoofdstuk treedt in werking op 1 juli 2026.
HOOFDSTUK 3. - Beperking van de vrijstelling van socialezekerheidsbijdragen boven het RSZ-loonplafond
```

### programme-act-2026 p-fe9d09387da200dce30b8a0c (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 109. Artikel 38, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, gewijzigd bij de wet van 18 juli 2025, wordt aangevuld met een lid, luidende:
"De bepalingen van het tweede tot en met vierde lid zijn niet van toepassing op het loon van betaalde sportbeoefenaars of beroepswielrenners tewerkgesteld door de werkgevers bedoeld in artikel 353bis/16 van de programmawet (I) van 24 december 2002."
```

### programme-act-2026 p-2e4f8b45a5558ad840c3b83c (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### programme-act-2026 p-3d55dcc8a4346241fd3c2485 (cited by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39, lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 104. In artikel 342, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 27 december 2021 en de wet van 16 oktober 2023, wordt het woord "drie" vervangen door het woord "vijf".
```

### programme-act-2026 p-b17c1b122e772fb3a2ca20fe (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 105. In de Franse tekst van artikel 343, § 1, 3°, eerste lid, van dezelfde wet, vervangen bij de programmawet van 27 december 2021, worden de woorden "un engagement simultané" vervangen door de woorden "l'occupation simultanée".
```

### programme-act-i-2002-12-24 p-cea72d2c8017e2047ea51f65 (context by lk-c7e77053-8c61-4952-bbf3-1abb50ff3f39)

```text
Art. 341bis. <Ingevoegd bij W 2003-04-08/33, art. 69; Inwerkingtreding : 27-04-2003> De werkgevers bedoeld in artikel 335 kunnen aanspraak maken op een doelgroepvermindering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die erop volgen naar aanleiding van de aanwerving van een uitkeringsgerechtigde volledige werkloze, een gerechtigde op maatschappelijke integratie of een rechthebbende op financiële maatschappelijke hulp.
De Koning kan, bij een besluit vastgelegd na overleg in de Ministerraad, bepalen wat wordt verstaan onder uitkeringsgerechtigde volledige werkloze, gerechtigde op maatschappelijke integratie en rechthebbende op financiële maatschappelijke hulp.
Art. 341bis_VLAAMS_GEWEST.
<Ingevoegd bij W 2003-04-08/33, art. 69; Inwerkingtreding : 27-04-2003> De werkgevers bedoeld in artikel 335 kunnen aanspraak maken op een doelgroepvermindering tijdens het kwartaal van indienstneming en tijdens een aantal kwartalen die erop volgen naar aanleiding van de aanwerving van een uitkeringsgerechtigde volledige werkloze, een gerechtigde op maatschappelijke integratie of een rechthebbende op financiële maatschappelijke hulp.
De Koning kan, bij een besluit vastgelegd na overleg in de Ministerraad, bepalen wat wordt verstaan onder uitkeringsgerechtigde volledige werkloze, gerechtigde op maatschappelijke integratie en rechthebbende op financiële maatschappelijke hulp.
Art. 341bis_VLAAMS_GEWEST_(TOEKOMSTIG_RECHT).
<Opgeheven bij DVR 2022-01-14/24, art. 58, 103; Inwerkingtreding : 01-07-2025>
Onderafdeling 4. - Eerste aanwervingen.
```

### programme-act-2026 p-827740c8739e22977acf1fae (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### rsz-first-recruitment-reduction-2026-12-08 p-cb44317884cc484316403820 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
36,45 €
kwartalen waarin de vermindering eerste aanwerving werd gevraagd
20011
/
/
Wordt berekend door RSZ
(buiten DMFA)
/
2de werknemer
Vanaf 2016
G14 (1550 €)
5 kwartalen*
3324
/
ja
Datum van aanwerving van de 2de werknemer die het recht op de vermindering heeft geopend
G15 (1050 €)
4 kwartalen*
3325
/
```

### rsz-first-recruitment-reduction-2026-12-08 p-24d1a54234f232e4ce32116f (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
ja
idem
G16 (450 €)
4 kwartalen*
3326
/
ja
idem
3de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3333
/
ja
Datum van aanwerving van de 3de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
8 kwartalen*
3334
/
```

### rsz-first-recruitment-reduction-2026-12-08 p-b9fd4198166e307c838fa719 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3333 / ja idem
G16 (450 €)
4 kwartalen*
3334
/
ja
idem
4de werknemer
In 2016
G15 (1050 €)
5 kwartalen*
3342
/
ja
Datum van aanwerving van de 4de werknemer die het recht op de vermindering heeft geopend
G16 (450 €)
4 kwartalen*
3343
```

### rsz-first-recruitment-reduction-2026-12-08 p-bf83bba60092d4496a432a02 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
/
ja
idem
Vanaf 2017 G15 (1050€) 9 kwartalen* 3342 / ja idem
G16 (450 €)
4 kwartalen*
3343
/
ja
idem
5de werknemer
In 2016
G1 (1000 €)
5 kwartalen*
3352
/
ja
Datum van aanwerving van de 5de werknemer die het recht op de vermindering heeft geopend
G2 (400 €)
4 kwartalen*
```

### rsz-first-recruitment-reduction-2026-12-08 p-9d90a055ab17c48ffafb6043 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
3353
/
ja
idem
Vanaf 2017
G15 (1050€)
9 kwartalen*
3352
/
ja
idem
G16 (450 €)
4 kwartalen*
3353
/
ja
idem
6de werknemer
In 2016
G1 (1000 €)
```

### programme-act-2026 p-7511aeba68caa1e34022c685 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 106. In de Franse tekst van artikel 353ter, tweede lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2004 en vervangen bij de programmawet van 27 december 2021, worden de woorden "le transfert" vervangen door de woorden "l'opération".
```

### programme-act-i-2002-12-24 p-ba7f9f5924f32b7974348962 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 335.De werkgevers die werknemers tewerkstellen die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, kunnen voor elk van de bedoelde werknemers van een trimestriële doelgroepvermindering genieten zodra ze aan de voorwaarden van onderhavige wet voldoen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, voor elke doelgroepvermindering, onder de voorwaarden en volgens de nadere regels die Hij bepaalt :
1° de toepassing van onderhavige wet volledig of gedeeltelijk uitbreiden tot de werkgevers- en werknemerscategorieën van de privé-sector en/of van de openbare sector, die Hij bepaalt;
2° de toepassing van de onderhavige wet volledig of gedeeltelijk beperken tot de werkgevers- en de werknemerscategorieën van de privé-sector en/of van de openbare sector, die Hij bepaalt.
In afwijking van het eerste lid, [1 zijn onderafdelingen 6 en 8]1 van toepassing op de werkgevers en de werknemers die vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven.
----------
(1)<W 2009-06-19/04, art. 2, 033; Inwerkingtreding : 25-06-2009>
```

### programme-act-i-2002-12-24 p-bc16d7332da5307539568bb2 (cited by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 336.[1 § 1. Voor de werknemers voor wie het geheel van de tewerkstellingen bij één en dezelfde werkgever gedurende het kwartaal overeenstemt met volledige kwartaalprestaties, is de doelgroepvermindering gelijk aan een bedrag G per kwartaal. Afhankelijk van de beoogde doelgroep, stemt dit bedrag overeen met een bedrag zoals bepaald in dit artikel en wordt het toegekend gedurende een aantal kwartalen dat bepaald wordt door de Koning, bij een besluit vastgesteld na overleg in de Ministerraad.
G1 is gelijk aan 1 000 euro.
G2 is gelijk aan 400 euro.
G3 is gelijk aan 300 euro.
G4 is gelijk aan 600 euro.
G5 is gelijk aan 750 euro.
G6 is gelijk aan 1 150 euro.
G7 is gelijk aan het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. Artikel 337 is met uitzondering van de ondergrens inzake de globale arbeidsprestaties, niet van toepassing.
G8 is gelijk aan 1 500 euro.
G9 is gelijk aan 800 euro.
G10 is gelijk aan 500 euro.
G11 is gelijk aan 770 euro.
G12 is gelijk aan 726,50 euro.
G13 is gelijk aan het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. In dit geval wordt het bekomen bedrag verminderd met het bedrag van de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van de wet van 29 juni 1981. Artikel 337 is niet van toepassing.
G14 is gelijk aan 1 550 euro.
G15 is gelijk aan 1 050 euro.
G16 is gelijk aan 450 euro.
G17 is gelijk aan 2 400 euro.
G18 is gelijk aan 4 000 euro.
G19 is gelijk aan een percentage, door de Koning te bepalen bij een besluit vastgesteld na overleg in de Ministerraad, van het saldo van de verschuldigde bijdragen bedoeld in artikel 326, eerste lid, dat overblijft na toepassing van artikel 326, tweede, derde, vierde en vijfde lid. Artikel 337 is met uitzondering van de ondergrens inzake de globale arbeidsprestaties, niet van toepassing.
```

### programme-act-i-2002-12-24 p-1bad26eb9ac218f81124bb3d (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
[2 G20 is gelijk aan 3.100 euro.]2
[3 G21 is gelijk aan 2000 euro.]3
§ 2. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, wat moet worden verstaan onder tewerkstelling en onder volledige kwartaalprestaties. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de bedragen van dit artikel wijzigen.]1
----------
(1)<W 2021-12-27/01, art. 124, 098; Inwerkingtreding : 01-01-2022>
(2)<W 2023-10-16/03, art. 8, 106; Inwerkingtreding : 01-01-2024>
(3)<W 2026-05-30/01, art. 103, 123; Inwerkingtreding : 01-07-2026>
```

### contribution-reductions-royal-decree-2003-05-16 p-2141e1486eb9c873b2fc7e61 (context by lk-d993ccb1-e6a9-4b31-9bed-ed0703845710)

```text
Art. 17.Dit hoofdstuk is van toepassing op de werkgevers bedoeld in artikel 26 van de wet van 24 december 1999.
Art. 17_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij BVR 2024-02-23/18, art. 2, 077; Inwerkingtreding : 01-07-2024>
Art. 17_WAALS_GEWEST.
<Opgeheven bij BVR 2024-02-23/18, art. 2, 077; Inwerkingtreding : 01-07-2024>
Art. 17_VLAAMS_GEWEST.
<Opgeheven bij BVR 2024-02-23/18, art. 2, 077; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-06b84144933b9151e3ec49ff (context by lk-125e7a3c-5b54-40f5-9177-6df828745f37)

```text
Art. 54ter.<Ingevoegd bij KB 2006-06-22/50, art. 1; Inwerkingtreding : 01-01-2006> § 1. Onverminderd de burgerlijke sancties bedoeld in de artikelen 54 en 54bis, is de werkgever [1 of de curator]1 bij gebrek aan aangifte of in geval van onvolledige of onjuiste aangifte een forfaitaire vergoeding van 50 euro verschuldigd voor de ambtshalve opmaak door de ambtenaren bedoeld in artikel 31 van de wet of de ambtshalve rechtzetting van de kwartaalaangifte door de ambtenaren bedoeld in artikel 31 van de wet of door de binnendiensten van de Rijksdienst. Deze forfaitaire vergoeding wordt vermeerderd met een vergoeding van 4 euro per ontbrekende tewerkstellingslijn of per tewerkstellingslijn waarvoor het in aanmerking te nemen loon is gewijzigd.
Voor de toepassing van dit artikel en van artikel 55 wordt verstaan onder :
1° onvolledige aangifte : een aangifte waarvoor, zes maanden na het einde van het betrokken kwartaal, één of meerdere tewerkstellingslijnen ontbreken en waarvoor het aantal natuurlijke personen waarvoor deze tewerkstellingslijnen ontbreken ten minste 5 % vertegenwoordigt van het totaal aantal natuurlijke personen vermeld in de aangifte;
2° onjuiste aangifte : een aangifte waarvoor zes maanden na het einde van het betrokken kwartaal elementen ontbreken van het loon dat in aanmerking dient te worden genomen voor de berekening van de socialezekerheidsbijdragen, waarbij deze ontbrekende elementen van het in aanmerking te nemen loon minstens 5 % vertegenwoordigen van de totale loonmassa vermeld in de aangifte;
3° " ambtshalve " : elke opmaak of rechtzetting die niet worden uitgevoerd door, op het initiatief van of op vraag van de werkgever of zijn lasthebber [1 , of, in geval van faillissement, op het initiatief van of op vraag van de curator.]1.
§ 2. Wanneer de kwartaalaangifte en de vereiste bijlagen niet binnen de termijn bedoeld in het artikel 33 of in artikel 35bis worden ingediend bij de Rijksdienst voor sociale zekerheid, is de werkgever [1 of de curator]1 een forfaitaire vergoeding van 495,79 euro verschuldigd, vermeerderd met 247,89 euro per schijf van 24.789,35 euro aan bijdragen boven 49.578,70 euro.
[2 ...]2
Dezelfde bedragen zijn van toepassing als de Rijksdienst voor sociale zekerheid vaststelt dat de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 gewoonlijk een onvolledige of onjuiste aangifte overmaakt. Hij zal de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 per aangetekende brief verwittigen en zal vervolgens de forfaitaire vergoeding toepassen voor het of de volgende kwartalen als de werkgever of zijn mandataris [1 of de curator die in de hoedanigheid van werkgever de activiteiten voortzet]1 in dezelfde fout vervalt.
----------
(1)<KB 2010-02-21/19, art. 1, 147; Inwerkingtreding : 01-04-2010>
(2)<KB 2018-03-18/08, art. 7, 199; Inwerkingtreding : 01-01-2016>
```

### rsz-royal-decree-1969 p-f18c1c947fd3f764a3caf647 (cited by lk-125e7a3c-5b54-40f5-9177-6df828745f37)

```text
Art. 55.§ 1. (De Rijksdienst voor maatschappelijke zekerheid mag, onder de voorwaarden bepaald door zijn beheerscomité, en goedgekeurd door de Minister van Sociale Voorzorg, afzien van de toepassing van de bijdrageopslagen en de verwijlintresten, bedoeld bij artikel 54, eerste lid, wanneer de bijdragen betaald werden vóór het einde van [5 de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5.
Onder dezelfde voorwaarden kan hij afzien van de toepassing van de vergoeding, bedoeld (bij artikel 54ter, § 2), wanneer de kwartaalaangifte en haar bijlagen ingediend werden vóór het einde van [5 de tweede maand die volgt op het kwartaal waarop ze betrekking hebben]5. (Onder dezelfde voorwaarden kan hij afzien van de vaste vergoeding, bedoeld in artikel 54bis.) <KB 2000-07-18/40, art. 3, 1°, 092; Inwerkingtreding : 01-10-2000> <KB 2006-06-22/50, art. 2, 1°, 129; Inwerkingtreding : 01-01-2006>
(Hij mag afzien van de betaling van de burgerlijke sancties bedoeld bij de voorgaande leden en bij artikel 54, vijfde lid, wanneer de werkgever [2 of de curator]2 aantoont dat hij wegens behoorlijk bewezen overmacht, onmogelijk zijn verplichtingen heeft kunnen nakomen binnen de vastgestelde termijn.)) <KB 23-01-1974, art. 1> <KB 1999-07-01/47, art. 3, 086; Inwerkingtreding : 01-01-2000>
§ 2. Wanneer de werkgever [2 of de curator]2 het bewijs levert dat de niet-betaling van de bijdragen binnen de reglementaire termijnen aan uitzonderlijke omstandigheden is toe te schrijven, kan de Rijksdienst voor maatschappelijke zekerheid het bedrag van de bijdrageopslagen (en/of de vaste vergoeding bedoeld in artikel 54bis) met ten hoogste 50 pct. en het bedrag van de nog verschuldigde verwijlintresten met ten hoogste 25 pct. verminderen. Dit kan hij nochtans enkel nadat de werkgever [2 of de curator]21 alle vervallen sociale zekerheidsbijdragen heeft betaald [1 behalve wanneer de vrij te stellen periode bijdragen betreft die vervallen in de drie eerste kwartalen 2009 en die het voorwerp uitmaken van betalingstermijnen toegestaan bij toepassing van artikel 43octies en volgende van dit besluit.]1 <KB 2000-07-18/40, art. 3, 2°, 092; Inwerkingtreding : 01-10-2000>
(Insgelijks, indien de werkgever [2 of de curator]2 het bewijs levert van uitzonderlijke omstandigheden, dat het laattijdig indienen van de aangifte of het indienen van een onvolledige of onjuiste aangifte rechtvaardigt, kan de Rijksdienst voor sociale zekerheid het bedrag van de forfaitaire vergoedingen bedoeld in artikel 54ter met ten hoogste 50 p.c. verminderen. De uitoefening van deze mogelijkheid is weliswaar onderworpen aan het indienen en voorafgaande betaling door de werkgever [2 of de curator]2 van alle vervallen sociale zekerheidsbijdragen.) <KB 2006-06-22/50, art. 2, 2°, 129; Inwerkingtreding : 01-01-2006>
[3 Insgelijks, indien de werkgever of de curator het bewijs levert van uitzonderlijke omstandigheden die het niet indienen van de aangifte of het indienen van een onvolledige of onjuiste aangifte voor één of meerdere voertuigen onderworpen aan de solidariteitsbijdrage rechtvaardigen, kan de Rijksdienst voor Sociale Zekerheid het bedrag van de forfaitaire vergoeding bedoeld in artikel 38, § 3quater, 10°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers met ten hoogste 50 p.c. verminderen. De Rijksdienst voor Sociale Zekerheid kan van deze mogelijkheid slechts gebruik maken indien de werkgever of de curator vooraf alle vervallen socialezekerheidsbijdragen heeft betaald en een aangifte daartoe heeft ingediend.]3
§ 3. [1 De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en/of de vaste vergoeding bedoeld in artikel 54bis en van het bedrag van de nog verschuldigde verwijlinteresten met 25 pct., voor zover deze betrekking hebben op de bijdragen vervallen tijdens de drie eerste kwartalen 2009, kunnen door de Rijksdienst voor Sociale Zekerheid op respectievelijk 100 pct. en 50 pct. worden gebracht:]1
1° wanneer de werkgever [2 of de curator]2, ter verantwoording, het bewijs levert dat op het ogenblik dat de schuld eisbaar werd, hij een vaste en eisbare schuldvordering bezat ten opzichte van het Rijk, een provincie of provinciale openbare instelling, een gemeente, een vereniging van gemeenten, een gemeentelijke of intercommunale openbare instelling of een instelling van openbaar nut beoogd bij artikel 1 van de wet van 16 maart 1954 betreffende de controle op sommige instellingen van openbaar nut of een maatschappij beoogd bij artikel 24 van dezelfde wet, ingevoegd bij het koninklijk besluit nr. 88 van 11 november 1967;
2° wanneer zijn beheerscomité bij een met eenparigheid van stemmen getroffen gemotiveerde beslissing, aanvaardt dat zulke vermindering, wegens dwingende billijkheidsredenen (of wegens dringende redenen van nationaal of gewestelijk economisch belang) bij wijze van uitzondering, verantwoord is. <KB 5-11-1971, art. 1>
[1 Wanneer de Rijksdienst het bedrag van de verschuldigde verwijlintresten vermindert, wordt rekening gehouden met de Euribor-rentevoet 1 jaar opdat, na toepassing van de vrijstelling, de nog verschuldigde verwijlintresten altijd hoger zouden liggen dan de rentevoet.]1
[5 § 3/1. De vermindering met 50 pct. van het bedrag van de bijdrageopslagen en van de vaste vergoeding bedoeld in artikel 54bis kan door de Rijksdienst voor Sociale Zekerheid op 100 pct. worden gebracht wanneer de werkgever, die zijn bijdragen niet gewoonlijk buiten de termijnen vastgesteld bij de artikelen 34, 35bis, § 1, eerste lid, en 41, § 1, lid 3 van genoemd koninklijk besluit van 28 november 1969 betaald heeft en die door het niet-betalen binnen de vastgestelde termijn van de voor bedoeld kwartaal aangegeven bijdragen de regelmatige financiering van de sociale zekerheidsregeling niet schaadt, voor een gegeven kwartaal (K), de bijdragen die betrekking hebben op dit kwartaal (K) heeft betaald voor het einde van de derde maand die volgt op het kwartaal en die de bijdragen voor het volgend kwartaal (K+1) heeft betaald binnen de termijnen vastgesteld bij de artikelen 34, 35bis, § 1, eerste lid en 41, § 1, derde lid.]5
(§ 4. De voornoemde vermindering met 50 p.c. van het bedrag van de forfaitaire vergoedingen bedoeld in artikel 54ter kan door de Rijksdienst voor sociale zekerheid op 100 p.c. worden gebracht wanner zijn Beheerscomité bij een met eenparigheid van stemmen getroffen gemotiveerde beslissing, aanvaardt dat zulke vermindering, wegens dwingende redenen van billijkheid, bij wijze van uitzondering, verantwoord is.) <KB 2006-06-22/50, art. 2, 3°, 129; Inwerkingtreding : 01-01-2006>
[4 § 5. De voornoemde vermindering met 50 p.c. van het bedrag van de forfaitaire vergoeding bedoeld in artikel 38, § 3quater, 10°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers kan door de Rijksdienst voor Sociale Zekerheid op 100 p.c. worden gebracht wanneer zijn Beheerscomité bij een met eenparigheid van stemmen getroffen gemotiveerde beslissing, aanvaardt dat zulke vermindering, wegens dwingende redenen van billijkheid, bij wijze van uitzondering, verantwoord is.]4
----------
(1)<KB 2009-02-13/35, art. 3, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-21/19, art. 2, 147; Inwerkingtreding : 01-04-2010>
(3)<KB 2011-10-25/06, art. 1, 152; Inwerkingtreding : 23-11-2011>
(4)<KB 2011-10-25/06, art. 2, 152; Inwerkingtreding : 23-11-2011>
(5)<KB 2013-12-04/06, art. 1, 163; Inwerkingtreding : 01-10-2013>
```

### rsz-royal-decree-1969 p-fcd5fba816247e35e85bd6a4 (context by lk-125e7a3c-5b54-40f5-9177-6df828745f37)

```text
Art. 56. (opgeheven) <KB 23-01-1974, art. 2>
HOOFDSTUK VI. _ Inrichting en werking van de Rijksdienst voor maatschappelijke zekerheid.
```

### rsz-royal-decree-1969 p-bc2c13f68cc4a54755c32192 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
d) de vergoeding voor de werknemer die overgaat van een voltijdse naar een 4/5de tewerkstelling, is enkel vrijgesteld van sociale zekerheidsbijdragen indien de werknemer de leeftijd van 60 jaar heeft bereikt;
e) het bedrag van de vergoeding mag niet hoger zijn dan het loonverlies dat de werknemer heeft geleden ingevolge de maatregelen in het kader van de verlichting van de werklast en niet tot gevolg hebben dat het nettoloon van de werknemer hoger is dan voor de verlichting van de werklast;
f) deze vergoeding wordt geïndexeerd volgens het algemeen geldende indexeringsmechanisme dat binnen die onderneming van toepassing is. Het aldus berekende bedrag wordt op de hogere euro afgerond;]7
[8 23° het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992).]8
[10 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsvergoeding bedoeld in artikel 3, eerste lid, 2°, van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 9, § 3, van voormelde wet van 30 maart 2018;]10
[12 Het voordeel bedoeld in artikel 38, § 1, eerste lid, 14°, b) van het Wetboek van de inkomstenbelastingen 1992 (WIB 1992) dat wordt betaald of toegekend aan een werknemer met een mobiliteitsbudget bedoeld in artikel 3, § 1, 2° van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget wordt als loon beschouwd voor de berekening van de socialezekerheidsbijdragen, behalve in het geval voorzien in artikel 10, § 3, van de voormelde wet van 17 maart 2019;]12
24° [19 de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 52, § § 1 en 2, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie;]19
[20 25° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 12 december 2021 tot uitvoering van het sociaal akkoord in het kader van de interprofessionele onderhandelingen voor de periode 2021-2022.
De bijkomende gepresteerde overuren in toepassing van artikel 52, § 1, van de wet van 20 december 2020 houdende tijdelijke ondersteuningsmaatregelen ten gevolge van de COVID-19-pandemie, tijdens de periode van 1 januari 2021 tot en met 30 september 2021, die niet worden aangemerkt als loon in toepassing van 24° van deze paragraaf, worden in mindering gebracht op de bijkomende overuren die niet worden aangemerkt als loon in toepassing van het eerste lid, voor wat betreft de periode van 1 januari 2021 tot en met 31 december 2021;]20
[24 26° het bedrag van de vergoeding voortkomende uit:
- de overdracht of de verlening van een licentie door de oorspronkelijke rechthebbende van auteursrechten en naburige rechten, alsook van de wettelijke en verplichte licenties die bij wet zijn geregeld, bedoeld in boek XI, titel 5, van het Wetboek van economisch recht of in analoge bepalingen van buitenlands recht;
- die betrekking hebben op originele werken van letterkunde of kunst zoals bedoeld in artikel XI.165 van het Wetboek van economisch recht of op prestaties van uitvoerende kunstenaars zoals bedoeld in artikel XI.205 van hetzelfde Wetboek;
- met het oog op de exploitatie of het daadwerkelijk gebruik van deze rechten, behalve in het geval van een gebeurtenis veroorzaakt buiten de wil van de overeenkomstsluitende partijen, overeenkomstig de eerlijke beroepsgebruiken, door de verkrijger, de licentiehouder of een derde;
- op voorwaarde dat de voormelde oorspronkelijke rechthebbende beschikt over een kunstwerkattest als bedoeld in artikel 6 van de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, of in analoge bepalingen of met gelijkaardige gevolgen heeft genomen door een andere lidstaat van de Europese Economische Ruimte; of
- bij gebrek daaraan, dat de rechthebbende in het kader van de overdracht of de verlening van een licentie in overeenstemming met de eerste drie streepjes deze rechten overdraagt of in licentie geeft aan een derde voor mededeling aan het publiek, voor openbare uitvoering of opvoering, of voor reproductie.
Volgende voorwaarden zijn van toepassing op de in het eerste lid vermelde vergoeding:
a) tijdens de periode van de vier kwartalen van het kalenderjaar, mag het bedrag van de toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten, ten hoogste 30 pct. bedragen van de som van:
- het totaalbedrag van het loon onderworpen aan socialezekerheidsbijdragen waarop de werknemer recht heeft;
- het totaalbedrag van de door de werkgever aan de betrokken werknemer toegekende vergoedingen voor de overdracht of het in licentie geven van auteursrechten en naburige rechten;
indien het bedrag van de toegekende vergoedingen meer bedraagt dan 30 pct. van de bovenvermelde som, dan wordt het bedrag dat deze 30 pct. overschrijdt onderworpen aan socialezekerheidsbijdragen;
```

### rsz-royal-decree-1969 p-507ce632e278c8bd3e3a9d41 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
b) zowel het loon als de vergoeding voor de overdracht of het in licentie geven van de rechten zijn op een marktconforme manier vastgesteld. De werkgever houdt de bewijstukken van de verschillende beoordelingselementen ter beschikking van de Rijksdienst voor sociale zekerheid;
c) het bedrag van de vergoeding wordt vermeld in de kwartaalaangifte aan de Rijksdienst voor Sociale Zekerheid van het kwartaal waarin de vergoeding wordt toegekend.
[26 De aldus toegekende vergoeding wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien ze werd of wordt]26 verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, [26 ...]26 behalve indien aan volgende voorwaarden cumulatief is voldaan:
- de werkgever heeft voor deze werknemer deze vergoeding als roerende inkomsten, bedoeld in artikel 17, § 1, 5°, van het WIB 92, aangegeven in de personenbelasting voor het belastbaar tijdperk 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie;
- het bedrag van de vergoeding is beperkt tot het kleinste van volgende bedragen voor het jaar 2022 of 2021, 2020, 2019 of 2018 in geval van regularisatie:
o het bedrag in de personenbelasting als roerende inkomsten bedoeld in artikel 17, § 1, 5°, WIB 92, aangegeven;
o het verschil tussen de vergoeding die bij de fiscus en de vergoeding die bij de RSZ werd aangegeven als tegenprestatie voor de geleverde arbeid verricht in uitvoering van de arbeidsovereenkomst;
- de werkgever geeft voor eind 2023 het om te zetten bedrag bij de RSZ aan en legt op verzoek het bewijs van het omgezette bedrag voor;]24
[25 27° de netto-vergoedingen voor de 120 bijkomende overuren die gepresteerd zijn in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024;]25
[29 28° de prijzen toegekend door de organisatoren van sportwedstrijden aan betaalde sportbeoefenaars wegens het behalen van een bepaald individueel resultaat, voor zover volgende voorwaarden vervuld zijn:
a) het recht op de prijzen wordt uitsluitend door de organisator van de sportwedstrijd toegekend;
b) de organisator draagt de volledige financiële last van de prijzen;
c) het bedrag en de verdeling van de prijzen in functie van het resultaat van een individuele prestatie van een sportbeoefenaar worden vóór de aanvang van de wedstrijd door de organisator vastgelegd;
d) de prijs wordt rechtstreeks aan de individuele sportbeoefenaar betaald door de organisator van de sportwedstrijd, hetzij door een vereniging zonder winstuitkeringsdoel die de organisatie, de promotie en/of de verspreiding van sport tot doel heeft en enkel als tussenpersoon optreedt tussen de organisator en de sporter voor het uitkeren van de prijs.
Het vorige lid is eveneens van toepassing indien de individuele sportbeoefenaar de prijzen nadien deelt met ploeggenoten of medewerkers van zijn ploeg.
De prijs wordt toch als loon voor de berekening van de socialezekerheidsbijdragen aangemerkt, indien hij werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid.]29
[33 29° de netto-vergoedingen voor de 240 overuren die gepresteerd zijn in toepassing van artikel 25bis van de Arbeidswet van 16 maart 1971 en voor 360 overuren die gepresteerd zijn in toepassing van artikel 31/1 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken.
Het aantal overuren bedoeld in artikel 31, eerste lid, van voornoemde wet van 16 november 2015 waarvoor een vrijstelling wordt verleend in toepassing van artikel 14, § 3bis, van voornoemde wet van 27 juni 1969, wordt in mindering gebracht van het aantal overuren waarvoor bij toepassing van het eerste lid een vrijstelling kan worden verleend.
In afwijking van het eerste lid moeten de overuren gepresteerd tussen 1 januari 2026 en 31 maart 2026 in toepassing van artikel 2, § § 1 en 2, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 in mindering worden gebracht van het aantal in 2026 vrijgestelde overuren bedoeld in het eerste lid.]33
----------
```

### rsz-royal-decree-1969 p-8363fba96cb38cd32bd592c3 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
(1)<KB 2009-02-13/35, art. 1, 142; Inwerkingtreding : 01-01-2009>
(2)<KB 2010-02-03/11, art. 1, 146; Inwerkingtreding : 01-01-2010>
(3)<KB 2010-06-17/11, art. 1, 148; Inwerkingtreding : 01-01-2010>
(4)<KB 2013-09-24/02, art. 1, 160; Inwerkingtreding : 01-10-2013>
(5)<KB 2013-12-21/30, art. 1, 167; Inwerkingtreding : 01-10-2013>
(6)<KB 2013-12-21/30, art. 2, 167; Inwerkingtreding : 01-10-2013>
(7)<KB 2018-01-09/11, art. 1, 196; Inwerkingtreding : 01-01-2018>
(8)<KB 2018-02-07/06, art. 1, 197; Inwerkingtreding : 01-01-2017>
(9)<KB 2018-07-03/02, art. 1, 201; Inwerkingtreding : 01-01-2017>
(10)<KB 2018-11-16/04, art. 1, 202; Inwerkingtreding : 01-01-2018>
(11)<KB 2018-12-12/05, art. 1, 203; Inwerkingtreding : 01-01-2019>
(12)<KB 2019-05-02/05, art. 1, 205; Inwerkingtreding : 01-03-2019>
(13)<KB 2020-03-26/12, art. 1, 210; Inwerkingtreding : 01-05-2020>
(14)<KB 2020-05-20/10, art. 1, 211; Inwerkingtreding : 01-03-2020>
(15)<KB 2020-06-05/12, art. 1, 212; Inwerkingtreding : 01-04-2020; Opheffing : 30-06-2020>
(16)<KB 2020-12-22/17, art. 1, 216; Inwerkingtreding : 01-11-2020>
(17)<KB 2020-12-28/04, art. 3, 217; Inwerkingtreding : 01-10-2020; Opheffing : 31-03-2021>
(18)<KB 2021-05-18/06, art. 1, 218; Inwerkingtreding : 01-04-2021; Opheffing : 30-06-2021>
(19)<KB 2021-08-14/11, art. 1, 220; Inwerkingtreding : 01-07-2021; Opheffing : 30-09-2021>
(20)<KB 2022-01-23/01, art. 1, 227; Inwerkingtreding : 01-07-2021>
```

### rsz-royal-decree-1969 p-99e3eef37f1c437e07ceb8fe (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
(21)<KB 2022-02-14/05, art. 2, 228; Inwerkingtreding : 01-01-2022>
(22)<KB 2022-03-17/08, art. 1, 229; Inwerkingtreding : 01-01-2022>
(23)<W 2022-07-20/13, art. 2, 232; Inwerkingtreding : 18-08-2022>
(24)<KB 2023-04-07/03, art. 1, 238; Inwerkingtreding : 01-01-2023>
(25)<KB 2023-09-15/03, art. 1, 240; Inwerkingtreding : 01-07-2023>
(26)<KB 2023-09-27/02, art. 1, 241; Inwerkingtreding : 01-01-2023>
(27)<KB 2024-01-31/06, art. 1, 246; Inwerkingtreding : 01-01-2024>
(28)<KB 2024-03-21/19, art. 1, 249; Inwerkingtreding : 01-01-2024>
(29)<KB 2024-04-09/10, art. 1, 250; Inwerkingtreding : 29-04-2024>
(30)<KB 2024-05-18/04, art. 1, 251; Inwerkingtreding : 01-07-2024>
(31)<KB 2025-10-19/03, art. 1, 255; Inwerkingtreding : 01-12-2024>
(32)<KB 2026-01-14/07, art. 1, 257; Inwerkingtreding : 01-10-2025>
(33)<KB 2026-07-09/06, art. 1, 260; Inwerkingtreding : 01-04-2026>
```

### rsz-royal-decree-1969 p-d34f6e5d72c90a30c98b5148 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19bis.[1 § 1. Het voordeel toegekend onder de vorm van een maaltijdcheque wordt als loon beschouwd.
Indien een maaltijdcheque werd of wordt verleend ter vervanging of ter omzetting van loon, premies, voordelen in natura of enig ander voordeel of een aanvulling hierbij, al dan niet bijdrageplichtig voor de sociale zekerheid, is § 2 niet toepasselijk. § 2 is echter wel toepasselijk op maaltijdcheques die worden verleend ter vervanging of ter omzetting van ecocheques die niet bijdrageplichtig voor de sociale zekerheid zijn.
Onverminderd § 2 worden de maaltijdcheques voor dagen waarvoor de werknemer het voordeel van artikel 19, § 2, 11° geniet, als loon beschouwd, tenzij die maaltijdcheques integraal worden aangewend om dat voordeel te verwerven.
Een maaltijdcheque mag niet gecumuleerd worden met een onkostenvergoeding voor een zelfde maaltijd voor dezelfde dag.
§ 2. Opdat zij niet als loon worden beschouwd, moeten elektronische maaltijdcheques terzelfder tijd aan alle volgende voorwaarden voldoen :
1° de toekenning van de maaltijdcheque moet vervat zijn in een collectieve arbeidsovereenkomst op sectorieel vlak of op ondernemingsvlak. Kan dergelijke overeenkomst niet worden gesloten bij gebrek aan een syndicale delegatie of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan mag de toekenning geregeld worden door een individuele overeenkomst. Deze overeenkomst moet schriftelijk zijn en het bedrag van de maaltijdcheque mag niet hoger zijn dan dat toegekend bij collectieve arbeidsovereenkomst in dezelfde onderneming, die de hoogste nominale waarde van de maaltijdcheque bepaalt.
Al de maaltijdcheques toegekend zonder collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst, of ingevolge een collectieve arbeidsovereenkomst of schriftelijke individuele overeenkomst die niet conform is met de voorwaarden vastgesteld bij deze paragraaf, worden als loon beschouwd;
2° het aantal toegekende maaltijdcheques moet gelijk zijn aan het aantal dagen waarop de werknemer normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust verricht. Ondernemingen waarin gelijktijdig, hetzij voor prestaties van voltijdse werknemers, hetzij voor prestaties van deeltijdse werknemers, hetzij voor beide, verschillende arbeidsregelingen van toepassing zijn en die inzake meerprestaties verplicht zijn om artikel 26bis van de arbeidswet van 16 maart 1971 toe te passen, kunnen dit aantal dagen berekenen door het aantal uren normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust die de werknemer tijdens het kwartaal heeft gepresteerd, te delen door het normale aantal uren per dag van de maatpersoon. Indien deze bewerking een decimaal getal oplevert, wordt het afgerond op de hogere eenheid. Indien het aldus verkregen getal groter is dan het maximum aantal werkbare dagen van de maatpersoon in het kwartaal, wordt het tot dit laatste beperkt. Ondernemingen die deze berekeningswijze willen toepassen moeten dat vaststellen bij collectieve arbeidsovereenkomst of, voor de ondernemingen die noch een ondernemingsraad noch een comité voor preventie en bescherming op het werk noch een syndicale delegatie hebben opgericht, in het arbeidsreglement; deze collectieve arbeidsovereenkomst of dit arbeidsreglement bepaalt tevens het normale aantal uren per dag van de maatpersoon en de wijze waarop het maximum aantal werkbare dagen van de maatpersoon in het kwartaal wordt berekend.
De elektronische maaltijdcheques worden iedere maand, in één of meer keren, gecrediteerd op de maaltijdchequerekening van de werknemer in functie van het aantal dagen van die maand waarop de werknemer vermoedelijk prestaties zal verrichten, zoals bedoeld in het voorgaand lid. De elektronische maaltijdcheques worden geacht te zijn toegekend aan de werknemer op het moment waarop diens maaltijdchequerekening wordt gecrediteerd. Uiterlijk de laatste dag van de eerste maand die volgt op het kwartaal wordt het aantal cheques in overeenstemming gebracht met het aantal dagen waarop de werknemer tijdens het kwartaal prestaties heeft verricht zoals bepaald in het voorgaande lid.
De maaltijdchequerekening is een databank waarop voor een werknemer een aantal elektronische maaltijdcheques zullen worden opgeslagen en die beheerd wordt door een uitgever erkend volgens de modaliteiten voorzien in het koninklijk besluit van 12 oktober 2010 [8 tot vaststelling van de erkenningsvoorwaarden en erkenningsprocedure voor uitgevers van maaltijd-, sport/cultuur-, eco-, en consumptiecheques in een elektronische vorm, tot uitvoering van artikelen 183 tot 185 van de wet van 30 december 2009 houdende diverse bepalingen]8.
De maaltijdcheques die het aantal dagen normale werkelijke arbeid, meerprestaties zonder inhaalrust, meerprestaties mits inhaalrust en andere meerprestaties mits inhaalrust van de werknemer overschrijden worden als loon beschouwd; indien de werknemer minder cheques ontvangt dan het totaal van deze dagen, wordt het bedrag van de werkgeverstussenkomst in de te weinig ontvangen cheques als loon beschouwd. De vaststelling van het aantal maaltijdcheques dat te veel of te weinig werd toegekend, gebeurt op basis van de toestand bij het verstrijken van de eerste maand die volgt op het kwartaal waarop de maaltijdcheques betrekking hebben;
3° de maaltijdcheque wordt op naam van de werknemer afgeleverd; deze voorwaarde wordt geacht te zijn vervuld als de toekenning ervan en de daarop betrekking hebbende gegevens (aantal maaltijdcheques, brutobedrag van de maaltijdcheques verminderd met het persoonlijk aandeel van de werknemer) voorkomen op de individuele rekening van de werknemer, overeenkomstig de reglementering betreffende het bijhouden van de sociale documenten.
Al de maaltijdcheques toegekend zonder dat deze voorwaarde vervuld is worden als loon beschouw
[... 2747 more characters]
```

### labour-act-1971 p-aed6f064a130d2550d5d5ae8 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 25. <KBN225 07-12-1983, art. 4> Om het hoofd te bieden aan een buitengewone vermeerdering van werk mogen de grenzen, vastgesteld bij of krachtens de bepalingen van deze afdeling, overschreden worden ingevolge een toelating verleend door de door de Koning aangewezen ambtenaar, mits akkoord van de vakbondsafvaardiging van de onderneming wanneer er een bestaat.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### flexi-job-act-2015-11-16 p-f1c160fcdf42a9afa201be99 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 31.De [1 91 uren]1 als bedoeld in [1 artikel 26bis, § 2bis, eerste lid]1, van de arbeidswet van 16 maart 1971, die op vraag van de werknemer niet moeten worden ingehaald, worden verhoogd tot 300 uren per kalenderjaar bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het paritair comité voor het hotelbedrijf (PC 302).
Zij worden verhoogd tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.
----------
(1)<W 2016-08-03/17, art. 25, 003; Inwerkingtreding : 01-01-2016>
```

### flexi-job-act-2015-11-16 p-df8bf2bbf90f3a6131585f5e (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 31/1.[1 De [2 360 uren]2 bedoeld in artikel 25bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971 worden verhoogd tot [2 450 uren]2 bij de werkgevers of, in geval van uitzendarbeid, bij de gebruikers van wie de activiteit ressorteert onder het Paritair Comité voor het hotelbedrijf (PC 302), die in elke plaats van uitbating gebruik maken van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit hebben aangegeven bij de belastingadministratie.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 49, 007; Inwerkingtreding : 15-02-2018>
(2)<W 2026-05-18/09, art. 4, 018; Inwerkingtreding : 01-04-2026>
```

### flexi-job-act-2015-11-16 p-777b6cbeaf69a9d8960a0eaa (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 32.
<Opgeheven bij W 2026-05-18/09, art. 5, 018; Inwerkingtreding : 01-04-2026>
```

### flexi-job-act-2015-11-16 p-507279eb7cb6f93a361ae698 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 30. Artikel 52, 3°, van hetzelfde Wetboek, laatstelijk gewijzigd bij de wet van 21 december 2007, wordt aangevuld met een bepaling onder e), luidende :
"e) de bijzondere bijdragen die verschuldigd zijn krachtens artikel 38, § 3sexdecies, eerste lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.".
Afdeling 6. - Verhoging overuren
```

### social-security-act-1969 p-810194da1ba63880aac46468 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 13. De Rijksdienst voor maatschappelijke zekerheid mag een mechanografische dienst oprichten en die ter beschikking stellen van de instellingen bedoeld bij artikel 19. Hij kan zich eveneens verenigen met genoemde instellingen met het oog op de oprichting ervan. De werkingskosten van deze dienst worden onder die verschillende instellingen verdeeld.
Deze Rijksdienst kan eveneens de uitvoering van mechanografische werkzaamheden aan een private instelling toevertrouwen, op voorwaarde dat hij bij deze instelling over een permanent vertegenwoordiger beschikt, die met het regelmatig toezicht op deze voor zijn rekening uitgevoerde werkzaamheden wordt belast. Het Beheerscomité van de Rijksdienst duidt die permanente vertegenwoordiger aan onder de leidende ambtenaren van die dienst en met de goedkeuring van de Minister die de sociale voorzorg in zijn bevoegdheid heeft. (...) <W 1996-04-29/32, art. 133, 011; Inwerkingtreding : 01-01-1999>
HOOFDSTUK III. - BIJDRAGEN VOOR SOCIALE ZEKERHEID.
Afdeling 1. - Berekening van de bijdragen.
```

### social-security-act-1969 p-8376d1754d4c32ad1275def3 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 14.§ 1. De bijdragen voor sociale zekerheid worden berekend op grond van het loon van de werknemer.
§ 2. Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij in Ministerraad overlegd besluit, verruimen of beperken.
§ 3. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het bedrag bepaald in artikel 38, § 3novies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.) <W 2008-07-24/35, art. 166, 037; Inwerkingtreding : 01-01-2008>
[2 § 3bis. Het flexiloon als bedoeld in [3 artikel 3, 2°]3, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]2
[4 § 3ter. De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 § 3quater. Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 § 4. Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover zij beschikt.]1
----------
(1)<W 2009-12-23/04, art. 64, 039; Inwerkingtreding : 01-01-2010>
(2)<W 2015-11-16/05, art. 14, 059; Inwerkingtreding : 01-12-2015>
(3)<W 2015-12-26/03, art. 94, 060; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 19, 069; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 19, 073; Inwerkingtreding : 01-03-2019>
```

### social-security-act-1969 p-f9f25d3289a96e8c88a923d4 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 15. (De bijdragen worden berekend naargelang van het onderscheid bepaald bij artikel 17 op het geheel of een gedeelte van het loon. In het laatste geval zijn de grenzen tot waar het loon wordt in aanmerking genomen vastgesteld op (16 375 F, 27 075 F en 34 500 F) per maand. Deze bedragen evenals de grenzen die voortvloeien uit de toepassing van de in artikel 17 bedoelde herwaarderingscoëfficiënten kunnen, naargelang van de economische noodwendigheden en na advies van de Nationale Arbeidsraad, door de Koning bij een in Ministerraad overlegd besluit worden gewijzigd.) <W 24-12-1974, art. 1> <W 08-08-1980, art. 124, § 1>
De Koning kan andere grenzen bepalen, wanneer het loon slaat op een arbeidsperiode die niet met de maand samenvalt, zonder dat echter de verschuldigde bijdragen op een bedrag mogen slaan dat per kalenderjaar de som overschrijdt van de maandloongrenzen van dit jaar.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-0a4a897a5d43b75bb4ddeacf (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
TITEL 2. - Werk
HOOFDSTUK 1. - Herinvoering van de maatregel van de relance-uren
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-e8aa37ad9c7135dd5b179c84 (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 2. § 1. De 100 uren bedoeld in artikel 25bis, § 1, eerste lid, van de Arbeidswet van 16 maart 1971 worden in alle sectoren verhoogd tot 220 uren in de periode van 1 juli 2023 tot en met 31 december 2023, in de periode van 1 januari 2024 tot en met 31 december 2024 en in de periode van 1 januari 2025 tot en met 30 juni 2025. Deze bijkomende overuren worden relance-uren genoemd en dienen te worden gepresteerd tijdens de periode waarop zij betrekking hebben.
```

### interprofessional-agreement-2023-2024-act-2023-07-31 p-4775445c78f709ae36218e3a (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
§ 2. De bijkomende overuren, relance-uren genaamd, die met toepassing van artikel 25bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971 worden gepresteerd tijdens de periode van 1 juli 2023 tot en met 31 december 2023, tijdens de periode van 1 januari 2024 tot en met 31 december 2024 en tijdens de periode van 1 januari 2025 tot en met 30 juni 2025, worden niet aangerekend bij de berekening van het gemiddelde bedoeld in artikel 26bis, § 1, van dezelfde wet en worden niet in aanmerking genomen voor de naleving van de grens bedoeld bij artikel 26bis, § 1bis, van dezelfde wet.
```

### various-fiscal-provisions-act-2026-02-10 p-ab6759248c8eab51632da036 (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 52. Artikel 50 heeft uitwerking voor terugbetalingen uitgevoerd vanaf 1 december 2025.
TITEL 8. - VERLENGING VAN DE BESTAANDE BEPALINGEN INZAKE NETTO-OVERUREN
```

### various-fiscal-provisions-act-2026-02-10 p-9538f5ae2620ff4d1798990a (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 53. In artikel 2 van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, gewijzigd bij de programmawet van 18 juli 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden "en in de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", in de periode van 1 januari 2025 tot en met 31 december 2025 en in de periode van 1 januari 2026 tot en met 31 maart 2026";
2° in paragraaf 2 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026";
3° in paragraaf 3 worden de woorden "en tijdens de periode van 1 januari 2025 tot en met 31 december 2025" vervangen door de woorden ", tijdens de periode van 1 januari 2025 tot en met 31 december 2025 en tijdens de periode van 1 januari 2026 tot en met 31 maart 2026".
```

### various-fiscal-provisions-act-2026-02-10 p-ce8b9af85c8cd411f28dd9ee (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 54. Artikel 9, § 1, eerste lid, van dezelfde wet, gewijzigd bij de programmawet van 18 juli 2025, wordt aangevuld met een bepaling onder 4°, luidende:
"4° de bezoldigingen met betrekking tot 120 vrijwillige overuren die tijdens de periode van 1 januari 2026 tot en met 31 maart 2026 overeenkomstig artikel 2 worden gepresteerd."
```

### various-fiscal-provisions-act-2026-02-10 p-6b41d99aff1ab9f8a49869ef (cited by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 55. De artikelen 53 en 54 hebben uitwerking met ingang van 1 januari 2026.
TITEL 9. - AUTOFISCALITEIT
```

### various-fiscal-provisions-act-2026-02-10 p-8aa6d1345de630f7de00e4de (context by lk-20ece2fd-dda6-4d7a-bf4a-b2c020a80dca)

```text
Art. 56. In artikel 66 van het Wetboek van de inkomstenbelastingen 1992, vervangen bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 18 december 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2 worden de woorden "Paragraaf 1 en artikel 550 zijn niet van toepassing" vervangen door de woorden "De paragrafen 1 en 1/1 en artikel 550 zijn niet van toepassing";
2° in paragraaf 3 worden de woorden "in paragraaf 1 en in artikel 550" vervangen door de woorden "in de paragrafen 1 en 1/1 en in artikel 550";
3° in paragraaf 4 worden de woorden "In afwijking van paragraaf 1 van dit artikel en artikel 550" vervangen door de woorden "In afwijking van paragrafen 1 en 1/1 van dit artikel en artikel 550".
```

