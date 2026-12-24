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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 451198054bfc6a2d44c4738fe9e9a695e64d15a3"
 }
]
```

## lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99

- inputSha256: `81533f806e1d10f4d712fc89680ae00ef30e780e22b72eb7de90ff819ce0edd4`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-b42e1df68b467648f98073f6 (context), programme-act-2023-12-22/p-79932ee0d71129741260fe12 (cited), programme-act-2023-12-22/p-094699b71f8780533071e873 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (cited), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), royal-decree-38-1967/p-0816f0ee3c579c91e09a22ad (context), royal-decree-38-1967/p-128cadafd96d426933a3f9ca (cited), royal-decree-38-1967/p-692043f80134e76e962c7885 (context), royal-decree-38-1967/p-2568cc1f49a6be9966f4b97e (cited), royal-decree-38-1967/p-598ed73ca5f65638c93131da (cited), royal-decree-38-1967/p-14a69a76698aa81f86c18665 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), rsvz-withholding-press-release-2026-09-28/p-d4fe553620b0324611b8bafb (cited), rsvz-withholding-press-release-2026-09-28/p-9821f76d7f3ab432c9559aba (cited), rsvz-withholding-press-release-2026-09-28/p-0a19892e5d747a06f79f40d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99","kind":"obligation","title":"Principal or contractor paying for article 30bis works must withhold 15% (excl. VAT) and pay it to RSVZ when the payee is listed with self-employed social debts","actor":{"text":"A principal paying a contractor, and a contractor paying a subcontractor, all or part of the price for works within paragraph 1 (the principal: enacted and consolidated § 6, first paragraph; the contractor: second paragraph).","evidenceIds":["e1","e2","e6","e8"]},"action":{"text":"At the payment, withhold 15 percent of the amount owed, excluding VAT, and pay it to RSVZ according to rules set by the King. The article also continues to apply in bankruptcy or any other concurrence of creditors, and in case of assignment, garnishment, pledge, giving in payment or a direct claim under article 5.110 of the Civil Code (§ 8).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"At the moment of payment it has been established, on the basis of the publicly accessible database, that the payee has social debts (art. 15/1, § 6; since art. 142 of the Programme Act of 30 May 2026, in force 11 June 2026, the consolidated § 6 refers to the database of § 4). A (sub)contractor is listed in that database, which has evidential force for the § 6 duty, after RSVZ's notice and fifteen calendar days without settlement or a payment plan with the social insurance fund (consolidated § 4).","evidenceIds":["e1","e2","e6","e7","e8","e9"]},{"text":"The works are works within art. 15/1, § 1, 1°, that is the works of art. 30bis, § 1, 1°, a) of the Act of 27 June 1969, which include the delivery of ready-mix concrete. The RSVZ release of 28 September 2026 (guidance) speaks of a co-contractor performing works in immovable property; register Q-e694eb3e conflict 62 records the narrower guidance reading against the law, with the law reading as the default and any other value a company value.","evidenceIds":["e16","e17","e18"]}],"exceptions":[{"text":"Does not apply to a principal who is a natural person having the works carried out exclusively for private purposes.","evidenceIds":["e4","e10"]},{"text":"Not counted as social debts (§ 1, 5°): amounts totalling at most EUR 558.55, a base amount linked to the index of art. 14, § 1 and adjusted on 1 January each year, so not to be applied nominally (the RSVZ press release of 28 September 2026, guidance and not law, gives the threshold as EUR 2,647 for 2026; no archived legal text states the indexed amount), amounts not yet due when RSVZ checks, amounts under a correctly observed payment plan, and amounts where the debtor already has a debt under art. 30bis or 30ter of the Act of 27 June 1969 and under art. 55 of the Recovery Code (see lk-581d76b9 for the reading of 'en').","evidenceIds":["e11","e12","e13","e14","e15","e21","e22"]}],"timing":[{"text":"Assessed at the moment of each payment; the King sets the period within which the amount is imputed on the social debts and the period and rules for refunding any excess, and the transfer to the competent social insurance fund(s). The RSVZ release (guidance) words it as a check before payment of the invoice.","evidenceIds":["e1","e3","e18"]},{"text":"Art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023; the archived consolidation of royal decree no. 38 gives 1 July 2024 as its entry into force.","evidenceIds":["e23"]}],"quantities":[{"text":"15 percent of the amount owed, excluding value added tax. The RSVZ release (guidance), which attributes the duty to the Programme Act of 22 December 2023, says 15% of the invoice amount excluding VAT, paid to RSVZ.","evidenceIds":["e1","e2","e6","e19","e20"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; later amendments of Royal Decree no. 38 were checked on 2026-12-10: art. 142 of the Programme Act of 30 May 2026 (in force 11 June 2026) replaced § 4 and repointed §§ 5 and 6 to the § 4 database (e6, e7); the French text in the Belgian Official Gazette and the Code of Economic Law were not checked.","Cross-check 2026-12-08: royal-decree-2024-07-17 art. 2, inserting art. 53bis/2 in the general regulation of 19 December 1967 (passage p-b9d6773462014da9695788aa), requires the withheld amount to be paid at the same time as the payment to the (sub)contractor and exclusively by transfer to the bank account of the RSVZ ('het Rijksinstituut'), with the information needed for allocation; arts. 53bis/3-53bis/4 (p-443122627e71cf3172e5c7c5) govern allocation to funds within 10 working days and refunds. Art. 3 (p-f0991cc899676379ce52ffa8) and the Justel header (p-2dd29c1cbcebe8f1d9358d0a, in force 1 July 2024) tie its commencement to Title 5 chapter 1 of the Programme Act of 22 December 2023. Current force not certified. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified.","Flie does not process invoices or payments; any feature should at most surface an office-side reminder to check the official RSVZ service, never compute or claim a withholding as done.","The enacted article 15/1 text in this archive provides a withholding-and-transfer obligation and an administrative fine; it does not itself contain a joint and several liability of the principal for the contractor's self-employed social debts comparable to article 30bis of the Law of 27 June 1969. Do not infer such liability from this proposition; the only liability reference is to amounts owed as jointly liable under article 15, paragraph 1, third paragraph, of Royal Decree no. 38 (a pre-existing company liability for partners' contributions).","Contradiction: royal-decree-2024-07-17 art. 53bis/2 (passage p-b9d6773462014da9695788aa) says the withheld amount is paid exclusively by transfer to the RSVZ's bank account, whereas RSZ guidance (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b) says the social part, including the RSVZ part, must be paid to the RSZ account 'Retenue Sociale Inhoudingen' and cannot be paid directly to the RSVZ. No archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), the FOD Financiën and RSZ check-service page (not law, undated), names only FOD Financiën and/or RSZ as recipients of withheld amounts and refers to RSZ and RSVZ websites for social debts (p-cdd7d06a747d6d00ebdd8a10); this fits the RSZ guidance that the RSVZ part is paid through RSZ, but does not settle the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account).","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: news-rsvz-withholding-2026-09-28 (news.belgium.be publication of RSVZ's press release of 28 September 2026, the same text as rsvz-withholding-press-release-2026-09-28; guidance, not law) (p-f90ddb39f1584f59a7917a9b) says principals, contractors and subcontractors check before paying the invoice whether the co-contractor has self-employed social debts and, if so, withhold 15% of the invoice amount excluding VAT and pay it 'aan het RSVZ'; for a red status the check platform gives the information needed to make the payment (p-e4615daee3c18eaa21b435ab). This fits royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ, p-b9d6773462014da9695788aa), but the press release names no bank account, so it does not settle the conflict with the RSZ guidance that the RSVZ part is paid through the RSZ account (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b); the law text governs. Current force not certified.","Note (2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-336c6516056c7f964822f266): RSZ states that 'De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking': the certificate that the same notice describes for limiting the RSZ withholding has no RSVZ counterpart. This matches art. 15/1, § 6 as enacted (programme-act-2023-12-22 p-79932ee0d71129741260fe12), which provides only for refund of any excess; the full 15% is withheld whatever the size of the debt.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled.","The consolidated § 6 is quoted as e6: its first paragraph refers to the publicly accessible database 'bedoeld in paragraaf 4' (a database with evidential value in which a debtor is listed only after notice and fifteen calendar days; see lk-2927c93f-04ea-4a12-93be-570ac89d159b), whereas the enacted wording quoted as e1 refers to the database of paragraph 2. The second paragraph of § 6 (contractor paying a subcontractor, quoted as e2) says 'een voor het publiek toegankelijke gegevensbank' without a paragraph reference, in both versions.","Overlap: this record combines both payers; the consolidated text is also carried per payer by lk-9fc8bb3d-e7bf-4d77-a5b9-06c5d30eaf3a (principal) and lk-839a70e4-2edf-4bfe-9ec9-cdbceebc187c (contractor), and the same duty as bill text by lk-6269f266-f26d-419c-bed4-074fe42cdc1a. The exclusions from 'social debts' (art. 15/1, § 1, 5°) are in lk-06568953-81fa-433e-a50f-d0e96f0af424 and lk-581d76b9-3466-41bc-acbe-1a7546151bda. No canonical record among them has been chosen.","LR5 improvement 2026-12-11: lk-e89abbb2-1201-48ea-80f7-3e1f67de779b, which stated the same § 6 duty from the consolidated royal decree no. 38 and the RSVZ press release of 28 September 2026, is superseded by this record (SUPERSEDES edge). Its evidence is merged as e8 to e20: the consolidated § 6 second paragraph (e8), § 4 listing (e9), consolidated § 7 (e10), the § 1, 5° exclusions (e11 to e15, added as an exception), the § 1, 1° definition of works with art. 30bis, § 1, 1°, a) of the Act of 27 June 1969 (e16, e17, added as a condition with register Q-e694eb3e conflict 62) and the release's wording as guidance (e18 to e20). The RSVZ release's start ('end of October') and payee statements are covered by the limitations above.","LR5 improvement 2026-12-11: the exception called EUR 558.55 '(indexed)' only; it now says, from royal decree no. 38, that 558.55 is a base amount linked to the index and adjusted every 1 January, and quotes the RSVZ press release (guidance, not law) for the 2026 threshold of EUR 2,647.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the entry into force shown in the consolidated text was added to the timing."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de voor het publiek toegankelijke gegevensbank bedoeld in paragraaf 2, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning bepaalde regels."},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het Rijksinstituut, volgens de door de Koning bepaalde regels."},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden, alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het bedrag van de sociale schulden overschrijden.\nDe Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder verschillende sociale verzekeringsfondsen."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-79932ee0d71129741260fe12","quote":"§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.\"."},{"id":"e6","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\naannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek\ntoegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e7","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e8","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een\nonderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek\ntoegankelijke gegevensbank, dat hij sociale schulden heeft"},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-128cadafd96d426933a3f9ca","quote":"De aannemer of onderaannemer die binnen een termijn van vijftien kalenderdagen volgend op de kennisgeving\nde sociale schulden niet vereffend heeft noch een afbetalingsplan bij het sociaal verzekeringsfonds voor de\nsociale schulden heeft afgesloten, wordt als schuldenaar van sociale schulden opgenomen in een voor het\npubliek toegankelijke gegevensbank die bewijskracht heeft voor de uitvoering van de in § 6 bedoelde verplichting."},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-d12402609870d65fa559f543","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken\nuitsluitend voor privédoeleinden laat uitvoeren."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"Worden niet beschouwd als sociale schulden in de zin van dit artikel:"},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de som van deze bedragen niet meer bedraagt dan 558,55\neuro."},{"id":"e13","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover de betalingstermijn ervan nog niet vervallen is op het\nmoment waarop het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, overeenkomstig paragraaf 2\nnagaat of er sociale schulden zijn;"},{"id":"e14","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover zij het voorwerp uitmaken van een correct nageleefd\nafbetalingsplan bij het sociaal verzekeringsfonds of bij de gerechtsdeurwaarder;"},{"id":"e15","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"voor zover er in hoofde van de schuldenaar reeds een schuld bestaat\nzoals bedoeld in de artikelen 30bis of 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28\ndecember 1944 betreffende de maatschappelijke zekerheid der arbeiders en zoals bedoeld in artikel 55 van het\nWetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen."},{"id":"e16","sourceId":"royal-decree-38-1967","passageId":"p-2568cc1f49a6be9966f4b97e","quote":"1° werken: de werkzaamheden bedoeld in artikel 30bis, § 1, 1°, a), van de wet van 27 juni 1969 tot herziening"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975"},{"id":"e18","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"Deze verplichting schrijft voor dat opdrachtgevers, aannemers en\nonderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in\nonroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen."},{"id":"e19","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden\ngestort."},{"id":"e20","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-d4fe553620b0324611b8bafb","quote":"De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal\nstatuut van de zelfstandigen"},{"id":"e21","sourceId":"royal-decree-38-1967","passageId":"p-598ed73ca5f65638c93131da","quote":"Dit bedrag is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar"},{"id":"e22","sourceId":"rsvz-withholding-press-release-2026-09-28","passageId":"p-9821f76d7f3ab432c9559aba","quote":"Ook leiden schulden waarvan het bedrag onder de wettelijke drempel\nblijft (2.647 euro voor 2026) niet tot de toepassing van de regeling."},{"id":"e23","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>"}],"relationships":[{"type":"SUPERSEDES","target":"lk-e89abbb2-1201-48ea-80f7-3e1f67de779b","evidenceIds":["e1","e2","e6","e8"],"note":"Same art. 15/1, § 6 duty of royal decree no. 38 (database listing at payment, 15% of the amount owed excluding VAT, payment to RSVZ); the duplicate's evidence and exceptions are merged here."}]}
```

## lk-851e9ada-270b-439c-be92-ee9afbffd5ba

- inputSha256: `fda2c1757e3fb67a69e4ec6d0015d6b0241240fcd5f0330fa0578321028c5dd0`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-2898e3d7faa38ec84176ed98 (cited), social-penal-code-2010/p-0e276246fe7c45c8c4a29448 (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-aec54f8ae180164c752c5cfe (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (context), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (cited), social-criminal-law-amendment-act-2026-03-16/p-44befc4c0baa93133152845c (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-63c2af98375ccb0579620aed (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-8d4b7826c8e5a96d23688418 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-851e9ada-270b-439c-be92-ee9afbffd5ba","kind":"prohibition","title":"Social Penal Code art. 234 § 1: intentionally false, incomplete or withheld declarations to pay no or lower social contributions are a level 4 offence; fine multiplied per worker for employers","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-2898e3d7faa38ec84176ed98","quote":"lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-0e276246fe7c45c8c4a29448","quote":"(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro."},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"1° een gevangenisstraf van zes maanden tot drie jaar;"},{"id":"e11","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7dc71b1cc1831547e73bfbe0","quote":"In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e12","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e14","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e15","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e16","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e25","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e27","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e28","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e29","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-49bb14ca968181cc21ae7d51","quote":"Dit artikel wijzigt artikel 234 van het Sociaal Straf-"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-63c2af98375ccb0579620aed","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e39","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze\nvan de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties."},{"id":"e40","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het\nmaximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet\nnemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het\nmaximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e45","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e46","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e47","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."}],"actor":{"text":"Anyone, in particular an employer, its appointee or agent, who must declare or pay social security contributions.","evidenceIds":["e1","e5"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, in order to pay (or have paid) no or lower contributions than he or another person owes, or by paying no or lower contributions than due as a result of such a declaration or omission or of an act referred to in arts. 232 and 235.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Contribution' (art. 230, 2°) means a contribution due or paid under laws on matters within the competence of the labour courts.","evidenceIds":["e6"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 234. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 57, which amends art. 234, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 234 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e19","e20","e21","e22","e23","e34","e35","e36","e37","e38"]},{"text":"Aggravating factor for level 4 offences (arts. 110/1 and 115/1, since 1 July 2024): that the offence was committed intentionally is an aggravating factor that the court must consider when choosing the level 4 penalty and the special penalties, and the administration when setting the administrative fine. Art. 234 already makes intent an element of the offence; the text does not say how the factor works in that case, so its effect on art. 234 is UNKNOWN.","evidenceIds":["e39","e41","e43","e45","e8","e9","e1"]}],"exceptions":[{"text":"Arts. 110/1 and 115/1 (the aggravating factor and the minimum fines) do not apply to offences where the fact that they were committed knowingly and wilfully was already taken into account as an aggravating element to raise the penalty from a lower level to level 4. Whether an offence under art. 234 falls under this exclusion is not stated and is UNKNOWN.","evidenceIds":["e47","e48"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 234 read 'wetens en willens' (knowingly and wilfully). Art. 57 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e7","e11","e12","e24","e25"]},{"text":"For offences before 1 September 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article.","evidenceIds":["e13","e14","e15"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e26","e27","e23","e32","e33"]}],"quantities":[{"text":"When committed by the employer, its appointee or agent, the fine is multiplied by the number of workers concerned. Level 4 is one of several penalties, among them imprisonment of six months to three years, a criminal fine of EUR 4,800-56,000 or an administrative fine of EUR 2,400-28,000.","evidenceIds":["e5","e8","e9","e10"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts before 1 February 2026; the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e16","e17","e18","e28","e29","e30","e31"]},{"text":"Minimum fines since 1 February 2026 (Act of 19 December 2025, arts. 3 and 4), where arts. 110/1 and 115/1 apply: a criminal fine may not be lower than half of the level 4 maximum of art. 101, and an administrative fine not lower than half of its level 4 maximum. On the ranges in force from 1 September 2026 that is EUR 28,000 (half of EUR 56,000) and EUR 14,000 (half of EUR 28,000), before the surcharge.","evidenceIds":["e40","e42","e44","e46","e8","e9","e1"]}],"limitations":["Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-2898e3d7faa38ec84176ed98, p-4c3bdc6889985bcf36129f53, p-0e276246fe7c45c8c4a29448). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","For Flie, payroll exports and DmfA-relevant hours come from the payroll provider; Flie's records should not be presented as declarations.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 57): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 234 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 57 (amending art. 234) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Related records: lk-b34a8f94-b021-48b9-94d3-96c0f2f93230, lk-3e76496f-de19-4f4b-acdc-c935174bee28 and lk-9635572e-12a1-4bf8-bc25-4dc94c96966e concern the aggravating factor and the minimum fines of arts. 110/1 and 115/1.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the rules of arts. 110/1 and 115/1 on intentional level 4 offences were added."]}
```

## lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea

- inputSha256: `d6df54749c451d8207889c866dc9e8a2cb3dfd7fd13228ba5f75714f3cd450e6`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-79932ee0d71129741260fe12 (context), programme-act-2023-12-22/p-094699b71f8780533071e873 (cited), programme-act-2023-12-22/p-c4ef53d2a8c759701a341dd7 (cited), programme-act-2023-12-22/p-8e9d9e45ea7351d0d4b4997a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea","kind":"financial","title":"Administrative fine for a principal or contractor that fails to transfer the RSVZ withholding: the withholding amount, capped at indexed EUR 2,232.14","actor":{"text":"A principal or contractor that has not made the transfer required by article 15/1, paragraph 6, where the infringement is established by a competent RSVZ official; the competent social insurance fund is the one the principal or contractor is (or was last) affiliated to when the decision is served.","evidenceIds":["e1","e5"]},"action":{"text":"Incurs an administrative fine equal to the amount referred to in article 15/1, paragraph 6, per established infringement, capped at EUR 2,232.14.","evidenceIds":["e1"]},"conditions":[{"text":"Where mitigating circumstances exist, the official may impose a fine below that amount but not below 40 percent of it.","evidenceIds":["e2"]}],"timing":[{"text":"Notice of the possible fine must be given at the latest within twelve months after the infringement is established.","evidenceIds":["e4"]},{"text":"On repetition within the year following notification of the fine decision, a fine of double the paragraph 6 amount may be imposed.","evidenceIds":["e3"]}],"quantities":[{"text":"Cap EUR 2,232.14, linked to the index in article 14, paragraph 1, adjusted on 1 January each year.","evidenceIds":["e1"]},{"text":"Mitigated minimum 40 percent; repetition double the paragraph 6 amount.","evidenceIds":["e2","e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Competence: the social insurance fund to which the principal or contractor is affiliated when the decision is served, or was last affiliated, is competent (e5). Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17ter (passages p-1021c54531de4522bf34e157, p-18a048a20d4381df95883dd1, p-c86bfa37bb258569bb146e84) requires notice of the possible fine within twelve months after the infringement is established for §§ 1ter, 1quater and 1quinquies, a defence within thirty days, a reasoned decision by registered letter, collection by the social insurance funds (for § 1quinquies the fund of the principal or contractor at notification or last affiliation), and treats the fines as social contributions for collection; the Programme Act of 30 May 2026 art. 143 (programme-act-2026 p-68630e150f3dac5bd771768c) adds notice to the jointly liable person where no address is known. Current force not certified.","Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 17bis, § 1quinquies (passage p-480d18105e50960318975559) sets the fine for not transferring the withholding at the amount referred to in art. 15/1, § 6 (15% of the amount owed, excluding VAT) per infringement, capped at EUR 2,232.14 linked to the art. 14, § 1 index; § 2 (p-072f5b1e24ca60449d04edec) allows a reduction to 40% for mitigating circumstances; § 2/1 (p-2f2ee966dc507a7bc4fe10a6) allows double the § 6 amount on repetition within a year. RSVZ guidance (rsvz-withholding p-cad576cd9653848a9dc1675c) states a cap of EUR 10,578.23 for 2026; 10,578.23/2,232.14 is about 4.739, the same ratio as the 2026 threshold to EUR 558.55, consistent with indexation of the statutory base amount. Correction 2026-12-08: the coefficient is archived (rsvz-index-royal-decree-2025-11-25, see the index cross-check line). Current force not certified.","Cross-check 2026-12-08: rsvz-index-royal-decree-2025-11-25 (royal decree of 25 November 2025, Belgian Official Gazette 5 December 2025, in force 1 January 2026; title p-a1ccda9c0691cabdda4fbbec, art. 2 p-cb7f929800f8beb7018a62ca) art. 1, 2° (p-81cb17e8ca081ab0a73e28b2) sets the fraction of royal decree no. 38 art. 14, § 1 for the contributions due for 2026 at 676.50/142.75 (about 4.73905). royal-decree-38-1967 art. 14, § 1 (p-c52c3e95f94f083526d91b76) ties its amounts to index 142.75 and multiplies them each year by that fraction; art. 15/1, § 1, 5° (p-598ed73ca5f65638c93131da) and art. 17bis, § 1quinquies (p-480d18105e50960318975559) link EUR 558.55 and EUR 2,232.14 to the art. 14, § 1 index and adjust them each 1 January. EUR 558.55 × 676.50/142.75 = EUR 2,646.9988 (EUR 2,647.00 rounded) and EUR 2,232.14 × 676.50/142.75 = EUR 10,578.2326 (EUR 10,578.23 rounded), which are the RSVZ guidance figures for 2026. The index decree names only arts. 11 and 14 of royal decree no. 38, not arts. 15/1 or 17bis, and no archived text states the rounding; that this fraction is the coefficient for these two amounts follows from the 'gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1' wording and is confirmed by the arithmetic and the guidance. The fraction covers 2026 only; each later year needs its own decree. Current force not certified.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-7c1d5dff22339172a4742dfb) gives the fine as 15% of the invoice amount, capped at EUR 10,578.23 for 2026, doubled without cap on repeated non-compliance, and a red status for a principal in the construction or cleaning sector that leaves the fine unpaid. The cap matches the RSVZ guidance and the index computation; the doubling matches royal-decree-38-1967 art. 17bis, § 2/1 (p-2f2ee966dc507a7bc4fe10a6: double the art. 15/1, § 6 amount on repetition within a year, no cap stated).","Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-a1c29d4f3fec3af9eb3cc400, p-7c1d5dff22339172a4742dfb) says a principal that does not apply the RSVZ withholding can also be held liable for the (sub)contractor's debts, whereas royal-decree-38-1967 art. 15/1 (p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) contains no joint liability of the principal and art. 17bis, § 1quinquies (p-480d18105e50960318975559) provides only the fine. No archived text found supports DLPA's statement; it is private commentary and does not override the law text.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-b8c2a48ad25602f8c4d9af8a) gives the fine as 15% of the invoice amount (with a cap), doubled without cap on repeated non-compliance, and warns that a principal in construction or cleaning that leaves the fine unpaid can itself show red. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d18d3bac23a17600b926177c, p-30d77c2f99fc61e4d60d94c2) cites INASTI for 15% of the total invoice amount capped at EUR 10,578.23 for 2026, indexed each year; it says the base (excluding or including VAT) must be checked against the consolidated art. 15/1, that the preliminary draft before the General Management Committee (opinion 2023/17) set the fine equal to the amount that should have been withheld, and that an unpaid fine is itself a counted social debt. The archived art. 17bis, § 1quinquies (royal-decree-38-1967 p-480d18105e50960318975559) answers OECCBB's open point: the fine is the art. 15/1, § 6 amount (15% excluding VAT) per infringement, capped at indexed EUR 2,232.14, and § 2/1 (p-2f2ee966dc507a7bc4fe10a6) doubles it on repetition within a year. Neither guidance source mentions joint liability of the principal, which supports the law text against DLPA's statement.","Cross-check 2026-12-08: chamber-dossier-56k1378-programme-act-2026 (Chamber procedure page, not law; p-906b1be9578167fef9fab092) records the bill as DOC 56K1378/001, filed 23 February 2026, adopted by the Chamber on 28 May 2026, the Act dated 30 May 2026 and published in the Belgian Official Gazette of 1 June 2026 (no. 119). The dossier page lists documents and dates only; it does not show the content or numbering of the articles as enacted.","Cross-check 2026-12-09 (RSZ notice, not law; rsz-withholding-contractors-clients-notice p-40118ea9112b643eccb7f27c): RSZ confirms that the RSVZ fine for not withholding 'kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht', i.e. the fine counts as a social debt of the payer itself. For the self-employed part the notice names only this fine; it describes the equal surcharge and the joint liability under the RSZ regime. It gives no amount or cap.","Cross-check 2026-12-10 (Council of State advice 74.803, not law; council-of-state-advice-74803-programme-act-2023 passages p-086577b3c47f9ec9b3087019, p-6e5d74321a09477b0ccc47c0): the preliminary draft set the fine at the amount to be withheld 'waarbij niet in een maximumgrens voor het boetebedrag wordt voorzien'; the Council found the delegate's justification unconvincing and said that, if the fine stays linked to the withholding, 'zal in elk geval een maximumplafond moeten worden bepaald'. The enacted art. 17bis, § 1quinquies caps the fine at EUR 2,232.14, indexed (programme-act-2023-12-22 passage p-094699b71f8780533071e873). The cap is consistent with that remark, but no saved text states that it was added because of it; the advice adds no rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"\" § 1quinquies. Loopt een administratieve geldboete ten bedrage van het bedrag bedoeld in artikel 15/1, § 6, op per vastgestelde inbreuk, doch evenwel begrensd tot een bedrag van 2.232,14 euro, de opdrachtgever of aannemer die de in artikel 15/1, § 6, bedoelde storting niet verricht heeft en wanneer deze inbreuk vastgesteld is door een bevoegde ambtenaar van het Rijksinstituut voor de sociale verzekeringen der zelfstandigen. Het bedrag van 2.232,14 euro is gekoppeld aan het indexcijfer bedoeld in artikel 14, § 1, en wordt op 1 januari van ieder jaar aangepast.\";"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"\"De ambtenaar bedoeld bij artikel 17ter kan, wanneer verzachtende omstandigheden aanwezig zijn, een administratieve geldboete onder het in § 1, § 1ter en § 1quater vermelde minimumbedrag of onder het in § 1quinquies vermelde bedrag opleggen zonder dat de geldboete lager mag zijn dan 40 pct. van dat bedrag.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-094699b71f8780533071e873","quote":"Bij herhaling binnen het jaar dat volgt op de datum van kennisgeving van de beslissing tot oplegging van de administratieve geldboete bedoeld in § 1quinquies, kan een administratieve geldboete van het dubbele van het bedrag bedoeld in artikel 15/1, § 6, worden opgelegd.\"."},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-c4ef53d2a8c759701a341dd7","quote":"\"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren uiterlijk binnen een termijn van twaalf maanden na:\n- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel 17bis, § 1, 1° ;\n- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;\n- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of 1quinquies.\";"},{"id":"e5","sourceId":"programme-act-2023-12-22","passageId":"p-c4ef53d2a8c759701a341dd7","quote":"In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.\"."}]}
```

## lk-c2c33183-2a12-491e-8159-27e42899f26f

- inputSha256: `f1dc8c481acd9101ade1593c6d7fb9439bbdbbe82deec6d82c3ed8eddb6285ec`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-5e6464ec498059f16dc1e739 (context), procurement-execution-rules-2013/p-53eb6b234052217936e49e2a (cited), procurement-execution-rules-2013/p-34e0145a00c17725cb55a2f9 (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context), procurement-execution-rules-2013/p-5c2d4a798845aba6825096cd (context), procurement-execution-rules-2013/p-35bfbb6cc2a21ad20599fa07 (cited), procurement-execution-rules-2013/p-d080b59fa98c13d2ec0983d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2c33183-2a12-491e-8159-27e42899f26f","kind":"obligation","title":"Royal decree of 14 January 2013 (general implementing rules for public contracts) art. 84 § 1, first and third sentences: the contractor of a public works contract is liable for all works carried out by it or its subcontractors until the final acceptance of the works as a whole; after provisional acceptance, however, it is not liable for damage that is not its fault","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-4e0f2326-13fa-43e4-9c47-686b9783b0a4","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-53eb6b234052217936e49e2a","quote":"Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Er mag slechts worden afgeweken van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3 van dit artikel in behoorlijk verantwoorde gevallen, voor zover de bijzondere eisen van de opdracht dit noodzakelijk maken."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De afwijkingen op de artikelen 10, 12, 13, 18, 25 tot 30, 38/9, §§ 1 tot 3, 38/10, §§ 1 tot 3, 44 tot 61, 66, 68, 70 tot 73, 78, 79 tot 81, 84, 86, 96, 121, 123, 151 en 154 worden echter wel uitdrukkelijk gemotiveerd in het bestek. Indien deze motivering ontbreekt, wordt de afwijking voor niet geschreven gehouden."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Het eerste en tweede lid zijn niet van toepassing op de opdrachten die zowel betrekking hebben op de financiering, het ontwerp en op de uitvoering van werken en, in voorkomend geval, op elke dienstverlening in dat verband."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"De lijst van de bepalingen waarvan wordt afgeweken, wordt voor alle opdrachten uitdrukkelijk vooraan in het bestek vermeld."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Deze sanctionering geldt niet in onderstaande gevallen :\n1° in geval van een door de partijen ondertekende overeenkomst;"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-35bfbb6cc2a21ad20599fa07","quote":"Voor deze opdrachten mag afgeweken worden van de andere verplichte bepalingen dan die bedoeld in de paragrafen 2 en 3, mits naleving van het vierde lid."}],"actor":{"text":"The contractor (aannemer) of a public works contract within the decree's scope.","evidenceIds":["e1","e3"]},"action":{"text":"Is liable for all works carried out by it or by its subcontractors until the final acceptance of the works as a whole.","evidenceIds":["e1"]},"conditions":[{"text":"Derogation in the contract documents only in duly justified cases where the special requirements of the contract make it necessary (art. 9 § 4, first paragraph); a derogation from art. 84 must be expressly justified in the specifications, failing which it is deemed unwritten, unless the contract is signed by the parties (art. 9 § 4, second paragraph). These two paragraphs do not apply to contracts covering the financing, the design and the execution of works (and any related services): for those, derogation from mandatory provisions other than art. 9 §§ 2 and 3 is allowed subject only to the fourth paragraph: for all contracts the list of provisions derogated from is stated expressly at the start of the specifications (art. 9 § 4, third and fourth paragraphs).","evidenceIds":["e6","e7","e10","e8","e9","e11"]}],"exceptions":[{"text":"After provisional acceptance the contractor is not liable for damage that is not its fault.","evidenceIds":["e2"]},{"text":"Applies only to public contracts within the decree's scope: contracts within titles 2 and 3 of the Public Procurement Act and title 2 of the Defence and Security Act (art. 5, first paragraph); not to contracts whose estimated amount does not reach EUR 30,000, without prejudice to art. 6 § 5 (contract documents may declare non-mandatory provisions applicable) (art. 5, second paragraph); not, whatever their amount, to the contracts listed in art. 6 § 1. Private works for private clients are outside it.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Until final acceptance of the works as a whole; the fault-based limit applies from provisional acceptance.","evidenceIds":["e1","e2"]}],"limitations":["The upkeep duty during the guarantee period (art. 84 § 1, second sentence) and the ten-year liability from provisional acceptance (art. 84 § 2) are stated in separate propositions. The contract documents of a specific tender must be read for the rules that actually apply.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","For Flie: An accepted work order in Flie is an internal sign-off, not a statutory provisional or final acceptance; Flie must not label it as such. Weather days recorded in Flie are internal records.","Split from the compound record lk-e94a1114-409c-495b-a225-4cc82c50d931, which combined arts. 64, 65 § 2 and 84 with different scopes, actors and triggers; this record states art. 84 § 1, first and third sentences. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from procurement-execution-rules-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the rule for contracts that cover financing, design and execution of works is now stated, and the paragraph references are corrected."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e94a1114-409c-495b-a225-4cc82c50d931","evidenceIds":["e1"],"note":"Atomic successor: art. 84 § 1, first and third sentences (liability until final acceptance; no liability for faultless damage after provisional acceptance)."}]}
```

## lk-cb7e2891-6887-4608-8c4d-09d70f2db3af

- inputSha256: `27f48d0bfd93da3d15a1eaba62ca1a3a86b59f53c69f22f08ce6bb42266929a3`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-1451bf3bdfa57e2783cc87ec (context), fps-employment-posting-sheet-pc124-en/p-e5eb778782f9f6537dd20f24 (cited), fps-employment-posting-sheet-pc124-en/p-96761786145ddd590996d53a (context), pc124-cao-2014-06-12-worker-categories/p-2ecfcfdbc0f61a3e6a642827 (context), pc124-cao-2014-06-12-worker-categories/p-5949c77240f8785fc55561c2 (cited), pc124-cao-2014-06-12-worker-categories/p-58cee29776f0a9f979466860 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-e32b843d513904262b4b26ab (context), fps-employment-posting-sheet-pc124-nl/p-b8cb2c3db9302475c07b874e (cited), fps-employment-posting-sheet-pc124-nl/p-b1bf62a76edab3db64df4fe8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb7e2891-6887-4608-8c4d-09d70f2db3af","kind":"definition","title":"PC 124 category I: very simple work and starters without a construction diploma; employer evaluates after nine months at the latest and raises to at least category IA if positive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers responsible for the implementation of very simple work, such as cleaning-up the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"• the workers who begin their working life without having obtained a construction diploma after"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"framework of an industrial apprenticeship or an alternating work-linked training. For these"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"workers, the employer shall assess and report after nine months, the degree of"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e5eb778782f9f6537dd20f24","quote":"professionalism and increase, in case of positive evaluation, the wage to at least those of"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"de werkgever uiterlijk na 9 maanden de graad van"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"triel et l'apprentissage construction. Après 9 mois"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"tout au plus, l'employeur évalue le degré de com-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"het industrieel leerlingenwezen en de elterneren-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-5949c77240f8785fc55561c2","quote":"gunstige evaluatie, het loon tot minimaal dat van"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-b8cb2c3db9302475c07b874e","quote":"het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze"}],"actor":{"text":"Employer of a PC 124 manual worker in category I.","evidenceIds":["e1","e2"]},"action":{"text":"Category I covers workers doing very simple work requiring no specialisation (site and hut cleaning, moving equipment and materials) and starters without a construction diploma after full-time education or who successfully followed training under the industrial apprenticeship and the alternating construction training; for these starters the employer must evaluate the degree of professional competence after nine months at the latest and, if the evaluation is positive, raise the wage to at least that of category IA.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e10","e19","e20"]},"timing":[{"text":"Evaluation after nine months at the latest (agreement art. 4: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus'). The English sheet says 'assess and report after nine months'; the agreement has no fixed moment and no duty to report.","evidenceIds":["e4","e6","e7","e8","e19"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-71b508a05695838280846127844d2d4f (batch P1-034).","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Job classification CLA of 12 June 2014 (123570) as amended in 2019, 2020 and 2022 according to the sheet.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Change 2026-12-08: no claim changed at that time. The French sheet version of art. 4 (FR p-c32d97e660dd26c6bf353a71) differs from the English sheet text on three points: the evaluation is due 'après 9 mois tout au plus' (after nine months at most, a latest date and not a fixed moment); it says the employer 'évalue' and has no equivalent of 'and report'; and the second training route is 'l'apprentissage industriel et l'apprentissage construction' where the English says 'industrial apprenticeship or an alternating work-linked training'.","Text update 2026-12-08: checked against the deposited text of agreement 123570/CO/124 (pc124-cao-2014-06-12-worker-categories). Art. 4 agrees with the French sheet on all three points, in Dutch and French: nine months is a latest date, the employer evaluates (no 'report'), and the training route is the industrial apprenticeship and the alternating construction training ('alternerende bouwopleiding', 'apprentissage construction'). The claim and title were corrected; the English sheet wording is kept only as the sheet's reading. Still open: this is the 2014 text; the archived 2019 amendment (pc124-cao-2019-09-30-worker-categories-amendment) changes art. 5 only; for the 2020 and 2022 amendments see the second text update; the binding royal decree is not in the copy.","Text update 2026-12-08 (second): the 2020 and 2022 amending agreements are now archived and were read. Neither touches the subject of this proposition: The agreement of 9 January 2020 (157427/CO/124, pc124-cao-2020-01-09-worker-categories-amendment) replaces only the last indent of art. 5 (category IA, workers hired after an individual vocational training), and the agreement of 20 January 2022 (172483/CO/124, pc124-cao-2022-01-20-worker-categories-amendment) replaces only the asbestos indent of art. 6 and adds art. 11bis. Art. 4 (category I) is unchanged by the 2019, 2020 and 2022 amendments; no claim changed. Still open: the binding royal decrees are not in the copies; amendments after 2022 were not searched for.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, Dutch and French in two columns) and was read. It settles the point left open in the text updates of 8 December ('the binding royal decree is not in the copy'): agreement 123570 is generally binding from 1 July 2014, and the Gazette annex contains art. 4 (evaluation after nine months at the latest: 'uiterlijk na 9 maanden', 'Après 9 mois tout au plus') as read here. A timing entry with quotes from the decree and art. 32 of the Act of 5 December 1968 was added. The effective dates are this reader's application of art. 32 to the dates in the decrees, to be confirmed. The decrees binding the amendments of 9 January 2020 and 20 January 2022 are archived as pc124-worker-categories-amendment-cao-binding-2020-06-22 and pc124-worker-categories-amendment-cao-binding-2022-10-14; neither amendment touches the subject of this proposition. Still open: the royal decree binding the amendment of 30 September 2019 (155214; 6 March 2020 according to the posting sheet) is not archived; amendments after 2022 were not searched for.","Update 2026-12-10: the Dutch posting sheet (fps-employment-posting-sheet-pc124-nl, art. 4, passage p-b8cb2c3db9302475c07b874e) is now archived and was read. It reads as the agreement and the French sheet on the three points noted on 8 December: 'uiterlijk na 9 maanden' (a latest date), the employer 'evalueert' (no duty to report) and 'het industrieel leerlingenwezen en de alternerende bouwopleiding'; the English sheet is the only version that differs. The royal decree of 6 March 2020 binding the amendment of 30 September 2019 (155214) is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020) and was read: its art. 3 only adds an indent to art. 5 (category IA) and does not touch art. 4; the point left open on 9 December is settled. Still open: amendments after 2022 were not searched for.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-cc320c03-a570-4c69-ab3d-14de69a1ab05

- inputSha256: `71c2155c1f8ed42efb90e9288ddc88c49538d1251b4e74edab94ec5a42acc726`
- dependencyDigests: `{"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25": "07afbc0e5d1b272a8ae86052e270efdcd25bf4de8d5600f651a5714c6f9e94e9"}`
- passages: pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-5f9ca06baa38584ef901f81b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc320c03-a570-4c69-ab3d-14de69a1ab05","kind":"deadline","title":"PC 124 asbestos workers in service on 1 December 2021 without the person's certificate: enrolment in a certificate training before 1 April 2023, otherwise automatic move to category II A (agreement 172483, art. 6)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve"},{"id":"e2","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023"},{"id":"e3","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"ingeschreven te worden in een opleiding om dit persoonscertificaat te"},{"id":"e4","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"halen, zo niet gaan zij op dat ogenblik automatisch over naar"},{"id":"e5","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"doivent être inscrits avant le 1er avril 2023"},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"passent automatiquement à ce moment à la catégorie II A."},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre-"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"ding van deze collectieve arbeidsovereenkomst, en die het bedoelde"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."}],"actor":{"text":"Asbestos demolition and removal workers referred to in art. 3 of agreement 172483, and their PC 124 employer.","evidenceIds":["e1"]},"action":{"text":"Had to be enrolled before 1 April 2023 in a training for the person's certificate; otherwise they moved automatically to category II A at that moment.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The worker was in service on the date the agreement entered into force (1 December 2021) and had not yet obtained the certificate.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Deadline: before 1 April 2023. The deadline has passed; the rule still decides which category such a worker has had since then.","evidenceIds":["e2","e5"]}],"limitations":["The text is passive and does not say whether the employer or the worker had to arrange the enrolment. It refers only to the workers of art. 3; whether it also reaches the workers who process weakly bound asbestos waste (art. 11bis) is not stated and is UNKNOWN.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the transitional rule for asbestos workers in service on 1 December 2021.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e2"],"note":"Atomic successor: the transitional rule for asbestos workers in service on 1 December 2021."},{"type":"DEPENDS_ON","target":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","evidenceIds":["e2"],"note":"Transitional rule to the career steps of art. 6 as replaced by art. 3 of agreement 172483."}]}
```

## lk-d089d470-fc13-4907-9a6c-dc29d9598565

- inputSha256: `996a82a1a683f643d6ce7d08500a232f7d744db4fa9ebf0ec60456b23a918126`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-4f881a95c47e52bae2f5cbab (context), programme-act-2023-12-22/p-2f60489d86e2dd052591fb51 (cited), programme-act-2023-12-22/p-8143d1ede4506f37b66e30ed (cited), programme-act-2023-12-22/p-208acd46ffd21d473da3ab4b (cited), programme-act-2023-12-22/p-92bfd43962a6ffc6103dbe44 (context), programme-act-2026-05-30-justel/p-35d03ff1c712ff86f0284eed (context), programme-act-2026-05-30-justel/p-fe9ac2239ddf70d6ee072771 (cited), programme-act-2026-05-30-justel/p-c914e5478faa290b77caf5bb (cited), programme-act-2026-05-30-justel/p-55304240b827920f0c60b6cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d089d470-fc13-4907-9a6c-dc29d9598565","kind":"financial","title":"Work bonus reduction of employee social security contributions split into parts A and B with wage thresholds S1, S1bis and S2; maximum amounts of parts A and B set by royal decree (×1.08 for manual workers), from 1 April 2024","actor":{"text":"Employers (and their payroll providers) applying the work bonus reduction of personal social security contributions for low-wage employees under the Law of 20 December 1999.","evidenceIds":["e1"]},"action":{"text":"The work bonus is split into part A and part B. For full-time employees with full performance, part A is 0 above S2, a maximum amount set by royal decree (times 1.08 for manual workers) at or below S1bis, and decreasing proportionally between S1bis and S2; part B is 0 above S1bis, a maximum amount (times 1.08 for manual workers) at or below S1, and decreasing proportionally between S1 and S1bis; the structure applies proportionally to part-time, incomplete-performance, non-monthly and successive-contract cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 2, § 2, second paragraph, of the Act of 20 December 1999, as replaced by art. 179, 7° of the Programme Act of 22 December 2023: the King may, by royal decree deliberated in the Council of Ministers, change the amounts of the wage thresholds and of the contribution reduction of §§ 1, 1/1 and 1/2, for all or for some groups of workers. Whether any such royal decree has changed S1, S1bis, S2 or the reduction is unknown: the consolidated Act and the royal decrees are not archived.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 3 (work bonus) enters into force on 1 April 2024.","evidenceIds":["e4"]},{"text":"Future change: art. 101 of the Programme Act of 30 May 2026 amends the S2 and S1bis thresholds of art. 2, § 1/1, from 1 January 2028 (art. 102). The archived texts show no other statutory change before that date, but the King may change the wage thresholds and the reduction by royal decree (art. 2, § 2, second paragraph, as replaced by art. 179, 7°); such decrees are not archived, so the values that apply on a given date before 1 January 2028 are the statutory formulas of 2023 unless a decree changed them, which is unknown.","evidenceIds":["e5","e6","e7","e8","e9"]}],"quantities":[{"text":"Statutory formulas as enacted by art. 179 (in force 1 April 2024), until art. 101 of the Programme Act of 30 May 2026 applies from 1 January 2028; any change by royal decree under art. 2, § 2, second paragraph, is unknown (not archived): S2 = average minimum monthly income on 1 April 2022 × 157.6814 percent, indexed; S1bis = average minimum monthly income × 131.5328 percent; S1 = average minimum monthly income × 103 percent. The factor 1.08 for manual workers applies to the maximum amounts of parts A and B set by royal decree (§ 1/1 b) and § 1/2 b)), not to the thresholds S1, S1bis and S2.","evidenceIds":["e2","e3","e8","e9"]},{"text":"From 1 January 2028 (Programme Act of 30 May 2026, art. 101, in force under art. 102): S2 = average minimum monthly income × 156.9662 percent (no longer the 1 April 2022 value indexed); S1bis = average minimum monthly income × 132.1751 percent, which also sets the upper limit of part B (§ 1/2 a) refers to S1bis). S1 (103 percent) is not amended by art. 101. Any royal decree under art. 2, § 2, second paragraph, changing these values is unknown (not archived).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Flie does not calculate pay or social contributions; this is context for the payroll file handed to the social secretariat, not a rule for Flie to compute.","Maximum amounts are set by royal decree and are not in this source; the related fiscal work bonus (articles 19-20) and later amendments are not covered.","Cross-check 2026-12-08: no archived source on the work bonus (werkbonus) maximum amounts was found by search of the source list for 'work bonus' or 'werkbonus'; the generic royal decree no. 38 and Code of Economic Law caution in this proposition does not concern the work bonus.","Cross-check 2026-12-09 (round N): the related fiscal work bonus mentioned above is now archived as consolidated art. 289ter/1 WIB 92 (income-tax-code-art-289ter-1-income-2026, p-1a0398a7103f4a848e1a2c56; FisconetPlus, administrative publication): a tax credit equal to 33.14 % of part A and 63 % of part B of the social work-bonus reduction actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period. These figures are the version for income 2026 (assessment year 2027): personal-income-tax-reform-act-2026-07-15 art. 96, 2° and 4° (p-fa3fb45a8c3744853caf3d1b) raised part B from 52.54 to 63 pct. and the base maximum from EUR 765 to EUR 970 from assessment year 2027 (art. 97, p-7859d7db058d7e63c7598e94), so for 2024 and 2025 income, the first periods this proposition covers, the text read 52.54 pct. and a base of EUR 765; art. 96, 1° and 3° raise the percentages to 35 and 72 pct. from assessment year 2029 (p-c486a94a1427985de9fc7365). EUR 2,000 is the base EUR 970 indexed (970 × 2.0592 = 1,997.42, rounded to the nearest EUR 10; coefficient from an administrative notice). It does not state the social work-bonus maximum amounts, which remain without an archived source. Flie does not calculate pay or social contributions. Current force not certified.","LR5 improvement 2026-12-11: bounded the S2 and S1bis values to 31 December 2027 and added the values from 1 January 2028 set by the Programme Act of 30 May 2026, arts. 101-102 (programme-act-2026-05-30-justel, p-fe9ac2239ddf70d6ee072771, p-c914e5478faa290b77caf5bb). The consolidated Act of 20 December 1999 is still not archived, so other later amendments and the royal decrees setting the maximum amounts remain unchecked.","LR5 improvement 2026-12-11: no longer states that the 2024 values 'stay in force' until 1 January 2028. Art. 2, § 2, second paragraph, as replaced by art. 179, 7° (p-8143d1ede4506f37b66e30ed), lets the King change 'de bedragen van de loongrenzen en de bijdragevermindering' by royal decree; the consolidated Act of 20 December 1999 and any such decree are not archived, so the archived statutory values and the 1 January 2028 change are stated and any intermediate change by royal decree stays unknown. Title and quantities corrected: in § 1/1 b) and § 1/2 b) the words '(maal 1,08 voor de handarbeiders)' qualify the maximum amount set by the King, not the thresholds S1, S1bis and S2.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:\n1° in paragraaf 1, eerste lid, worden de woorden \"opgedeeld in een luik A en een luik B\" ingevoegd tussen de woorden \"een werkbonus\" en de woorden \"onder de vorm van een vermindering\";\n2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden \"Voor de voltijdse werknemers met volledige prestaties:\" en eindigt met de woorden \"bij koninklijk besluit vastgestelde nadere bepalingen.\" wordt opgeheven;\n3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.\nS2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.\nS1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-208acd46ffd21d473da3ab4b","quote":"Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024."},{"id":"e5","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"vervangen door de woorden \"vermenigvuldigd met 156,9662 procent\";"},{"id":"e6","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"in de bepaling onder b) wordt het getal \"131,5328\" vervangen door het getal \"132,1751\"."},{"id":"e7","sourceId":"programme-act-2026-05-30-justel","passageId":"p-c914e5478faa290b77caf5bb","quote":"Art. 102. Artikel 101 treedt in werking op 1 januari 2028."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"7° in paragraaf 2 wordt het tweede lid vervangen als volgt:"},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen."}]}
```

## lk-e6c17041-c675-454d-a202-c4d5122f36b8

- inputSha256: `0abd8d6c1ac3c2d10ed3c939b5d64b7d86cf545a8d41ec074caaeae052be6bd4`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-57a3981b8a3fa0ab127feb5b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f873fcda1d69ae500b49e940 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-176325024dd1390703c07732 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-54b25dbd55c9d19a80c164ce (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6c17041-c675-454d-a202-c4d5122f36b8","kind":"definition","title":"PC 124 wage category II A: three alternative routes (2011 wording, art. 8; continued from 1 July 2014 as art. 7 of 123570/CO/124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-f873fcda1d69ae500b49e940","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"minder dan 18 ton worden beschouwd als arbeiders van de catego-"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e14","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-176325024dd1390703c07732","quote":"De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"eveneens gelijkgesteld met arbeiders van de categorie III als zij ten"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 blue-collar workers of category II (art. 7, 2011 numbering) and drivers of commercial vehicles with a load capacity under 18 tonnes.","evidenceIds":["e1","e3"]},"action":{"text":"Are classified in category II A by any one of three alternative routes (any one suffices; they are not cumulative): (a) category II workers who, in the employer's judgement, show above-average skill; (b) category II workers in marble-working undertakings and undertakings cutting white and blue stone, treated as category II A without that judgement; (c) drivers of commercial vehicles with a load capacity under 18 tonnes, treated as category II A.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Route (c) is limited by the next article (2011 art. 9, last paragraph; art. 8 of the 2014 worker-categories agreement 123570/CO/124 as made binding by the royal decree of 10 April 2015): drivers of the other lorries ('andere vrachtwagens', that is lorries below the 18 tonnes payload that art. 9 assimilates to category III) are also assimilated to category III workers when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and lk-849c8580-7c9d-4845-a986-e24a5e657d3e. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e21","e22","e10","e11","e23"]},{"text":"Historical: this 2011 text was replaced from 1 July 2014. Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014. In that decree, art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves art. 7 (category II A, including drivers under 18 tonnes payload) unchanged.","evidenceIds":["e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity under 18 tonnes.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Historical wording: chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (123570/CO/124, art. 15), generally binding by the royal decree of 10 April 2015 (see timing). Its art. 7 repeats the three routes, referring to art. 6 instead of art. 7 for category II (e9 for the drivers' route): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74. Do not use this record as the current rule.","Later classification reforms (PC 124 function classification) were not verified.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapters 3, 4 and 9 of this agreement (arts. 5 to 13, 20 and 21) were replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on worker categories (pc124-cao-2014-06-12-worker-categories, 123570/CO/124, art. 15; deposited text, binding decree not verified, later amended by pc124-cao-2019-09-30-worker-categories-amendment). This proposition therefore records the 2011 wording as history; whether the replacing text repeats the rule was not compared in this check. [Superseded on the binding status: the binding royal decree of 10 April 2015 is archived and was read; see the update of 2026-12-09.]","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current text is art. 7 of the PC 124 worker-categories agreement of 12 June 2014 (category II workers of above-average ability in the employer's judgement; category II workers in marble and stone-cutting firms; drivers under 18 tonnes payload): lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30 (posting-sheet guidance; on 9 December 2026 compared with art. 7 of the deposited text, which reads the same) and lk-97bd6450-8ae7-420f-bd35-e9bff2754e74 (drivers); asbestos workers' route to II A under the 2022 amendment in lk-69851fdc-ced9-456e-86f0-5c1685dc143d and lk-123d339b-82fa-437d-aedb-84ce656e4e37. No royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments of 30 September 2019, 9 January 2020 and 20 January 2022 generally binding is archived; the FPS Employment posting sheet (guidance; for 123570 also the minimum-wage database) gives royal decrees of 10 April 2015, 6 March 2020, 22 June 2020 and 14 October 2022, not verified from the decrees. The amendments change only arts. 5 and 6 and add art. 11bis. [Superseded on the binding status: all royal decrees binding 123570 and its three amendments are now archived and were read; see the update of 2026-12-09 and the follow-up of 2026-12-10.]","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the point left open above: the statements in the earlier lines that the binding decree was 'not verified' and that 'no royal decree making the worker-categories agreement of 12 June 2014 (123570/CO/124) or its amendments ... is archived' are superseded for 123570, 157427 and 172483. A timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added; art. 7 of the binding text keeps drivers under 18 tonnes payload in category II A, so the rule recorded here continued in generally binding form after 1 July 2014. The effective date is this reader's application of art. 32 to the dates in the decree, to be confirmed. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-10: the royal decree binding 155214 is now archived; see the follow-up of 2026-12-10.] Amendments after 2022 were not searched for.","Follow-up 2026-12-10: the royal decree of 6 March 2020 making the worker-categories amendment of 30 September 2019 (155214/CO/124) generally binding is now archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (Gazette of 13 May 2020, pages 33849 and 33850) and was read, which settles the last point left open above; a timing entry quoting it was added. The amendment only adds to art. 5 (category I A) workers hired after an individual vocational training (IBO, FPIe, PFI): at least the category II wage after 6 months and category II A within 24 months at the same employer (recorded in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967; the indent was replaced by the amendment of 9 January 2020, binding decree of 22 June 2020). It does not touch art. 7. It does add a second route into category II A for those trainees (within 24 months); the amendment of 20 January 2022 (172483, binding decree of 14 October 2022) adds another for asbestos workers with the personal certificate (lk-69851fdc-ced9-456e-86f0-5c1685dc143d); neither changes the category II A wording recorded here. All royal decrees binding 123570 and its three amendments (10 April 2015, 6 March 2020, 22 June 2020, 14 October 2022) are now archived; by art. 32 of the Act of 5 December 1968 the 2019 amendment binds from 1 September 2019, less than a year before its Gazette publication (this reader's application, to be confirmed).","LR5 improvement 2026-12-11: the three alternative routes into category II A (employer's judgement of above-average skill; category II workers in marble and stone-cutting firms; drivers of commercial vehicles under 18 tonnes) were recorded as the action plus two conditions, which the record format reads as cumulative prerequisites; they are now stated as alternatives in the action and the conditions are empty. The actor was limited to category II workers, which does not hold for the drivers' route (art. 8, third paragraph, has no reference to art. 7); it now names both. The title marks the 2011 wording and numbering. Later routes into II A added by amendments (trainees after IBO/FPIe/PFI, asbestos workers) are noted in the follow-up of 2026-12-10 and are not part of this record.","LR5 improvement 2026-12-11: route (c) (drivers under 18 tonnes in category II A) was stated without its counter-rule. 2011 art. 9, last paragraph, and art. 8 of the binding 2014 text assimilate drivers of the other lorries to category III once they have at least 3 years' experience; this was added as an exception quoting both texts, with cross-references to lk-ef249b10 and lk-849c8580, and the open point whether 'bedrijfsvoertuig' is wider than 'vrachtwagen'. The 2026-12-08 and 2026-12-09 lines that call the binding decree unverified or unarchived are now marked superseded in place.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the start of the 2011 text and the date of its general binding effect were added to the timing."]}
```

## lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746

- inputSha256: `1437517e3451fd02e16889bee6fadb35db40ce068fee833e15ececc8415c30cf`
- dependencyDigests: `{}`
- passages: scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-27861bf59b3c5ef04e7b34d0 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-3e17c64507281680d494abe5 (context), wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746","kind":"obligation","title":"Wage Protection Act art. 5 § 6 and royal decree of 5 March 1986 art. 3: when the wage or the account is attached or assigned, the part that cannot be attached or assigned is paid by hand or by circular cheque, at the worker's choice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check."},{"id":"e2","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht"},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;"},{"id":"e6","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-27861bf59b3c5ef04e7b34d0","quote":"2) in geval van beslag, een afschrift van de aanzegging van het beslag."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"<W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"The employer; for an attached or assigned account, the worker informs the employer.","evidenceIds":["e1","e2"]},"action":{"text":"Pays the part of the wage that cannot be assigned or attached by hand or by circular cheque, at the worker's choice, at the worker's request.","evidenceIds":["e3","e1"]},"conditions":[{"text":"The worker's wage, or the balance of the bank or postal cheque account to which it is paid, is attached or assigned.","evidenceIds":["e4"]},{"text":"For an attached or assigned account balance, the worker informs the employer by registered letter at the latest on the fourth working day before the normal pay day. For an assignment the letter encloses a copy of the notification of the assignment to the assigned debtor, or a document from that debtor showing that the account balance is assigned; for an attachment, a copy of the notice of the attachment.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"§ 6 was replaced from 1 January 2007 (Act of 27 December 2005, art. 8). The words 'circulaire cheque' were inserted in § 6 by art. 9 of the Act of 2 April 2026; the consolidation footnote gives 1 January 2026 as its date of effect, before the date of that Act, which is not archived.","evidenceIds":["e7","e8"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The Act says 'op verzoek van de werknemer' and also allows another method set by the King; the royal decree gives the worker the choice between payment by hand and circular cheque. What happens when the worker does not inform the employer in time is not stated.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only payment when the wage or the account is attached or assigned.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e3"],"note":"Atomic successor: payment when the wage or the account is attached or assigned."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### programme-act-2023-12-22 p-b42e1df68b467648f98073f6 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### programme-act-2023-12-22 p-79932ee0d71129741260fe12 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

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

### programme-act-2023-12-22 p-094699b71f8780533071e873 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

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

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-d12402609870d65fa559f543 (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### royal-decree-38-1967 p-0816f0ee3c579c91e09a22ad (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
§ 3. Overeenkomstig artikel 20, § 1, vierde lid, c) delen de sociale verzekeringsfondsen de gegevens inzake de
openstaande sociale schulden van hun aangeslotenen, hierbij een onderscheid makend tussen de hoofdsom en
de aanhorigheden, ten laatste binnen de vijf werkdagen volgend op elke wijziging, mee aan het Rijksinstituut voor
de sociale verzekeringen der zelfstandigen.
```

### royal-decree-38-1967 p-128cadafd96d426933a3f9ca (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-692043f80134e76e962c7885 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
(8)<W 2018-12-02/10, art. 2, 079; Inwerkingtreding : 01-01-2019>
(9)<W 2018-12-19/04, art. 2, 080; Inwerkingtreding : 01-01-2019>
(10)<W 2022-12-26/01, art. 205, 095; Inwerkingtreding : 01-01-2023>
```

### royal-decree-38-1967 p-2568cc1f49a6be9966f4b97e (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-598ed73ca5f65638c93131da (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### royal-decree-38-1967 p-14a69a76698aa81f86c18665 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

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

### rsvz-withholding-press-release-2026-09-28 p-d4fe553620b0324611b8bafb (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
1/3
28 sep 2026 -10:00
Inhoudingsplicht op facturen: het RSVZ begeleidt de ondernemingen voor de regeling
ingaat
Vanaf 1 oktober 2026 zal het RSVZ ondernemingen in de bouw- en schoonmaaksector informeren die
mogelijk aan de inhoudingsplicht op facturen in het kader van het sociaal statuut van de
zelfstandigen onderworpen zullen zijn. Deze voorbereidende fase moet hen de mogelijkheid bieden
hun situatie te beoordelen en deze, indien nodig, in orde te brengen voordat de regeling van kracht
wordt.
Wat is de inhoudingsplicht?
De programmawet van 22 december 2023 voerde een inhoudingsplicht in op facturen in het sociaal
statuut van de zelfstandigen voor de ondernemingen die in bouw- en schoonmaaksector (onroerende
werkzaamheden) actief zijn. Deze verplichting schrijft voor dat opdrachtgevers, aannemers en
onderaannemers voor de betaling van de factuur moeten nagaan of hun medecontractant, die werken in
onroerende staat uitoefent, sociale schulden heeft in het sociaal statuut van de zelfstandigen. Is dat het
geval, dan moet 15 % van het factuurbedrag exclusief btw worden ingehouden en aan het RSVZ worden
gestort.
Deze maatregel sluit aan bij het al bestaand systeem van inhoudingen voor sociale schulden bij de RSZ en
voor ﬁscale schulden bij de FOD Financiën.
Wat is een sociale schuld?
```

### rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba (cited by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Een sociale schuld omvat voornamelijk onbetaalde sociale bijdragen als zelfstandige, bepaalde
administratieve geldboetes of de jaarlijkse vennootschapsbijdrage. Schulden die onder een nageleefd
afbetalingsplan vallen of waarover een geschil loopt voor de rechtbanken, tellen niet mee voor de
toepassing van de inhoudingsplicht. Ook leiden schulden waarvan het bedrag onder de wettelijke drempel
blijft (2.647 euro voor 2026) niet tot de toepassing van de regeling.
Waarschuwingsbrieven vanaf 1 oktober 2026
Om de regeling geleidelijk in te voeren, verstuurt het RSVZ vanaf 1 oktober 2026 waarschuwingsbrieven
naar ondernemingen die mogelijk onder de inhoudingsplicht zullen vallen. Deze brieven worden
maandelijks verstuurd, bij voorkeur via de e-Box, en informeren de ondernemingen over hun situatie
voordat de status van schuldenaar eventueel in werking treedt.
Het doel is duidelijk: de betrokken ondernemingen in staat stellen om tijdig de nodige maatregelen te
2/3
nemen en, waar mogelijk, de toepassing van de inhoudingsplicht te vermijden.
Controleer uw situatie in enkele muisklikken
De inhoudingsplicht treedt eind oktober in werking. Ondernemingen, opdrachtgevers, aannemers en
onderaannemers kunnen op elk moment de status van een onderneming raadplegen
via www.checkinhoudingsplicht.be. Er zijn drie mogelijke statussen:
Groen: er is geen inhouding verplicht;
Grijs: de onderneming valt niet onder het toepassingsgebied van de regelgeving;
Rood: er is een inhouding op facturen verplicht.
```

### rsvz-withholding-press-release-2026-09-28 p-0a19892e5d747a06f79f40d9 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99)

```text
Via het platform kan onmiddellijk worden nagegaan of een inhouding moet worden toegepast. Is dat het
geval is, dan wordt ook de nodige informatie gegeven om de betaling uit te voeren.
De rode status geldt alleen op het moment van raadpleging. De groene en grijze status blijven
daarentegen geldig tot de volgende maandelijkse update, tenzij de inhoudingplicht eindigt en de status
onmiddellijk wordt aangepast.
Het RSVZ ondersteunt de ondernemingen
Met deze voorafgaande communicatie wil het RSVZ de betrokken ondernemingen begeleiden bij het
begrijpen van deze nieuwe regelgeving en hen de mogelijkheid bieden hun situatie te regulariseren vóór
de daadwerkelijke inwerkingtreding van de maatregel.
Voor vragen over sociale schulden in het sociaal statuut van de zelfstandigen kunnen ondernemingen
terecht bij hun socialeverzekeringsfonds.
Voor alle vragen over de inhoudingsplicht in het sociaal statuut van de zelfstandigen kunnen
ondernemingen contact opnemen met de bevoegde dienst van het RSVZ via mailbox-ecl-ori@rsvz-
inasti.fgov.be of op 0800 12 018 (NL: code 4545).
Meer informatie over de inhoudingsplicht: www.rsvz.be
3/3
"Met deze voorafgaande informatiefase kiest het RSVZ
voor transparantie en begeleiding. Ons doel is om de
betrokken ondernemingen in staat te stellen te
anticiperen op deze nieuwe verplichting, hun situatie te
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-2898e3d7faa38ec84176ed98 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft eenieder die [1 opzettelijk]1 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om geen of minder bijdragen te betalen of te doen
betalen dan die welke hij of een ander verschuldigd is;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om geen of minder bijdragen te betalen of te doen betalen dan die welk hij of een
ander verschuldigd is;
3° geen of minder bijdragen heeft betaald dan die welke hij verschuldigd is ingevolge een verklaring bedoeld in
het 1°, het nalaten of het weigeren om een verklaring af te leggen of inlichtingen te verstrekken bedoeld in het
2°, of een akte bedoeld in de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
```

### social-penal-code-2010 p-0e276246fe7c45c8c4a29448 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [1 opzettelijk]1 heeft nagelaten te verklaren dat hij
niet langer recht heeft op een bijdragevrijstelling of -vermindering, zelfs indien dit slechts gedeeltelijk is, om geen
of minder bijdragen te betalen dan die welke hij verschuldigd is.
----------
(1)<W 2026-03-16/16, art. 57, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-aec54f8ae180164c752c5cfe (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 235. Oplichting in sociaal strafrecht
Met een sanctie van niveau 4 wordt bestraft eenieder die, met het oogmerk ofwel ten onrechte een sociaal
voordeel te bekomen of te doen bekomen, te behouden of te doen behouden, ofwel geen of minder bijdragen te
betalen of te doen betalen dan die welk hij of een ander verschuldigd is, gebruik heeft gemaakt van valse namen,
valse hoedanigheden of valse adressen, [1 constructies van ondernemingen]1 of enige andere frauduleuze
handeling aangewend heeft om te doen geloven aan het bestaan van een valse persoon, een valse onderneming,
een fictief ongeval of enige andere fictieve gebeurtenis of om op andere wijze misbruik te maken van het
vertrouwen.
Wanneer de in het eerste lid bedoelde inbreuk begaan is door de werkgever, zijn aangestelde of zijn lasthebber
om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen behouden, wordt
de geldboete vermenigvuldigd met het aantal betrokken werknemers.
[2 De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de
inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.]2
----------
(1)<W 2024-05-15/19, art. 128, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 58, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-44befc4c0baa93133152845c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 58. Artikel 235 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, wordt aangevuld met twee leden luidende als volgt:
"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
De rechter kan enkel een exploitatieverbod, een beroepsverbod of een bedrijfssluiting opleggen indien de inbreuk werd begaan door de werkgever, zijn aangestelde of zijn lasthebber.".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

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

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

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

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-63c2af98375ccb0579620aed (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8d4b7826c8e5a96d23688418 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 58 Art. 58
Dit artikel beoogt artikel 235 van het Sociaal Straf- Cet article vise à compléter l’article 235 du Code
wetboek aan te vullen met twee leden. Het houdt ver- pénal social par deux alinéas. Il est lié au contenu de la
band met de inhoud van de wijziging die door artike- modification apportée aux articles 106 et 107 du même
len 25 en 26 van het wetsontwerp wordt aangebracht in Code par les articles 25 et 26 du projet de loi.
de artikelen 106 en 107 van hetzelfde Wetboek.
De wijzigingen van de artikelen 106, 107 en 235 van Les modifications des articles 106, 107 et 235 du
voormeld Wetboek worden aanbevolen door de Code précité sont recommandées par le Conseil consul-
Adviesraad van het sociaal strafrecht in zijn ad- tatif du droit pénal social dans son avis n° 2025/001
vies nr. 2025/001 van 29 april 2025, dat op eigen initiatief du 29 avril 2025 rendu d’initiative concernant des modi-
werd uitgebracht, betreffende de noodzakelijk door te fications nécessaires à apporter au droit pénal social à
voeren wijzigingen in het sociaal strafrecht als gevolg la suite de modifications législatives antérieures.
van eerdere wetswijzigingen.
De artikelen 106 en 107 van het Sociaal Strafwetboek Les articles 106 et 107 du Code pénal social relatifs
over bijkomende straffen, nl. het exploitatieverbod, het aux peines accessoires que sont l’interdiction d’exploiter,
beroepsverbod en de sluiting van de onderneming, l’interdiction professionnelle et la fermeture de l’entreprise,
zijn enkel van toepassing als bedoeld in boek 2 van s’appliquent uniquement si l’incrimination prévue dans
het Sociaal Strafwetboek opgenomen strafbaarstelling le livre 2 du Code pénal social le prévoit.
daarin voorziet.
Sinds hun wijziging door de wet van 15 mei 2024 hou- Depuis leur modification par la loi du 15 mai 2024 mo-
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-851e9ada-270b-439c-be92-ee9afbffd5ba)

```text
Art. 116. Uitstel
```

### programme-act-2023-12-22 p-c4ef53d2a8c759701a341dd7 (cited by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 67. In artikel 17ter van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009 en laatst gewijzigd bij de wet van 1 juli 2016, worden de volgende wijzigingen aangebracht:
1° in het derde lid wordt de tweede zin aangevuld met de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend aan de betrokken vennootschap";
2° het vierde lid wordt vervangen als volgt:
"De kennisgeving van de mogelijkheid tot het opleggen van de administratieve geldboete dient te gebeuren uiterlijk binnen een termijn van twaalf maanden na:
- de effectieve aansluiting bij een sociale verzekeringsfonds voor zelfstandigen in de gevallen bedoeld in artikel 17bis, § 1, 1° ;
- de kennisname van het feit door het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, voor wat betreft de gevallen bedoeld in artikel 17bis, § 1, 2° en 3° en § 1bis;
- de vaststelling van de inbreuk, voor wat betreft de gevallen bedoeld in artikel 17bis, §§ 1ter, 1quater of 1quinquies.";
3° tussen het vijfde en het zesde lid worden de volgende leden ingevoegd, luidende:
"In geval van een sanctie bedoeld in artikel 17bis, § 1, 1°, 2° en 3°, is het sociaal verzekeringsfonds waarbij de zelfstandige aangesloten is of was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1bis, is het sociaal verzekeringsfonds waarbij de betrokkene fictief aangesloten was voor de periode van de inbreuk, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1ter, is het sociaal verzekeringsfonds waarbij de vennootschap, in toepassing van artikel 89, § 1, van de wet van 30 december 1992 houdende sociale en diverse bepalingen aangesloten is, op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quater, is het sociaal verzekeringsfonds waarbij de zelfstandige aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.
In geval van een sanctie bedoeld in artikel 17bis, § 1quinquies, is het sociaal verzekeringsfonds waarbij de opdrachtgever of aannemer aangesloten is op het ogenblik waarop de beslissing tot oplegging van de geldboete betekend wordt, of het laatst aangesloten was, bevoegd.".
```

### programme-act-2023-12-22 p-8e9d9e45ea7351d0d4b4997a (context by lk-bbe539e2-79d7-4141-9d1b-56bc772d16ea)

```text
Art. 68. In artikel 17quater, eerste lid, van hetzelfde besluit, ingevoegd bij de wet van 23 december 2009, worden de woorden "of, in geval van een sanctie bedoeld in artikel 17bis, §§ 1ter of 1quinquies, desgevallend de betrokken vennootschap" ingevoegd tussen de woorden "de zelfstandige" en de woorden "die de beslissing".
```

### procurement-execution-rules-2013 p-5e6464ec498059f16dc1e739 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-53eb6b234052217936e49e2a (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 84. § 1. De aannemer is aansprakelijk voor alle werken die door hem of door zijn onderaannemers zijn uitgevoerd tot de definitieve oplevering van het geheel van de werken.
Gedurende de waarborgtermijn moet de aannemer, naargelang de vereisten, aan het bouwwerk al de nodige werken en herstellingen uitvoeren om het in goede staat of in goede werking te houden.
Na de voorlopige oplevering is de aannemer evenwel niet aansprakelijk voor de schade waarvan de schuld niet bij hem ligt.
§ 2. Vanaf de voorlopige oplevering en onverminderd de bepalingen van paragraaf 1 betreffende zijn verplichtingen gedurende de waarborgtermijn, is de aannemer aansprakelijk voor de stevigheid van het bouwwerk en voor de goede uitvoering van de werken, overeenkomstig de artikelen 1792 en 2270 van het Burgerlijk Wetboek.
Middelen van optreden
Vermoeden van bedrog of slecht werk
```

### procurement-execution-rules-2013 p-34e0145a00c17725cb55a2f9 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 85.Wordt bedrog of slecht werk vermoed, dan kan de aannemer verplicht worden het uitgevoerde werk geheel of gedeeltelijk te slopen en te herbouwen. De kosten van sloping en herbouw komen, naargelang het vermoeden bewaarheid wordt of niet voor rekening van de aannemer of voor de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5c2d4a798845aba6825096cd (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-35bfbb6cc2a21ad20599fa07 (cited by lk-c2c33183-2a12-491e-8159-27e42899f26f)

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

### procurement-execution-rules-2013 p-d080b59fa98c13d2ec0983d5 (context by lk-c2c33183-2a12-491e-8159-27e42899f26f)

```text
Art. 10.Ongeacht of elektronische middelen worden gebruikt of niet, vindt de mededeling, uitwisseling en opslag van informatie op zodanige wijze plaats dat de integriteit en de vertrouwelijkheid van de gegevens wordt gewaarborgd.
Elk schriftelijk stuk dat met elektronische middelen werd opgesteld en dat in de ontvangen versie een macro, computervirus of andere schadelijke instructie vertoont, kan in een veiligheidsarchief worden opgenomen. Voor zover technisch noodzakelijk, kan dit stuk als niet ontvangen worden beschouwd en wordt de afzender daarvan onmiddellijk op de hoogte gebracht.
De [1 aanbesteder]1 kan het gebruik van elektronische middelen toestaan [2 middelen toestaan]2 voor het uitwisselen van schriftelijke stukken. [2 ...]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 10, 004; Inwerkingtreding : 30-06-2017>
Leidend ambtenaar
```

### fps-employment-posting-sheet-pc124-en p-1451bf3bdfa57e2783cc87ec (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies.
2.1.2.2 Category I
```

### fps-employment-posting-sheet-pc124-en p-e5eb778782f9f6537dd20f24 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4: Belong to the category I:
• the workers responsible for the implementation of very simple work, such as cleaning-up the
construction site, cleaning the buildings and of the site hut, as well as activities for which no
specialization is required, such as for moving equipment and materials;
• the workers who begin their working life without having obtained a construction diploma after
full-time education, as well as those who have completed training successfully within the
framework of an industrial apprenticeship or an alternating work-linked training. For these
workers, the employer shall assess and report after nine months, the degree of
professionalism and increase, in case of positive evaluation, the wage to at least those of
Class I A.
2.1.2.3 Category I A
```

### fps-employment-posting-sheet-pc124-en p-96761786145ddd590996d53a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Belong to the category I A:
• the blue collar workers referred to in Article 4, who demonstrate in the opinion of the employer
more than average ability;
• the blue collar workers who begin their working life and who have obtained a construction
diploma at the end of their full time education. After 6 months their wage amounts minimum
to that of the category II. Within a period of maximum 24 months from the recruitment, they
pass over to the category II A (same employer).The period of 24 months may be reduced by
the employer if the blue collar worker deserves so in his opinion.
JC 124 8
Latest modification: 13/10/2026
• The blue collar workers recruited after completion of an "individuele beroepsopleiding"
(vocational training - IBO via VDAB), a "formation professionnelle individuelle en entreprise"
(individual vocational training in companies - FPle via Bruxelles Formation) and a "Plan
Formation-Insertion" (PFI via FOREM) or an “Individuelle Berufsausbildung im Unternehmen”
(IBU via ADG).
After six months their wage amounts minimum to that of the category II. Within a maximum period of
24 months from recruitment, they shall move to category II A (same employer). At the discretion of the
employer, the period of 24 months can be reduced.
2.1.2.4 Category II
```

### pc124-cao-2014-06-12-worker-categories p-2ecfcfdbc0f61a3e6a642827 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 3. Een aanvullende overeenkomst regelt be- Article 3. Une convention complémentaire régit cer-
paalde arbeidsvoorwaarden van de aan boord van taines des conditions de travail des ouvriers occupés
het baggermaterieel tewerkgestelde arbeiders, als- à bord du matériel de dragage, ainsi que des ouvriers
mede van de arbeiders die na het aanleggen van de occupés à la déverse après confection des digues, à
deen op het stort zijn tewerkgesteld, met uitzonde- l'exclusion de ceux occupés à la préparation de la
ring van diegenen die tewerkgesteld zijn aan de voor- déverse et au surhaussement des digues.
bereiding van het stort en aan het ophogen van de
dijken.
Een andere aanvullende overeenkomst regelt be- Une autre convention complémentaire régit certaines
paalde arbeidsvoorwaarden van de arbeiders tewerk- des conditions de travail des ouvriers occupés dans
gesteld in de betoncentrales die stortklaar beton pro- les centrales à béton qui produisent et fournissent du
duceren en leveren aan derden. béton préparé à des tiers.
Voor de bij deze aanvullende overeenkonnsten niet Les cas non visés par ces conventions complémen-
beoogde gevallen, geldt de huidige CAO. taires tombent sous l'application de la présente con-
vention collective de travail.
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers — 1
Hoofdstuk 2 — Categorieén van arbeiders: Chapitre 2 — Catégories d'ouvriers:
definities définitions
```

### pc124-cao-2014-06-12-worker-categories p-5949c77240f8785fc55561c2 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 4. Categorie I Article 4. Catégorie I
Tot de categorie I behoren de arbeiders: Appartiennent à la catégorie I:
de arbeiders die instaan voor de uitvoering van les ouvriers qui sont chargés de l'exécution de tra-
zeer eenvoudige werken, zoals de opruiming van vaux très simples, tels que le déblai du chantier,
de bouwplaats, het reinigen van de gebouwen en le nettoyage des bâtiments et des baraques, ainsi
van de keet, alsmede de uitvoering van werken que de l'exécution de travaux ne nécessitant au-
waarvoor geen enkele specialisatie vereist is, zo- cune spécialisation, tels que la manutention du
als voor het verplaatsen van materieel en materi- matériel et des matériaux;
alen;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profession-
en die geen bouwdiploma na voltijds onderwijs nelle et qui ne disposent pas d'un diplôme cons-
hebben behaeld, alsook diegenen die een oplei- truction après avoir suivi l'enseignement à temps
ding gevolgd hebben met vrucht in het kader van plein, ainsi que ceux qui ont suivi avec fruit une
het industrieel leerlingenwezen en de elterneren- formation dans le cadre de l'apprentissage indus-
de bouwopleiding. Voor deze arbeiders evalueert triel et l'apprentissage construction. Après 9 mois
de werkgever uiterlijk na 9 maanden de graad van tout au plus, l'employeur évalue le degré de com-
beroepsbekwaamheid en verhoogt, in geval van pétence professionnelle qu'ont atteint ces ouvriers
gunstige evaluatie, het loon tot minimaal dat van et augmente leur salaire dans le cas d'une éva-
categorie I A. luation positive, jusqu'au moins celui de la catégo-
rie I A.
```

### pc124-cao-2014-06-12-worker-categories p-58cee29776f0a9f979466860 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Artikel 5. Categorie I A Article 5. Catégorie I A
Tot de categorie I A behoren: Appartiennent à la catégorie I A:
- de arbeiders bedoeld in artikel 4 die naar het oor- - les ouvriers visés à l'article 4 qui selon l'apprécia-
deel van de werkgever blijk geven van een meer tion de l'employeur ont une aptitude supérieure à
dan gemiddelde bekwaamheid; la moyenne;
de arbeiders die hun beroepsloopbaan beginnen les ouvriers qui entament leur carrière profes-
en die een bouwdiploma na voltijds onderwijs sionnelle et qui ont décroché un diplôme cons-
'hebben behaald. Na 6 maanden bedraagt hun truction après avoir suivi l'enseignement à temps
loon minimaal dat van categorie II. Binnen een plein. Après 6 mois, leur salaire s'élève à au
periode van maximum 24 maanden vanaf de aan- moins celui de la catégorie II. Dans une période
werving, gaan zij over naar categorie II A (zelfde de maximum 24 mois à compter de l'embauche,
werkgever). Naar het oordeel van de werkgever ils passent à la catégorie II A (même employeur).
kan de periode van 24 maanden verminderd wor- Cette période de 24 mois peut être réduite à l'ap-
den. préciation de l'employeur.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af, lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### fps-employment-posting-sheet-pc124-nl p-e32b843d513904262b4b26ab (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden
bepaald in deze CAO ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen,
zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die
in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### fps-employment-posting-sheet-pc124-nl p-b8cb2c3db9302475c07b874e (cited by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO.
2.1.2.2 Categorie I
Art.4. Tot de categorie I behoren:
• de arbeiders die instaan voor de uitvoering van zeer eenvoudige werken, zoals de opruiming
van de bouwplaats, het reinigen van de gebouwen en van de keet, alsmede de uitvoering van
werken waarvoor geen enkele specialisatie vereist is, zoals voor het verplaatsen van materieel
en materialen;
• de arbeiders die hun beroepsloopbaan beginnen en die geen bouwdiploma na voltijds
onderwijs hebben behaald, alsook diegenen die een opleiding gevolgd hebben met vrucht in
het kader van het industrieel leerlingenwezen en de alternerende bouwopleiding. Voor deze
arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad van beroepsbekwaamheid
en verhoogt, in geval van gunstige evaluatie, het loon tot minimaal dat van categorie I A.
PC 124 8
Laatste aanpassing: 13/10/2026
```

### fps-employment-posting-sheet-pc124-nl p-b1bf62a76edab3db64df4fe8 (context by lk-cb7e2891-6887-4608-8c4d-09d70f2db3af)

```text
2.1.2.3 Categorie I A
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-cc320c03-a570-4c69-ab3d-14de69a1ab05)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (cited by lk-cc320c03-a570-4c69-ab3d-14de69a1ab05)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-5f9ca06baa38584ef901f81b (context by lk-cc320c03-a570-4c69-ab3d-14de69a1ab05)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (context by lk-cc320c03-a570-4c69-ab3d-14de69a1ab05)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### programme-act-2023-12-22 p-4f881a95c47e52bae2f5cbab (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 178. Deze afdeling treedt in werking op 1 januari 2024.
HOOFDSTUK 3. - Werkbonus
```

### programme-act-2023-12-22 p-2f60489d86e2dd052591fb51 (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "opgedeeld in een luik A en een luik B" ingevoegd tussen de woorden "een werkbonus" en de woorden "onder de vorm van een vermindering";
2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden "Voor de voltijdse werknemers met volledige prestaties:" en eindigt met de woorden "bij koninklijk besluit vastgestelde nadere bepalingen." wordt opgeheven;
3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:
" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.
S2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.
c) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
4° er wordt een nieuwe paragraaf 1/2 ingevoegd, luidende als volgt:
" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:
a) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.
S1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.
b) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.
S1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.
c) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.
d) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.";
5° er wordt een paragraaf 1/3 ingevoegd, luidende als volgt:
```

### programme-act-2023-12-22 p-8143d1ede4506f37b66e30ed (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
" § 1/3. Voor de toepassing van deze wet wordt onder gemiddeld minimum maandinkomen verstaan het gemiddeld minimum maandinkomen zoals bepaald in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen.";
6° in paragraaf 2, eerste lid, worden de woorden "zoals bedoeld in artikel 2, § 1, b)" vervangen door de woorden "zoals bedoeld in artikel 2, §§ 1/1, b) en 1/2, b)";
7° in paragraaf 2 wordt het tweede lid vervangen als volgt:
"De Koning bepaalt bij een in Ministerraad overlegd besluit wat men verstaat onder loon, onder maandloon, onder voltijdse werknemers met volledige prestaties, onder voltijdse werknemers met onvolledige prestaties, onder deeltijdsen en onder een bedrag dat proportioneel afneemt. Hij kan ook, bij een besluit vastgesteld na overleg in de Ministerraad, naar maximaal bedrag verwijzen met door Hem te bepalen modaliteiten en voorzien dat het individuele loon van de werknemer een nieuwe bepalende factor is. Hij bepaalt ook de modaliteiten voor het aftoppen van de verminderingen bedoeld in § 1, § 1/1 en § 1/2 van dit artikel, artikel 3bis, artikel 3bis/1 en artikel 3bis/2, tot het bedrag aan persoonlijke werknemersbijdrage op de door Hem bepaalde loonelementen. Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen.";
8° in paragraaf 2 worden het huidige vierde en vijfde lid opgeheven.
```

### programme-act-2023-12-22 p-208acd46ffd21d473da3ab4b (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024.
HOOFDSTUK 4. - Flexi-jobs
Afdeling 1. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### programme-act-2023-12-22 p-92bfd43962a6ffc6103dbe44 (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 181. In artikel 38, § 3sexdecies, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, laatstelijk gewijzigd bij de wet van 16 november 2015, worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "25 %" vervangen door de woorden "28 %";
b) in het derde lid worden de woorden "de aangiften met verantwoording van de bijdragen," opgeheven;
c) een lid wordt tussen het derde en het vierde lid ingevoegd, luidende:
"Wat betreft de aangifte met verantwoording van de bijdragen gelden de termijnen bepaald in artikel 21/1 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 2. - Wijziging van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken
```

### programme-act-2026-05-30-justel p-35d03ff1c712ff86f0284eed (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Artikel 97, 24° treedt in werking op een door de Koning te bepalen datum.
TITEL 5. - Sociale zaken
HOOFDSTUK 1. - Sociale werkbonus
```

### programme-act-2026-05-30-justel p-fe9ac2239ddf70d6ee072771 (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 101. In artikel 2, § 1/1, van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, ingevoegd bij de programmawet van 22 december 2023, worden volgende wijzigingen aangebracht:
1° in de bepaling onder a) worden de woorden "geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet" vervangen door de woorden "vermenigvuldigd met 156,9662 procent";
2° in de bepaling onder b) wordt het getal "131,5328" vervangen door het getal "132,1751".
```

### programme-act-2026-05-30-justel p-c914e5478faa290b77caf5bb (cited by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 102. Artikel 101 treedt in werking op 1 januari 2028.
HOOFDSTUK 2. - Eerste aanwervingen
```

### programme-act-2026-05-30-justel p-55304240b827920f0c60b6cd (context by lk-d089d470-fc13-4907-9a6c-dc29d9598565)

```text
Art. 103. Artikel 336, § 1, van de programmawet (I) van 24 december 2002, gewijzigd bij de wetten van 26 december 2015 en van 16 oktober 2023, wordt aangevuld met een lid, luidende:
"G21 is gelijk aan 2000 euro."
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-57a3981b8a3fa0ab127feb5b (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Categorie II
Tot de categorie II behoren de arbeiders die niet volledig vertrouwd zijn met één der in de artikelen 9 en 10 opgesomde beroepen.
Behoren verder tot deze categorie : de arbeiders die bij de uitvoering van hun gewoon werk enige vaardigheid aan de dag leggen.
Onder meer worden volgende taken door de arbeiders van categorie II uitgeoefend :
- Algemene bouwwerken : aanstampers van kasseiwerken; bestuurders van betonmengmachines; dekapeerders met zandstraal; gasfitters; gewone betonwerkers; gewone polijsters van beton; grondwerkers; helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekisting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Werken in samengeperste lucht : boutenklinkers; cementspuiters; loodmateerders;
- Afbraak en/of verwijdering van asbest of van asbesthoudende materialen : arbeiders die specifieke beschermingsmiddelen gebruiken en die blootgesteld zijn aan het asbestrisico;
- Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste of beweegbare stoommachines; voerlui.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f873fcda1d69ae500b49e940 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Categorie II A
Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid.
ln de ondernemingen van marmerbewerking en in de ondernemingen waar witte en blauwe steen wordt gehouwen, worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A.
De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd als arbeiders van de categorie II A.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-176325024dd1390703c07732 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 9. Categorie III
Tot de categorie III behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijsters-specialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtvvagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-54b25dbd55c9d19a80c164ce (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aange- dreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-e6c17041-c675-454d-a202-c4d5122f36b8)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-27861bf59b3c5ef04e7b34d0 (cited by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 3.§ 1. Wanneer het loon van de werknemer of het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, het voorwerp zijn van een overdracht of een beslag, betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check.
§ 2. In geval van overdracht van of in geval van beslag op het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :
1) in geval van overdracht, hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;
2) in geval van beslag, een afschrift van de aanzegging van het beslag.
----------
(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-3e17c64507281680d494abe5 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 februari 1986.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-ee2abb0e-2006-4add-9c2c-d7a004c9d746)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

