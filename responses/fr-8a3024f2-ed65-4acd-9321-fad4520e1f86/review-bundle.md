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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-805d9412-7638-4f5c-bc2a-66b157e7c063

- inputSha256: `2c2fb4337f3f63f26894496b9dbb2ddaf5263d3fb1017ae009948ebdfbb7251a`
- dependencyDigests: `{}`
- passages: income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited), itc-royal-decree-art-95-1-income-2026/p-d599d9e6f359c5d379e8c418 (cited), overtime-relief-royal-decree-2007-06-03/p-bea7f67a54af61edaa9fa887 (context), overtime-relief-royal-decree-2007-06-03/p-94a0dd1733abe485aebb82e7 (cited), overtime-relief-royal-decree-2007-06-03/p-12d0667663bae88f93a24b65 (context), overtime-relief-royal-decree-2007-06-03/p-e272379ab8be5c3c3ec53da1 (context), overtime-relief-royal-decree-2007-06-03/p-3b23947bba14cfd5a81936e5 (cited), overtime-relief-royal-decree-2007-06-03/p-97b370dea0edd7267137080f (context), income-tax-code-art-275-1-income-2027/p-813cbf9ad5acd7fb4020ffc9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-805d9412-7638-4f5c-bc2a-66b157e7c063","kind":"financial","title":"KB/WIB 92 art. 95/1 (version for income 2026): the part of payroll withholding tax on overtime that the employer need not pay over (art. 275/1 ITC 1992) is raised from 24.75% to 32.19% for an hour with a 20% statutory premium and to 41.25% for an hour with a 50 or 100% premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden."},{"id":"e2","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag."},{"id":"e3","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:"},{"id":"e4","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;"},{"id":"e5","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is."},{"id":"e6","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert."},{"id":"e7","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:"},{"id":"e8","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:"},{"id":"e9","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°."},{"id":"e10","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-94a0dd1733abe485aebb82e7","quote":"Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd."},{"id":"e11","sourceId":"overtime-relief-royal-decree-2007-06-03","passageId":"p-3b23947bba14cfd5a81936e5","quote":"Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12"},{"id":"e12","sourceId":"itc-royal-decree-art-95-1-income-2026","passageId":"p-d599d9e6f359c5d379e8c418","quote":"Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)"},{"id":"e13","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor"},{"id":"e14","sourceId":"income-tax-code-art-275-1-income-2027","passageId":"p-813cbf9ad5acd7fb4020ffc9","quote":"treedt in werking op 01.01.2027"}],"actor":{"text":"Employers that withhold payroll tax on the pay for overtime that gives a right to an overtime premium under art. 29 of the Labour Act of 16 March 1971 or art. 7 of royal decree no. 213 of 26 September 1983 (construction joint committee), within the scope of art. 275/1 ITC 1992.","evidenceIds":["e1","e2"]},"action":{"text":"Need not pay over a part of the withholding tax, at a percentage of the gross pay used as the calculation base for the overtime premium that art. 95/1 raises above the 24.75% of the Code.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The raised rates apply within the hour ceilings of the Code, which the decree does not change: 180 hours per year and worker, 280 hours in the cases the Code lists. The ceilings are recorded in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7.","evidenceIds":["e6","e7"]},{"text":"No construction-specific rate: the decree distinguishes only by the statutory overtime premium of the hour (20%, or 50 or 100%). Construction enters only through art. 7 of royal decree no. 213 as a source of a statutory premium and through the hour ceilings.","evidenceIds":["e4","e5","e1"]},{"text":"The rates are the maxima the Code allows the King to set (art. 275/1, fourth paragraph, which art. 95/1 cites).","evidenceIds":["e3","e8"]}],"exceptions":[{"text":"Not for overtime that qualifies for the exemption of art. 38, § 1, first paragraph, 29°/1 or 30° (exempt voluntary overtime).","evidenceIds":["e9"]}],"timing":[{"text":"Set by the royal decree of 3 June 2007 for overtime pay paid or granted from 1 April 2007, confirmed by the Act of 24 July 2008 (art. 12).","evidenceIds":["e10","e11"]},{"text":"In the version for income 2026 the overtime rates are the only paragraph left; the second paragraph was repealed for remuneration from 1 January 2022. The amendment history of art. 95/1 is recorded in lk-61fd2755-c590-4499-aa69-d5eb053452ee.","evidenceIds":["e12"]},{"text":"From 1 January 2027 the amount not paid over is reduced in proportion to the correction factor of art. 2750/2 ITC (version for income 2027; recorded in lk-711fc805-b672-4921-a249-07837543b912).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"32.19% for an overtime hour with a 20% statutory premium; 41.25% for an hour with a 50 or 100% premium; instead of 24.75%.","evidenceIds":["e4","e5","e2"]}],"limitations":["Source: FisconetPlus consolidated text of the royal decree implementing the Income Tax Code 1992 (KB/WIB 92), version for income 2026, read with the FisconetPlus versions of the Code and the Justel text of the royal decree of 3 June 2007. FisconetPlus is an administrative consolidation; the Belgian Official Gazette text governs. Read 9 December 2026.","Which statutory premium an hour carries (20%, 50% or 100%), and therefore which rate applies, follows from the Labour Act and royal decree no. 213, not from this decree; not examined here.","For Flie: overtime hours recorded in approved time entries can be totalled per worker for payroll, but the tax reduction and the withholding exemption are computed by the employer or social secretariat; Flie must not compute or claim them.","Split on 23 December 2026 from lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7; this record states only the employer's withholding tax not paid over (art. 95/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6132bfd7-107a-4814-b28f-b4ae1d584ba7","evidenceIds":["e2"],"note":"Atomic successor: the employer's withholding tax not paid over (art. 95/1)."},{"type":"IMPLEMENTS","target":"lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7","evidenceIds":["e2"],"note":"Art. 95/1 implements art. 275/1 ITC 1992, whose hour ceilings that record holds."}]}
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

## lk-c22859ae-a81d-499a-98d7-278a0f046960

- inputSha256: `ea55f79f0f82e742cc7dd721eff3107b64fe28ec62b3b6abe586ebf6f281c980`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-3c0b92def43f006596ace872 (context), unemployment-royal-decree-1991/p-091f2ff427eb51c8ffb3598b (cited), unemployment-royal-decree-1991/p-89d8ac88c232e05d48a5d32e (cited), unemployment-royal-decree-1991/p-95b2a045c1ace91ab0ac2159 (context), unemployment-royal-decree-1991/p-e6700de650fb39b7273ac7e5 (cited), unemployment-royal-decree-1991/p-a647ea1a1e91a46448a73b9c (context), unemployment-royal-decree-1991/p-d13d23dfb8956ebdd57e2157 (cited), unemployment-royal-decree-1991/p-cd5f4f8f8fbce15c7439fc8c (context), unemployment-royal-decree-1991/p-0cec444a09157796a2c4b234 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context), special-act-institutional-reform-1980-08-08/p-e02b7174e90fe374a8ba8bc9 (context), special-act-institutional-reform-1980-08-08/p-10523f7b748b47e05a62ce8e (cited), special-act-institutional-reform-1980-08-08/p-a50af655735d41e6da80f3f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c22859ae-a81d-499a-98d7-278a0f046960","kind":"definition","title":"Unemployment royal decree art. 79bis § 3: local employment agency (PWA) work is limited to listed users and activities (households, local authorities, schools and non-profits, horticulture and agriculture); commercial undertakings such as construction companies are not in the list (Walloon Region version quoted; Flemish Region version repealed from 2018)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"ten behoeve van natuurlijke personen"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"hulp voor klein tuinonderhoud;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d13d23dfb8956ebdd57e2157","quote":"De aanschafprijs van een PWA-cheque bedraagt 7,00 euro."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-89d8ac88c232e05d48a5d32e","quote":"<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>"},{"id":"e11","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"11° de plaatselijke werkgelegenheidsagentschappen (PWA)."},{"id":"e12","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort."},{"id":"e13","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-10523f7b748b47e05a62ce8e","quote":"blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"2° ten behoeve van de lokale overheden, de activiteiten van \" stadswacht \""},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."}],"actor":{"text":"Users of local employment agency (PWA) workers and the agencies.","evidenceIds":["e1"]},"action":{"text":"PWA activities are limited to: help for natural persons (supervising the sick or children, administrative formalities, small garden maintenance, and household help only for legacy cases); city-watch and unmet-needs activities for local authorities; volunteer-type activities for schools, non-profits and non-commercial associations; in horticulture, the activities within the Joint Committee for horticulture, except mushroom growing and the planting and upkeep of parks and gardens; and in agriculture, seasonal activities at planting and harvest peaks and other temporary activities. The quotes come from the Walloon Region version of the article, which adds a pilot-project category (6°); items 1° to 5° read the same in the federal base text.","evidenceIds":["e1","e2","e3","e4","e17","e16","e15"]},"conditions":[{"text":"The activities of items 3° (unmet needs, for local authorities), 4° (schools, non-profits and non-commercial associations) and 6° (pilot project) may be performed only where the agency has not found them in the regular labour circuits in the municipality. The city-watch activities of item 2° are not subject to this condition.","evidenceIds":["e18"]},{"text":"Local employment agencies (PWA) are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 11°, as inserted with effect from 1 July 2014). As long as the regions keep a PWA system, the federal authority continues the existing payment of unemployment benefits of the workers employed through an agency. Under art. 94 § 1 of the Special Act the authorities charged under existing rules keep exercising those competences under those rules as long as the regional parliament and government have not amended or repealed them. Read together, each regional version of art. 79bis is that region's own rule and the federal base text counts only where a region has not replaced it; this is a reading, see limitations.","evidenceIds":["e11","e12","e13","e14"]}],"exceptions":[{"text":"Laying out and maintaining parks and gardens for the horticultural sector is expressly excluded, as is mushroom growing; small garden maintenance for natural persons is a separate, allowed activity (item 1°, d).","evidenceIds":["e15","e3"]}],"timing":[{"text":"The Flemish Region version of art. 79bis was repealed by the Flemish decree of 7 July 2017 with effect from 1 January 2018.","evidenceIds":["e10"]}],"quantities":[{"text":"Purchase price of a PWA cheque between EUR 5.95 and 7.45 under art. 79bis § 2 of the federal base text; the German-speaking Community version of art. 79 states a price of EUR 7.00 per PWA cheque. Both are recorded; which one a user pays follows from the regional allocation described in the limitations, which is a reading and not a quoted rule.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-32c892b1b7b95e539427218f8745aac9 (p-091f2ff427eb51c8ffb3598b, p-e6700de650fb39b7273ac7e5, p-d13d23dfb8956ebdd57e2157). Context passage: p-89d8ac88c232e05d48a5d32e (repeal of the Flemish Region version).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 11° and art. 94 § 1 are recorded: PWA is a regional matter from 1 July 2014 and existing rules stay until the region changes them. The archived royal decree holds a federal base text of art. 79bis, a Walloon Region version (quoted here, last amended with effect from 1 January 2026), a repealed Flemish Region version and a German-speaking Community version; art. 79 also has Walloon, Brussels, German-speaking Community and Flemish versions. On that basis the Walloon version applies in the Walloon Region, the rule no longer applies in the Flemish Region, and the German-speaking Community version (with the EUR 7.00 cheque) is that Community's own; no Brussels-Capital Region version of art. 79bis is in the archived text, so there the federal base text would still be the rule. This allocation is a reading of the Special Act and the version labels, not a quoted rule: that the German-speaking Community exercises this regional competence rests on a transfer that is not archived, and the Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). The listed user categories do not include commercial construction undertakings, so PWA workers do not appear usable for a construction company's site work; this is a reading of the list, not a verified exclusion.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from special-act-institutional-reform-1980-08-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of item 5° and the items to which the labour-circuit condition applies are now stated."]}
```

## lk-cc8ee435-4894-407d-942e-a2125643734b

- inputSha256: `1765ebd429d0efb5ee6817c032b28b2bf64b45ef0a3d3a9df174a8c5c5848500`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-9db4da0c8c6f2efbb0728340 (context), unemployment-royal-decree-1991/p-bd23f0e5275d4015ed91024a (cited), unemployment-royal-decree-1991/p-bda56b4668a578b4f09f46c6 (cited), unemployment-royal-decree-1991/p-6d035117cfc1fabf4bf70f88 (context), unemployment-royal-decree-1991/p-3522d3b158d4ae868d796e01 (context), unemployment-royal-decree-1991/p-f160718850a5fbc60d2b2d9e (cited), unemployment-royal-decree-1991/p-022fba141e97389b000c39a9 (context), programme-act-2025-07-18/p-3c5cee74ff3fcd54e58f86b9 (context), programme-act-2025-07-18/p-8349ff01b7b8f63703482921 (cited), programme-act-2025-07-18/p-4de7135462e293a6ead7e7a4 (context), programme-act-2025-07-18/p-1cfe11039c3103b368e30d37 (context), programme-act-2025-07-18/p-04b99fcf9255da731af3644c (cited), programme-act-2025-07-18/p-a987f09d0f8c94e4846be11d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc8ee435-4894-407d-942e-a2125643734b","kind":"threshold","title":"Unemployment royal decree art. 52bis: leaving a job, refusing work or outplacement can exclude benefits for 4 to 52 weeks; with 3,120 working days a worker leaving a job may once choose a six-month benefit limit instead","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 weken en ten hoogste 52 weken indien hij werkloos is of wordt in de zin van artikel 51"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"2° een werkweigering of het zich niet aanmelden bij een werkgever;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"gedurende een periode van maximaal zes maanden"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen"},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"een werkverlating in de zin van artikel 51, "},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"De werknemer verliest het recht op uitkeringen wanneer hij opnieuw werkloos wordt in de zin van"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-f160718850a5fbc60d2b2d9e","quote":"het werk heeft hervat als loontrekkende bij een nieuwe werkgever of als zelfstandige voor rekening van een opdrachtgever gedurende een ononderbroken periode van minstens twee maanden"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"(6)<W 2025-07-18/06, art. 118, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"met het opzet uitkeringen aan te vragen;"},{"id":"e12","sourceId":"unemployment-royal-decree-1991","passageId":"p-bda56b4668a578b4f09f46c6","quote":"De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33."},{"id":"e13","sourceId":"programme-act-2025-07-18","passageId":"p-8349ff01b7b8f63703482921","quote":"is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026."},{"id":"e14","sourceId":"programme-act-2025-07-18","passageId":"p-04b99fcf9255da731af3644c","quote":"De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven."},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd."},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-bd23f0e5275d4015ed91024a","quote":"gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd"}],"actor":{"text":"A worker unemployed after leaving a job, refusing suitable work or failing to report to an employer, or (aged 45+) refusing employer-organised outplacement.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Can be excluded from benefits for 4 to 52 weeks (§ 1, which lists further grounds such as not reporting to the employment service or the failure of an individual action plan). Under § 2 he can lose the right to benefits when the job leaving or refusal was done with the intent to claim or keep benefits, and he loses it when he again becomes unemployed in the sense of § 1 within a year of the event that led to an earlier § 1 decision.","evidenceIds":["e1","e7","e11","e8"]},"conditions":[{"text":"For job leaving, the worker may once request that the exclusion be replaced by keeping benefits for at most six months, if he shows at least 3,120 working and assimilated days when leaving; the irrevocable request must reach the unemployment office within thirty days of notification.","evidenceIds":["e4","e5","e6"]},{"text":"The period of at most six months runs from the date on which benefits are claimed after leaving the job and is, where applicable, limited to the period for which the right to benefits was acquired under art. 63, § 2, or art. 114, § 1.","evidenceIds":["e17","e15"]},{"text":"The loss of the right under § 2 ends only when the worker again meets the admission conditions of art. 30 or 33.","evidenceIds":["e12"]}],"exceptions":[{"text":"For failing to put the employer on notice to offer outplacement (art. 51 § 1, 9°), a worker who immediately resumed work for a new employer or principal for at least two uninterrupted months is not regarded as voluntarily unemployed.","evidenceIds":["e9"]},{"text":"An unemployed person who starts training for a shortage occupation in the first three months of that period, and completes it successfully, gets one extension of at most six months, with the same limit of arts. 63, § 2, and 114, § 1.","evidenceIds":["e16","e15"]}],"timing":[{"text":"The six-month option (§ 1) and the rule that the § 2 exclusion ends only on new admission under art. 30 or 33 are the wording in force from 1 March 2026 (Act of 18 July 2025).","evidenceIds":["e10"]},{"text":"Transitional rule: the six-month option (inserted in § 1 by art. 118, 1° of the Programme Act of 18 July 2025) applies where the suitable job is left after 28 February 2026 (art. 208 of that Act).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Exclusion 4-52 weeks; option threshold 3,120 days; six-month benefit limit, once extended by at most six months for completed shortage-occupation training; 30-day request deadline.","evidenceIds":["e1","e4","e5","e6","e16"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-bd23f0e5275d4015ed91024a, p-bda56b4668a578b4f09f46c6, p-f160718850a5fbc60d2b2d9e).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","Outplacement obligations of employers (CAO no. 82, Act of 5 September 2001) were not read. Low direct relevance to Flie.","The record states § 1 (temporary exclusion) and § 2 (loss of the right) together because § 2 builds on an earlier § 1 decision; each clause names its paragraph. § 3 (four weeks for the case of art. 51, § 1, second paragraph, 11°) is not stated.","9 December 2026 follow-up: art. 208 of the Programme Act of 18 July 2025 (source programme-act-2025-07-18) was read and recorded. Outplacement duties of employers (National Labour Council agreement no. 82 of 10 July 2002 and the Act of 5 September 2001) remain unread and are not archived.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2025-07-18, unemployment-royal-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the single extension for training in a shortage occupation and the limit of arts. 63 and 114 are now stated."]}
```

## lk-d089d470-fc13-4907-9a6c-dc29d9598565

- inputSha256: `996a82a1a683f643d6ce7d08500a232f7d744db4fa9ebf0ec60456b23a918126`
- dependencyDigests: `{}`
- passages: programme-act-2023-12-22/p-4f881a95c47e52bae2f5cbab (context), programme-act-2023-12-22/p-2f60489d86e2dd052591fb51 (cited), programme-act-2023-12-22/p-8143d1ede4506f37b66e30ed (cited), programme-act-2023-12-22/p-208acd46ffd21d473da3ab4b (cited), programme-act-2023-12-22/p-92bfd43962a6ffc6103dbe44 (context), programme-act-2026-05-30-justel/p-35d03ff1c712ff86f0284eed (context), programme-act-2026-05-30-justel/p-fe9ac2239ddf70d6ee072771 (cited), programme-act-2026-05-30-justel/p-c914e5478faa290b77caf5bb (cited), programme-act-2026-05-30-justel/p-55304240b827920f0c60b6cd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d089d470-fc13-4907-9a6c-dc29d9598565","kind":"financial","title":"Work bonus reduction of employee social security contributions split into parts A and B with wage thresholds S1, S1bis and S2; maximum amounts of parts A and B set by royal decree (×1.08 for manual workers), from 1 April 2024","actor":{"text":"Employers (and their payroll providers) applying the work bonus reduction of personal social security contributions for low-wage employees under the Law of 20 December 1999.","evidenceIds":["e1"]},"action":{"text":"The work bonus is split into part A and part B. For full-time employees with full performance, part A is 0 above S2, a maximum amount set by royal decree (times 1.08 for manual workers) at or below S1bis, and decreasing proportionally between S1bis and S2; part B is 0 above S1bis, a maximum amount (times 1.08 for manual workers) at or below S1, and decreasing proportionally between S1 and S1bis; the structure applies proportionally to part-time, incomplete-performance, non-monthly and successive-contract cases.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 2, § 2, second paragraph, of the Act of 20 December 1999, as replaced by art. 179, 7° of the Programme Act of 22 December 2023: the King may, by royal decree deliberated in the Council of Ministers, change the amounts of the wage thresholds and of the contribution reduction of §§ 1, 1/1 and 1/2, for all or for some groups of workers. Whether any such royal decree has changed S1, S1bis, S2 or the reduction is unknown: the consolidated Act and the royal decrees are not archived.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Chapter 3 (work bonus) enters into force on 1 April 2024.","evidenceIds":["e4"]},{"text":"Future change: art. 101 of the Programme Act of 30 May 2026 amends the S2 and S1bis thresholds of art. 2, § 1/1, from 1 January 2028 (art. 102). The archived texts show no other statutory change before that date, but the King may change the wage thresholds and the reduction by royal decree (art. 2, § 2, second paragraph, as replaced by art. 179, 7°); such decrees are not archived, so the values that apply on a given date before 1 January 2028 are the statutory formulas of 2023 unless a decree changed them, which is unknown.","evidenceIds":["e5","e6","e7","e8","e9"]}],"quantities":[{"text":"Statutory formulas as enacted by art. 179 (in force 1 April 2024), until art. 101 of the Programme Act of 30 May 2026 applies from 1 January 2028; any change by royal decree under art. 2, § 2, second paragraph, is unknown (not archived): S2 = average minimum monthly income on 1 April 2022 × 157.6814 percent, indexed; S1bis = average minimum monthly income × 131.5328 percent; S1 = average minimum monthly income × 103 percent. The factor 1.08 for manual workers applies to the maximum amounts of parts A and B set by royal decree (§ 1/1 b) and § 1/2 b)), not to the thresholds S1, S1bis and S2.","evidenceIds":["e2","e3","e8","e9"]},{"text":"From 1 January 2028 (Programme Act of 30 May 2026, art. 101, in force under art. 102): S2 = average minimum monthly income × 156.9662 percent (no longer the 1 April 2022 value indexed); S1bis = average minimum monthly income × 132.1751 percent, which also sets the upper limit of part B (§ 1/2 a) refers to S1bis). S1 (103 percent) is not amended by art. 101. Any royal decree under art. 2, § 2, second paragraph, changing these values is unknown (not archived).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Evidence is the archived Dutch consolidated eJustice text of the Programme Act of 22 December 2023 (NUMAC 2023048600, published 29 December 2023, text updated to 2 July 2026). It shows the amending article as enacted, not the current consolidated wording of the amended instrument; check later amendments of Royal Decree no. 38 (or the Code of Economic Law) and the French text in the Belgian Official Gazette.","Flie does not calculate pay or social contributions; this is context for the payroll file handed to the social secretariat, not a rule for Flie to compute.","Maximum amounts are set by royal decree and are not in this source; the related fiscal work bonus (articles 19-20) and later amendments are not covered.","Cross-check 2026-12-08: no archived source on the work bonus (werkbonus) maximum amounts was found by search of the source list for 'work bonus' or 'werkbonus'; the generic royal decree no. 38 and Code of Economic Law caution in this proposition does not concern the work bonus.","Cross-check 2026-12-09 (round N): the related fiscal work bonus mentioned above is now archived as consolidated art. 289ter/1 WIB 92 (income-tax-code-art-289ter-1-income-2026, p-1a0398a7103f4a848e1a2c56; FisconetPlus, administrative publication): a tax credit equal to 33.14 % of part A and 63 % of part B of the social work-bonus reduction actually granted under art. 2, §§ 1/1 and 1/2, of the Act of 20 December 1999, at most EUR 2,000 (indexed amount) per taxable period. These figures are the version for income 2026 (assessment year 2027): personal-income-tax-reform-act-2026-07-15 art. 96, 2° and 4° (p-fa3fb45a8c3744853caf3d1b) raised part B from 52.54 to 63 pct. and the base maximum from EUR 765 to EUR 970 from assessment year 2027 (art. 97, p-7859d7db058d7e63c7598e94), so for 2024 and 2025 income, the first periods this proposition covers, the text read 52.54 pct. and a base of EUR 765; art. 96, 1° and 3° raise the percentages to 35 and 72 pct. from assessment year 2029 (p-c486a94a1427985de9fc7365). EUR 2,000 is the base EUR 970 indexed (970 × 2.0592 = 1,997.42, rounded to the nearest EUR 10; coefficient from an administrative notice). It does not state the social work-bonus maximum amounts, which remain without an archived source. Flie does not calculate pay or social contributions. Current force not certified.","LR5 improvement 2026-12-11: bounded the S2 and S1bis values to 31 December 2027 and added the values from 1 January 2028 set by the Programme Act of 30 May 2026, arts. 101-102 (programme-act-2026-05-30-justel, p-fe9ac2239ddf70d6ee072771, p-c914e5478faa290b77caf5bb). The consolidated Act of 20 December 1999 is still not archived, so other later amendments and the royal decrees setting the maximum amounts remain unchecked.","LR5 improvement 2026-12-11: no longer states that the 2024 values 'stay in force' until 1 January 2028. Art. 2, § 2, second paragraph, as replaced by art. 179, 7° (p-8143d1ede4506f37b66e30ed), lets the King change 'de bedragen van de loongrenzen en de bijdragevermindering' by royal decree; the consolidated Act of 20 December 1999 and any such decree are not archived, so the archived statutory values and the 1 January 2028 change are stated and any intermediate change by royal decree stays unknown. Title and quantities corrected: in § 1/1 b) and § 1/2 b) the words '(maal 1,08 voor de handarbeiders)' qualify the maximum amount set by the King, not the thresholds S1, S1bis and S2.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from programme-act-2023-12-22 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"Art. 179. In artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid, laatst gewijzigd bij de wet van 10 augustus 2015, worden volgende wijzigingen aangebracht:\n1° in paragraaf 1, eerste lid, worden de woorden \"opgedeeld in een luik A en een luik B\" ingevoegd tussen de woorden \"een werkbonus\" en de woorden \"onder de vorm van een vermindering\";\n2° het tekstgedeelte van paragraaf 1, dat aanvangt met de woorden \"Voor de voltijdse werknemers met volledige prestaties:\" en eindigt met de woorden \"bij koninklijk besluit vastgestelde nadere bepalingen.\" wordt opgeheven;\n3° er wordt een nieuwe paragraaf 1/1 ingevoegd, luidende als volgt:"},{"id":"e2","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/1. Het luik A wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S2: 0 euro.\nS2 is gelijk aan het gemiddeld minimum maandinkomen geldend op 1 april 2022, vermenigvuldigd met 157,6814 procent en vanaf die datum aangepast aan de evolutie van het indexcijfer overeenkomstig artikel 2, § 2, derde lid, van deze wet.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1bis: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1bis is gelijk aan het gemiddeld minimum maandinkomen, vermenigvuldigd met 131,5328 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1bis en kleiner dan of gelijk aan S2, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/1, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e3","sourceId":"programme-act-2023-12-22","passageId":"p-2f60489d86e2dd052591fb51","quote":"\" § 1/2. Het luik B wordt als volgt berekend voor de voltijdse werknemers met volledige prestaties:\na) voor de werknemers met een maandelijks loon groter dan S1bis: 0 euro.\nS1bis is gelijk aan het bedrag bepaald in § 1/1, b), lid 2.\nb) voor de werknemers met een maandelijks loon kleiner dan of gelijk aan S1: een maximaal door de Koning bij in Ministerraad overlegd besluit te bepalen bedrag, (maal 1,08 voor de handarbeiders), met afronding tot twee cijfers na de komma, waarbij 0,005 naar boven wordt afgerond.\nS1 is gelijk aan het gemiddeld minimummaandinkomen, vermenigvuldigd met 103 procent.\nc) voor de werknemers met een maandelijks loon groter dan S1 en kleiner dan of gelijk aan dan S1bis, een bedrag dat proportioneel, volgens de bij koninklijk besluit vastgelegde nadere bepalingen, afneemt gaande van het maximaal door de Koning bij besluit overlegd in Ministerraad te bepalen bedrag, zoals bedoeld in artikel 2, § 1/2, b), tot 0,00 euro.\nd) voor voltijdse werknemers met onvolledige prestaties, voor deeltijdse werknemers, voor werknemers aan wie het loon betaald wordt volgens een andere periodiciteit dan een maandelijkse en voor werknemers met opeenvolgende overeenkomsten binnen de tijdspanne van een maand wordt voornoemde verminderingsstructuur proportioneel toegepast volgens de bij koninklijk besluit vastgestelde nadere bepalingen.\";"},{"id":"e4","sourceId":"programme-act-2023-12-22","passageId":"p-208acd46ffd21d473da3ab4b","quote":"Art. 180. Dit hoofdstuk treedt in werking op 1 april 2024."},{"id":"e5","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"vervangen door de woorden \"vermenigvuldigd met 156,9662 procent\";"},{"id":"e6","sourceId":"programme-act-2026-05-30-justel","passageId":"p-fe9ac2239ddf70d6ee072771","quote":"in de bepaling onder b) wordt het getal \"131,5328\" vervangen door het getal \"132,1751\"."},{"id":"e7","sourceId":"programme-act-2026-05-30-justel","passageId":"p-c914e5478faa290b77caf5bb","quote":"Art. 102. Artikel 101 treedt in werking op 1 januari 2028."},{"id":"e8","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"7° in paragraaf 2 wordt het tweede lid vervangen als volgt:"},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-8143d1ede4506f37b66e30ed","quote":"Hij kan bij een in Ministerraad overlegd besluit (voor alle of voor sommige groepen van werknemers) de bedragen van de loongrenzen en de bijdragevermindering, bedoeld in § 1, § 1/1 en § 1/2 wijzigen."}]}
```

## lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb

- inputSha256: `e8b732132623fd891d618fa4e8b08c553852b0b9a382da422de245402bab3bf8`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb","kind":"deadline","title":"Social Security Act of 27 June 1969, art. 30bis, § 3, fifth and sixth paragraphs: a jointly liable contractor or principal without staff or without own social debts is shown as a debtor in the public database if it does not pay within thirty days after a registered formal notice","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid."}],"actor":{"text":"A contractor or principal without staff, or one identified by RSZ as an employer without own social debts, that is held jointly liable under §§ 3 and 4.","evidenceIds":["e1","e2"]},"action":{"text":"Is shown as a debtor in the database accessible to the public if it does not settle the amounts claimed; the party without staff is treated as an employer that is a debtor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The sums claimed under joint liability count as social debts in these two situations. The text does not say so for other jointly liable parties.","evidenceIds":["e3"]}],"timing":[{"text":"Within thirty days after a registered formal notice is sent.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Thirty days.","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026). Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Split on 23 December 2026 from lk-779d3696-bfdc-4084-9c84-e2ecd192aafc; this record states only the listing of a jointly liable party that does not pay (§ 3, fifth and sixth paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-779d3696-bfdc-4084-9c84-e2ecd192aafc","evidenceIds":["e1"],"note":"Atomic successor: the listing of a jointly liable party that does not pay (§ 3, fifth and sixth paragraphs)."}]}
```

## lk-d5f1d418-7564-4529-bf2d-5db80521a4df

- inputSha256: `822f8a92f2e2c38b4d55cb19f6d20453eafcf4c12e917044b8e9ce101643c691`
- dependencyDigests: `{"lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e": "a5b4b32d887d9e098ef1da2e62e3b28841137d21ba25d56153a5ae7067c8aa26"}`
- passages: temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), temporary-work-act-1987/p-e5de4690e307dfe89bd5fd83 (cited), temporary-work-act-1987/p-1be59d853ac438320f9e79d5 (context), nar-cao-108-temporary-work-coordinated/p-1665b32ff343c23563a0ccf7 (context), nar-cao-108-temporary-work-coordinated/p-a4066e06c352bcce4773202e (cited), nar-cao-108-temporary-work-coordinated/p-37146261ce389e1db803172b (context), nar-cao-108-temporary-work-coordinated/p-e0a8e7dc3ebd6aace781b787 (context), nar-cao-108-temporary-work-coordinated/p-250f2dee20ae3823a1c11069 (cited), nar-cao-108-temporary-work-coordinated/p-3f42e6502d22a659f9a8bdda (cited), nar-cao-108-temporary-work-coordinated/p-b0b869de6fdacfd6e283e798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5f1d418-7564-4529-bf2d-5db80521a4df","kind":"obligation","title":"Temporary Work Act art. 8bis: successive daily agency contracts at the same user are allowed only if the user can show a need for flexibility; otherwise the agency owes the agency worker an indemnity of two weeks' wages","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten."},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4066e06c352bcce4773202e","quote":"[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume\nbij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is\naan de aard van de opdracht.]1"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-250f2dee20ae3823a1c11069","quote":"Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124\nvoor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen\nwat de duur en de procedure van die tijdelijke arbeid betreft."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-3f42e6502d22a659f9a8bdda","quote":"§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"The user, who must show the need; the temporary-work agency, which owes the indemnity.","evidenceIds":["e1","e2"]},"action":{"text":"The user must be able to show the need for flexibility that justifies successive daily agency contracts. If the user cannot, the agency owes the agency worker, besides wages, an indemnity.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Successive daily contracts are agency contracts at the same user that each last at most 24 hours and follow each other immediately, or are separated at most by a public holiday or by the usual inactivity days that apply at the user for the worker category concerned.","evidenceIds":["e3"]},{"text":"How the need is shown is set by a generally binding collective agreement of the National Labour Council. Under agreement no. 108, art. 33, § 3 the need is proved for as far as and to the extent that the work volume depends on external factors, fluctuates strongly or is linked to the nature of the assignment.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Construction (Joint Committee 124): agreement no. 108, art. 11, § 1 allows no daily agency contract between the agency and the agency worker, so on its text art. 8bis leaves a construction user no room for them.","evidenceIds":["e6","e7"]}],"timing":[{"text":"In force from 1 September 2013.","evidenceIds":["e8"]}],"quantities":[{"text":"Indemnity equal to the wage that would have been due under a two-week agency contract.","evidenceIds":["e2"]}],"limitations":["Research package rq-01ebf463cc33d7775baa532330acd88d (p-e5de4690e307dfe89bd5fd83).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, further National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated below. Legislation.","Agreement no. 108 was read in the coordinated text of the National Labour Council (no. 108/2 of 24 July 2018 included), not in the Official Gazette. The construction ban and its consequences are recorded in lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e and in arts. 11 and 15 of the PC 124 agreement of 4 December 2014.","Split on 23 December 2026 from lk-e3535fea-65e8-49d5-842e-95019cfa7b82; this record states only the need for flexibility and the indemnity.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e3535fea-65e8-49d5-842e-95019cfa7b82","evidenceIds":["e1"],"note":"Atomic successor: the need for flexibility and the indemnity."},{"type":"DEPENDS_ON","target":"lk-077899a7-dee1-4cd0-a5bf-de027c56ea6e","evidenceIds":["e1"],"note":"That record holds the ban on one-day agency contracts in construction."}]}
```

## lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf

- inputSha256: `65c6ea57400d192654f798d1ef5c98aa0b4a34658402f96d3f5168045fce4ef3`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-38184e3c1e59d60eb11b386a (context), unemployment-royal-decree-1991/p-630609f8f0500581af69a94f (cited), unemployment-royal-decree-1991/p-ad824186f22202cae0ad4d51 (context), unemployment-royal-decree-1991/p-91ca336f898d1309dc37b3c6 (cited), unemployment-royal-decree-1991/p-145af015f50c2b846f46d071 (cited), unemployment-royal-decree-1991/p-66a1ec8a420b5b91584dcf33 (context), unemployment-royal-decree-1991/p-a48d7b463b579f023ff88acf (cited), unemployment-royal-decree-1991/p-a1ce8706e68be2c9c2d54e9d (context), unemployment-royal-decree-1991/p-fc3a9502768c8b100693f879 (context), unemployment-royal-decree-1991/p-73df3713619ef354e1a36938 (context), unemployment-royal-decree-1991/p-4b3fd2bdf70af1226cbb3f35 (cited), unemployment-royal-decree-1991/p-b411e7b8c53a3c70aa0db990 (context), unemployment-ministerial-decree-1991/p-3654ebd1fdee8e8983b1961d (context), unemployment-ministerial-decree-1991/p-da09357910d233b4492d5997 (cited), unemployment-ministerial-decree-1991/p-8b6a0c31386ce5dd72746892 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf","kind":"definition","title":"Unemployment royal decree arts. 37, 38 and 41: working days count only if paid at least the minimum wage with social security deductions; days of temporary unemployment benefit are assimilated, except voluntary part-time (art. 108) days for full-time admission","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"de normale werkelijke arbeid en de meerprestaties zonder inhaalrust"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"een loon werd betaald dat ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"op het uitbetaalde loon de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27"},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-91ca336f898d1309dc37b3c6","quote":"de dagen inhaalrust;"},{"id":"e6","sourceId":"unemployment-royal-decree-1991","passageId":"p-a48d7b463b579f023ff88acf","quote":"komen de dagen waarvoor een werkloosheidsuitkering in toepassing van artikel 108 werd toegekend, niet in aanmerking om in toepassing van artikel 30 toegelaten te worden tot het recht op werkloosheidsuitkeringen."},{"id":"e7","sourceId":"unemployment-royal-decree-1991","passageId":"p-a48d7b463b579f023ff88acf","quote":"(1)<W 2025-07-18/06, art. 111, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-145af015f50c2b846f46d071","quote":"(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-4b3fd2bdf70af1226cbb3f35","quote":"De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"wordt de vergoeding ontvangen door de leerling in het kader van een leerovereenkomst niet beschouwd als een loon dat voldoet aan"},{"id":"e12","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"Voor een ononderbroken voltijdse tewerkstelling gedurende een volledig kwartaal worden 78 arbeidsdagen in rekening gebracht."},{"id":"e13","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"A/R x 6, waarbij\nA overeenstemt met het aantal dagen waarop arbeidsprestaties werden verricht overeenkomstig artikel 37 van het koninklijk besluit\nR overeenstemt met de gemiddelde wekelijkse arbeidsduur uitgedrukt in dagen,\nen waarbij het aldus bekomen aantal dagen gemiddeld per kwartaal 78 niet mag overschrijden."},{"id":"e14","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-da09357910d233b4492d5997","quote":"Voor een deeltijdse tewerkstelling wordt het aantal arbeidsdagen bekomen door het aantal arbeidsuren te delen door één zesde van deze van de maatpersoon."},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-630609f8f0500581af69a94f","quote":"De in het buitenland verrichte arbeid komt slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden."}],"actor":{"text":"Workers whose working days are counted for admission to unemployment benefits.","evidenceIds":["e1"]},"action":{"text":"Normal actual work and overtime without compensatory rest count as work performances if paid at least the minimum wage binding the undertaking (set by law, regulation or collective agreement or, failing that, by custom) and subject to social security deductions including the unemployment sector.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Assimilated days include compensatory rest days and days for which a temporary unemployment benefit under art. 27, 2°, a) was granted (art. 38, from 1 March 2026).","evidenceIds":["e4","e5","e9"]},{"text":"Work abroad counts only within the limits of bilateral and international treaties, and only if the worker, after the work abroad, completed periods of work as an employee under the Belgian scheme for at least three months.","evidenceIds":["e15"]},{"text":"The allowance an apprentice receives under an apprenticeship contract is not a wage that meets the minimum-wage condition (art. 37 § 3).","evidenceIds":["e11"]}],"exceptions":[{"text":"Days for which a benefit was granted under art. 108 (voluntary part-time worker's half benefits for temporary unemployment) do not count for admission as a full-time worker under art. 30.","evidenceIds":["e6","e10"]}],"timing":[{"text":"Art. 41 in this wording from 1 March 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Conversion into working days (ministerial decree of 26 November 1991, art. 7): an uninterrupted full-time employment during a full quarter counts for 78 working days; otherwise, for full-time work, days = A/R x 6 (A the days on which work was performed under art. 37, R the average weekly working time in days), with at most 78 a quarter on average; for part-time work, the hours divided by one sixth of the reference person's weekly hours, rounded up, with the same cap.","evidenceIds":["e12","e13","e14"]}],"limitations":["Research package rq-02c424b01aca8784044125388dc7007f (p-630609f8f0500581af69a94f, p-a48d7b463b579f023ff88acf). Context passages outside the package: p-91ca336f898d1309dc37b3c6 and p-145af015f50c2b846f46d071 (art. 38 and its amendment footnotes), p-4b3fd2bdf70af1226cbb3f35 (art. 108).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026 follow-up: the conversion rule was read in the archived ministerial decree of 26 November 1991 (source unemployment-ministerial-decree-1991, art. 7; art. 8 doubles the result into half days for voluntary part-time workers) and is now recorded as a quantity. The special rules of arts. 9 to 13 of that decree were not recorded. For Flie, accurate paid-hours exports support working-day counts kept by payroll, not by Flie.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the three months of Belgian work must follow the work abroad."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### itc-royal-decree-art-95-1-income-2026 p-d599d9e6f359c5d379e8c418 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 951, tweede lid (opgeheven), is van toepassing op de bezoldigingen die vanaf 01.01.2022 worden betaald of toegekend (art. 3 en 12, 2de lid, progW 27.12.2021 - B.S. 31.12.2021; Numac: 2021043625)
In uitvoering van artikel 2751, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 % verhoogd tot:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
(...)
```

### overtime-relief-royal-decree-2007-06-03 p-bea7f67a54af61edaa9fa887 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2. In artikel 95.1 van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 22 augustus 2006 en gewijzigd bij koninklijke besluiten van 21 december 2006 en 12 maart 2007, worden volgende wijzigingen aangebracht :
1° vóór het eerste lid wordt het volgende lid toegevoegd :
" In uitvoering van artikel 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992, wordt het in het derde lid van datzelfde artikel vermelde percentage van 24,75 pct. verhoogd tot :
- 32,19 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 pct. van toepassing is;
- 41,25 pct. voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 pct. van toepassing is. ".
2° in het tweede lid worden de woorden " van het Wetboek van de inkomstenbelastingen 1992 " vervangen door de woorden " van hetzelfde Wetboek ".
```

### overtime-relief-royal-decree-2007-06-03 p-94a0dd1733abe485aebb82e7 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 3. Dit besluit is van toepassing op de vanaf 1 april 2007 betaalde of toegekende bezoldigingen betreffende uren die als overwerk zijn gepresteerd.
```

### overtime-relief-royal-decree-2007-06-03 p-12d0667663bae88f93a24b65 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 4. Onze Vice-Eerste Minister en Minister van Financiën is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 juni 2007.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Financiën,
D. REYNDERS.
```

### overtime-relief-royal-decree-2007-06-03 p-e272379ab8be5c3c3ec53da1 (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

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
Dossiernummer : 2007060351
Naar boven
Naar boven
```

### overtime-relief-royal-decree-2007-06-03 p-3b23947bba14cfd5a81936e5 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Titel
2007003204
3 JUNI 2007. - Koninklijk besluit tot uitvoering van de artikelen 154bis, derde lid, en 275.1, vierde lid, van het Wetboek van de inkomstenbelastingen 1992. (NOTA : Bekrachtigd met uitwerking op de datum van zijn inwerkingtreding bij W 2008-07-24/35, art. 12, 10).
Bron: Financiën
Publicatie: 19 juni 2007
Nummer: 2007003204
bladzijde: 33485
Dossiernummer: 2007-06-03/51
Inwerkingtreding : 29 juni 2007
```

### overtime-relief-royal-decree-2007-06-03 p-97b370dea0edd7267137080f (context by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Inhoudstafel
```

### income-tax-code-art-275-1-income-2027 p-813cbf9ad5acd7fb4020ffc9 (cited by lk-805d9412-7638-4f5c-bc2a-66b157e7c063)

```text
Art. 2751, twaalfde lid (ingevoegd), treedt in werking op 01.01.2027 (art. 20 en 33, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
Het bedrag van de bedrijfsvoorheffing dat op grond van de overige bepalingen van dit artikel niet in de Schatkist moet worden gestort, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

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

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-851bdea3-179b-4c60-a4c6-97ab9dbaaa99, lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb)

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

### unemployment-royal-decree-1991 p-3c0b92def43f006596ace872 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per kalendermaand niet overschrijden.
In afwijking van het vorige lid mag de PWA-werknemer per kalendermaand evenwel slechts ten hoogste 45 activiteitsuren verrichten die betrekking hebben op de activiteiten ten behoeve van natuurlijke personen, bedoeld in § 3, eerste lid, 1°, a) en/of c) en/of ten behoeve van de lokale overheden, bedoeld in § 3, eerste lid, 3°, en/of ten behoeve van verenigingen zonder winstoogmerk, andere dan onderwijsinstellingen, en andere niet-commerciële verenigingen bedoeld in § 3, eerste lid, 4°.
In afwijking van het eerste lid mag de PWA-werknemer die seizoens- en gelegenheidsgebonden activiteiten verricht in de land- en tuinbouwsector, bedoeld in § 3, eerste lid, 5°, ten hoogste 150 activiteitsuren per kalendermaand verrichten, waarvan ten hoogste 70 activiteitsuren die geen seizoens- en gelegenheidsgebonden activiteiten in de land- en tuinbouwsector zijn, waarvan ten hoogste 45 activiteitsuren die betrekking hebben op de activiteiten bedoeld in het vorige lid.
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld in de vorige leden.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
Art. 79bis_WAALS_GEWEST.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
```

### unemployment-royal-decree-1991 p-091f2ff427eb51c8ffb3598b (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
[7 6° ten behoeve van de personen bedoeld in 1° tot 4°, de activiteiten die een structuur, actief op het grondgebied van het betrokken PWA en geselecteerd in het kader van de door FOREm gelanceerde oproep tot het indienen van projecten in het kader van het proefproject "Territoire zéro chômeur de longue durée", voornemens is uit te voeren in het kader van het proefproject.]7
De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
```

### unemployment-royal-decree-1991 p-89d8ac88c232e05d48a5d32e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar [8 ...]8 niet overschrijden.
[8 ...]8
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld [8 in het vorige lid]8.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2021-12-22/21, art. 244, 304; Inwerkingtreding : 01-01-2022>
(6)<DWG 2022-12-21/67, art. 237, 314; Inwerkingtreding : 01-01-2023>
(7)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
(8)<BWG 2026-01-22/04, art. 2, 331; Inwerkingtreding : 01-01-2026>
Art. 79bis_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>
Art. 79bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 )
§ 1. [6 ...]6
§ 2. [6 ...]6
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
```

### unemployment-royal-decree-1991 p-95b2a045c1ace91ab0ac2159 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<DVR 2016-12-09/06, art. 25, 260; Inwerkingtreding : 18-01-2017>
(5)<DVR 2017-07-07/30, art. 57, 273; Inwerkingtreding : 01-01-2018>
```

### unemployment-royal-decree-1991 p-e6700de650fb39b7273ac7e5 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79bis.<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
```

### unemployment-royal-decree-1991 p-a647ea1a1e91a46448a73b9c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
De in deze paragraaf voorziene beslissingen worden genomen door een College van directeurs of hun plaatsvervangers, samengesteld uit drie leden die aangewezen worden door de Rijksdienst onder zijn ambtenaren die titularis zijn van de graad van directeur van het werkloosheidsbureau of titularis zijn van een graad van minstens rang 13, en worden met een aangetekend schrijven aan het agentschap ter kennis gebracht.
Het agentschap kan binnen een termijn van 30 kalenderdagen volgend op de ontvangst van de beslissing bij het beheerscomité beroep aantekenen. De termijn van 30 kalenderdagen is een vervaltermijn. Het beheerscomité beslist binnen een termijn van (zestig kalenderdagen) te rekenen vanaf de ontvangst van het beroepschrift.) <KB 2002-06-05/32, art. 1, 114; Inwerkingtreding : 28-06-2002, maar zie ook artikel 2 van KB 2002-06-05/32> <KB 2007-01-10/31, art. 2, 3°, 159; Inwerkingtreding : 22-01-2007; zie ook art. 3>
(§ 13. De Minister kan, op voorstel van het beheerscomité, de bedragen vermeld in § 8, eerste en derde lid, § 9, eerste lid en § 10, vierde lid, 3° elk jaar met ingang van 1 maart aanpassen, rekening houdende met de evolutie van het netto-inkomen uit laagbetaalde arbeid als loontrekkende tijdens het voorgaande kalenderjaar.
De PWA-werknemer is gerechtigd op het bedrag dat in toepassing van het vorig lid geldt op het tijdstip van de uitbetaling van de PWA-cheque door de uitbetalingsinstelling of dat geldt voor de maand waarvoor de verzekeringmaatschappij de toeslag bedoeld in § 10, vierde lid, 3°, betaalt.) <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<BESL 2026-02-21/01, art. 1, 330; Inwerkingtreding : 01-03-2026>
(5)<BESL 2026-10-01/03, art. 1, 335; Inwerkingtreding : 01-09-2026>
Art. 79_DUITSTALIGE_GEMEENSCHAP.
<KB 1996-11-28/36, art. 1, 055; Inwerkingtreding : 01-06-1994> § 1. [4 ...]4
§ 2. [4 Op een gebruikersformulier dat ter beschikking wordt gesteld door het plaatselijk werkgelegenheidsagentschap bedoeld in artikel 8, § 1, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, omschrijft de kandidaat-gebruiker de door de PWA-werknemer te verrichten activiteit die men niet aantreft in de reguliere arbeidscircuits en die in het Duitse taalgebied verricht wordt.
De kandidaat-gebruiker biedt het ingevulde gebruikersformulier ter validering aan bij het plaatselijk werkgelegenheidsagentschap bedoeld in het eerste lid [9 ...]9.
Het plaatselijk werkgelegenheidsagentschap valideert het gebruikersformulier [9 ...]9 indien de aangegeven activiteit overeenkomstig 79bis, § 3, verricht mag worden en bezorgt één exemplaar aan de gebruiker. Het plaatselijk werkgelegenheidsagentschap behoudt het tweede exemplaar. [9 ...]9
[9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, krijgt toegang tot een persoonlijke zone van een elektronisch portaal dat ter beschikking wordt gesteld door de Dienst voor arbeidsbemiddeling.]9
De kandidaat-gebruiker mag de activiteit slechts laten verrichten indien hij in het bezit is van een gevalideerd gebruikersformulier.
De [6 Gemeenschapsminister]6 bepaalt de inhoud en het model van het gebruikersformulier.]4
§ 3. [9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, kan PWA-cheques kopen als hij:
1° die PWA-cheques bestelt via zijn persoonlijke zone op het elektronische portaal. Hij maakt aan het plaatselijk werkgelegenheidsagentschap een bedrag over dat overeenstemt met het gewenste aantal PWA-cheques vermenigvuldigd met de aanschafprijs van een PWA-cheque;
```

### unemployment-royal-decree-1991 p-d13d23dfb8956ebdd57e2157 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
2° zich de PWA-cheques ter plaatse aanschaft bij het plaatselijk werkgelegenheidsagentschap.
De aanschafprijs van een PWA-cheque bedraagt 7,00 euro. Na advies van het beheerscomité van de Dienst voor arbeidsbemiddeling kan de Gemeenschapsminister dat bedrag aanpassen.
Met een PWA-cheque wordt één activiteitsuur betaald overeenkomstig § § 5 tot 6.
Een PWA-cheque staat op naam van de gebruiker die hem heeft gekocht en kan niet aan andere gebruikers worden overgedragen.]9
(§ 4. [9 Onverminderd de voorwaarden bepaald in de wet van 14 juli 1994 betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen en de uitvoeringsbesluiten ervan, worden de volgende personen beschouwd als werkzoekenden die activiteiten kunnen uitoefenen in het kader van het plaatselijk werkgelegenheidsagentschap overeenkomstig artikel 8, § 3, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor zover zij hun hoofdverblijfplaats in België hebben, niet langer onderworpen zijn aan de deeltijdse leerplicht en de wettelijke pensioenleeftijd niet hebben bereikt:
1° de werkzoekende die de leeftijd van 45 jaar nog niet heeft bereikt en al minstens één jaar als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven;
2° de werkzoekende die de leeftijd van 45 jaar heeft bereikt en al minstens zes maanden als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven.
In afwijking van het eerste lid kunnen werkzoekenden vanaf de eerste dag dat ze als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling zijn ingeschreven, activiteiten verrichten in het kader van het plaatselijk werkgelegenheidsagentschap, voor zover zij niet direct aan het werk kunnen op de primaire arbeidsmarkt en PWA-activiteiten zinvol kunnen zijn voor hun integratie op de arbeidsmarkt. Die werkzoekenden hebben een grote achterstand op de arbeidsmarkt door sociale of gezondheidsgerelateerde problemen of door een gebrek aan kwalificaties of taalkennis. In geval van sociale of gezondheidsgerelateerde problemen zijn ze bovendien niet in staat minstens halftijds te werken.
In afwijking van het eerste en het tweede lid mogen werklozen die als deeltijdse werknemers tewerkgesteld zijn en werklozen die het stelsel van werkloosheid met bedrijfstoeslag genieten of een aanvullende vergoeding voor ontslagen oudere grensarbeiders ontvangen, geen activiteit verrichten overeenkomstig dit artikel.
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de voorwaarden inzake de duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
De periodes bepaald in artikel 3, 1°, 2°, 3°, 6° en 9°, van het besluit van 28 september 2018 tot uitvoering van het decreet van 28 mei 2018 betreffende de AktiF- en AktiF PLUS-maatregel ter bevordering van de werkgelegenheid, worden gelijkgesteld met de in het eerste, tweede en vijfde lid vermelde duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
Het plaatselijk werkgelegenheidsagentschap bezorgt de PWA-arbeidsovereenkomst vermeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, vóór de aanvang van de prestaties, aan de werkzoekende die prestaties verricht in het kader van een plaatselijk werkgelegenheidsagentschap.
Het plaatselijk werkgelegenheidsagentschap bezorgt aan de PWA-werknemer maandelijks een prestatieformulier waaruit blijkt dat de PWA-werknemer aan de vereisten voldoet om activiteiten te verrichten met toepassing van dit artikel. Die activiteiten mogen alleen verricht worden door PWA-werknemers die in het bezit zijn van een geldig prestatieformulier. Een PWA-werknemer kan voor verschillende gebruikers werken.
Voor elk aangevangen activiteitsuur noteert de PWA-werknemer, vóór de aanvang van de prestaties, de datum, het uur en de naam of benaming van de gebruiker op zijn prestatieformulier.]9
(§ 4bis. [4 ...]4
§ 5. [9 Op het einde van elke maand vullen de gebruiker en de PWA-werknemer samen een attest in waaruit blijkt hoeveel aangevangen activiteitsuren de PWA-werknemer bij de gebruiker heeft verricht. Dat prestatieattest wordt opgemaakt in twee exemplaren en wordt ondertekend door beide partijen.
De gebruiker bewaart zijn exemplaar gedurende één jaar.
De PWA-werknemer dient zijn prestatieattesten samen met zijn prestatieformulier maandelijks in bij de Dienst voor arbeidsbemiddeling.
De Dienst voor arbeidsbemiddeling verklaart de door de PWA-werknemer ingediende activiteitsuren ongeldig, als betrokkene niet voldoet aan de voorwaarden vermeld in paragraaf 4 of als het aantal activiteitsuren hoger is dan de grenzen vermeld in artikel 79bis, § 4.
De Dienst voor arbeidsbemiddeling betaalt aan de PWA-werknemer maandelijks een bedrag van 6,00 euro per niet ongeldig verklaard activiteitsuur dat betrokkene heeft ingediend.]9
```

### unemployment-royal-decree-1991 p-cd5f4f8f8fbce15c7439fc8c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 6. [9 De gebruiker heeft een PWA-tegoed dat gelijk is aan de som van de overeenkomstig § 3 aangekochte PWA-cheques, verminderd met de som van de overeenkomstig § 5 ingediende activiteitsuren die PWA-werknemers bij de gebruiker hebben verricht. De Dienst voor arbeidsbemiddeling trekt deze activiteitsuren maandelijks af van het PWA-tegoed van de gebruiker, waarbij de activiteitsuren eerst in mindering worden gebracht van de PWA-cheques die het langst geleden zijn aangekocht.
De gebruiker mag alleen activiteiten laten verrichten, als hij een positief saldo op zijn PWA-tegoed heeft. Als in een maand de door PWA-werknemers overeenkomstig § 5 ingediende, bij de gebruiker verrichte activiteitsuren het PWA-tegoed overschrijden, vordert de Dienst voor arbeidsbemiddeling het verschil, vermenigvuldigd met de in § 3, tweede lid, bepaalde aanschafprijs, terug van de gebruiker.
De gebruiker kan zijn resterende PWA-tegoed te allen tijde op verzoek en zonder opgave van redenen door de Dienst voor arbeidsbemiddeling laten terugbetalen. Het terug te betalen bedrag wordt berekend door het in het eerste lid omschreven PWA-tegoed te vermenigvuldigen met de betaalde aanschafprijs van de overeenkomstig § 3 aangekochte PWA-cheques.
In afwijking van het derde lid wordt het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt voor de PWA-cheques die aanleiding geven tot een fiscaal attest en waarvoor de terugbetaling na het kalenderjaar van de aankoop wordt gevraagd, berekend door de aanschafprijs te vermenigvuldigen met het verschil tussen 100% en het percentage bepaald in artikel 145/21, tweede lid, van het Wetboek van de Inkomstenbelastingen 1992. Het verschil tussen de aanschafprijs en het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt, wordt in dit geval aan het Waals Gewest betaald.]9
§ 7. [4 De Dienst voor arbeidsbemiddeling verklaart het gebruikersformulier van de gebruiker ongeldig als de gebruiker :
1° een activiteit laat verrichten die niet beantwoordt aan de activiteit vermeld op zijn overeenkomstig § 2 gevalideerd gebruikersformulier;
2° zijn verplichtingen niet nakomt die vastgelegd zijn in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst;
3° [9 het in paragraaf 5 vermelde maandelijkse prestatieattest niet binnen de gestelde termijn invult en ondertekent;]9
4° de in § 9, tweede lid, bedoelde tegemoetkoming in de verplaatsingskosten van de PWA-werknemer niet binnen de gestelde termijn uitbetaalt;
5° de tegemoetkoming in de verplaatsingskosten van de PWA-werknemer, vermeld in artikel 5 [9 ...]9 van het koninklijk besluit van 17 december 1999 betreffende de PWA-werknemers van wie het loon betaald wordt door de openbare centra voor maatschappelijk welzijn, niet binnen de gestelde termijn uitbetaalt;
[9 6° een negatief saldo op zijn PWA-tegoed heeft en geen gevolg geeft aan de in § 6, tweede lid, vermelde terugvordering door de Dienst voor arbeidsbemiddeling binnen een maand nadat hij daarvan schriftelijk in kennis is gesteld door de Dienst voor arbeidsbemiddeling.]9
In de gevallen vermeld in het eerste lid kan de gebruiker gedurende een periode van twaalf maanden geen activiteiten laten verrichten met toepassing van dit artikel. Tijdens die periode kan de gebruiker geen PWA-cheques aankopen en kan het plaatselijk werkgelegenheidsagentschap geen gebruikersformulier valideren dat door die gebruiker ingediend wordt.
De Dienst voor arbeidsbemiddeling bezorgt die beslissing binnen een termijn van dertig kalenderdagen aan de betrokken gebruikers.
Binnen een termijn van dertig kalenderdagen die ingaat vanaf de kennisneming van de beslissing, kan de betrokken gebruiker bij de Gemeenschapsminister beroep instellen tegen de beslissing van de Dienst voor arbeidsbemiddeling.
De Gemeenschapsminister neemt een beslissing en brengt die beslissing binnen twee maanden na ontvangst van het beroep ter kennis van de indiener van het beroep en van de Dienst voor arbeidsbemiddeling.
Indien de Gemeenschapsminister geen beslissing neemt binnen de termijn vermeld in het vijfde lid worden de straffen bepaald in het eerste en het tweede lid toegepast.
De activiteiten worden, wat de werkloze betreft, niet beschouwd als verricht in het kader van een plaatselijk werkgelegenheidsagentschap indien de werkloze te kwader trouw heeft gehandeld, inzonderheid als hij niet toegelaten activiteiten uitoefent.]4
§ 8. [9 De Dienst voor arbeidsbemiddeling bezorgt de gebruiker die een natuurlijke persoon is, elk jaar vóór 1 april een fiscaal attest waarin de bedragen worden vermeld die de gebruiker in het voorgaande kalenderjaar heeft gebruikt voor de aankoop van PWA-cheques overeenkomstig § 3.
[10 Van die bedragen worden de bedragen afgetrokken die de Dienst voor arbeidsbemiddeling aan de gebruikers heeft terugbetaald en die betrekking hebben op de PWA-cheques die in het vorige kalenderjaar overeenkomstig paragraaf 3 zijn aangekocht en waarvoor de terugbetaling overeenkomstig § 6, derde lid, ook in het vorige kalenderjaar heeft plaatsgevonden]10.
De Dienst voor arbeidsbemiddeling geeft de gegevens vermeld in de fiscale attesten elk jaar vóór 1 maart door aan de Federale Overheidsdienst Financiën.]9
```

### unemployment-royal-decree-1991 p-0cec444a09157796a2c4b234 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) [6 hulp bij toezicht op, opvang, begeleiding of ondersteuning van kinderen, zieken, ouderen of personen met ondersteuningsbehoefte;]6
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;
f) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5
2° [5 ...]5
3° [6 ten behoeve van het Ministerie, de instellingen van openbaar nut, het Parlement en de Sociaal-Economische Raad van de Duitstalige Gemeenschap, alsook ten behoeve van de lokale besturen van het Duitse taalgebied]6, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.
[5 ...]5
§ 4. [5 De activiteiten vermeld in het kader van het plaatselijk werkgelegenheidsagentschap mogen, voor de PWA-werknemer met [6 hoofdverblijfplaats]6 in het Duitse taalgebied, 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per maand niet overschrijden.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### special-act-institutional-reform-1980-08-08 p-e02b7174e90fe374a8ba8bc9 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 93.De wet van 21 juli 1971 betreffende de bevoegdheid en de werking van de Cultuurraden voor de Nederlandse Cultuurgemeenschap en voor de Franse Cultuurgemeenschap, met uitzondering van de artikelen 4 en 5, en de wet van 20 januari 1978 houdende organisatie van de vormen van internationale culturele samenwerking, in toepassing van artikel [1 127, § 1]1 , van de Grondwet, worden opgeheven.
----------
(1)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-10523f7b748b47e05a62ce8e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 94.(§ 1.) Onverminderd het bepaalde in artikel 83, § 2 en 3, blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang (hun Parlementen) en hun ((Regeringen)) die regels niet hebben gewijzigd of opgeheven. <W 1989-01-16/30, art. 67, § 2, 004; Inwerkingtreding : 1989-01-01> <<W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>> <W 2006-03-27/33, art. 2, C, 034; Inwerkingtreding : 21-04-2006>
[1 § 1bis. In afwijking van paragraaf 1 en uiterlijk tot 31 december 2019, blijven de instellingen die belast zijn met het administratief beheer en de uitbetaling van de gezinsbijslagen, tegen volledige vergoeding, belast met hun taken.
Zolang deze instellingen belast blijven met hun taken, kan noch een gemeenschap noch de Gemeenschappelijke Gemeenschapscommissie wijzigingen aan de essentiële elementen van dit administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de uitbetaling, in werking laten treden.
Tussen de inwerkingtreding van onderhavige paragraaf en het ogenblik dat alle gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie overeenkomstig het vierde lid instaan voor het administratief beheer en de uitbetalingen van de gezinsbijslagen, kunnen wijzigingen aangebracht worden aan de essentiële elementen van de modaliteiten van het administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de betaling van de gezinsbijslagen, gezamenlijk door de gemeenschappen en de gemeenschappelijke gemeenschapscommissie via een samenwerkingsakkoord na overleg met de in het eerste lid bedoelde instellingen. Deze wijzigingen zijn toepasselijk ten aanzien van de gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie die nog niet zelf instaan voor het administratief beheer en de uitbetaling.
Elke gemeenschap en de Gemeenschappelijke Gemeenschapscommissie staan vanaf 1 januari 2020, zelf of door middel van instellingen die zij oprichten of erkennen, volledig in voor het administratief beheer en de uitbetaling van de gezinsbijslagen. Een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie kan evenwel, elk wat haar betreft, beslissen om het administratief beheer en de uitbetaling van de gezinsbijslagen eerder te verzekeren door haarzelf of door instellingen die zij opricht of erkent. In dit geval notificeert de gemeenschap of de Gemeenschappelijke Gemeenschapscommissie deze beslissing aan de Federale Staat ten minste negen maanden vóór de overname. De overname gebeurt per 1 januari en ten vroegste op 1 januari 2016.
De gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie sluiten een samenwerkingsakkoord over de uitwisseling van gegevens of de centralisering ervan. In zoverre het samenwerkingsakkoord betrekking heeft op de periode vóór 1 januari 2020 is de federale overheid eveneens partij. Zolang dit samenwerkingsakkoord, niet afgesloten is, blijven de openbare instellingen bedoeld in het eerst lid instaan voor het administratief beheer van de uitwisseling en de centralisering van de gegevens.
In geval van toepassing van de derde zin van het vijfde lid, kan een koninklijk besluit, vastgesteld na overleg in de Ministerraad, bepalen welke overheidsinstelling het administratief beheer van de uitwisseling en de centralisering van de gegevens verderzet.]1
[2 § 1ter. In afwijking van § 1 en uiterlijk tot 31 december 2019, blijft de federale overheid belast, om tegen vergoeding, de persoonlijke aandelen van de rechthebbenden voor de prestaties die betrekking hebben op de bevoegdheden van de gemeenschappen op een geplafonneerde wijze te integreren in zijn maximumfactuur, behoudens wanneer één of meerdere gemeenschappen of de Gemeenschappelijke Gemeenschapscommissie het anders beslissen.
Wanneer een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie beslist om niet langer een beroep te doen op deze dienst, notificeert zij deze beslissing aan de federale overheid uiterlijk tien maanden op voorhand. Deze stopzetting gebeurt op 1 januari.
In 2014 zal deze beslissing echter genotificeerd kunnen worden aan de federale overheid tot 1 oktober.]2
(§ 2. Onverminderd het bepaalde in artikel 83, §§ 2 en 3, blijven de procedures, regelingen en feitelijke toestanden die bestaan op 1 januari 1989 voor iedere aangelegenheid bedoeld in artikel 92bis, §§ 2, 3 en 4, van kracht totdat een samenwerkingsakkoord voor die aangelegenheid is gesloten.
§ 3. De procedures bedoeld in artikel 32, §§ 1 tot 4, van de gewone wet van 9 augustus 1980 tot hervorming der instellingen, zijn van toepassing wanneer er een geschil ontstaat tengevolge van de uitlegging of de toepassing van § 2 van dit artikel. Bij gebreke van consensus in het Overlegcomité bedoeld in artikel 31 van dezelfde wet, worden de partijen geacht akkoord te gaan om hun geschil te laten beslechten door het rechtscollege bedoeld bij artikel 92bis, § 5.) <W 1989-01-16/30, art. 67, § 1, 004; Inwerkingtreding : 1989-01-01>
----------
(1)<W 2014-01-06/54, art. 44, 046; Inwerkingtreding : 01-07-2014>
(2)<W 2014-01-06/54, art. 45, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-a50af655735d41e6da80f3f0 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 95. Deze wet treedt in werking op 1 oktober 1980.
(TITEL VI. - OVERGANGSBEPALING.) <W 1988-08-08/30, art. 17, 002; Inwerkingtreding : 1988-08-23>
```

### unemployment-royal-decree-1991 p-9db4da0c8c6f2efbb0728340 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 52.<KB 1992-10-02/30, art. 4, 011; Inwerkingtreding : 01-10-1992> § 1. (De werknemer die werkloos is of wordt ingevolge een ontslag in de zin van artikel 51, § 1, tweede lid, 2°, kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 en ten hoogste 26 weken.
§ 2. De werknemer die, binnen het jaar na de gebeurtenis die aanleiding heeft gegeven tot een beslissing in toepassing van § 1 of van artikel 52bis, § 1, genomen voor de datum van de nieuwe gebeurtenis opnieuw werkloos wordt in de zin van § 1, wordt uitgesloten van het genot van de uitkeringen gedurende ten minste 8 en ten hoogste 52 weken.) <KB 2000-06-29/32, art. 2, 089; Inwerkingtreding : 01-08-2000>
§ 3. De werknemer die van het genot van uitkeringen werd uitgesloten overeenkomstig § 2, verliest het recht op uitkeringen indien hij nogmaals werkloos wordt in de zin van § 1 binnen de twee jaar na de gebeurtenis die aanleiding heeft gegeven tot de toepassing van § 1 of van artikel 52bis, § 1.
[2 De uitsluiting eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.]2
[2 Voor de toepassing van het tweede lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.]2
----------
(1)<KB 2018-01-18/19, art. 2, 276; Inwerkingtreding : 19-02-2018>
(2)<W 2025-07-18/06, art. 117, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-bd23f0e5275d4015ed91024a (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 52bis.<KB 2000-06-29/32, art. 3, 089; Inwerkingtreding : 01-08-2000> § 1. De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende ten minste 4 weken en ten hoogste 52 weken indien hij werkloos is of wordt in de zin van artikel 51, § 1, tweede lid, ten gevolge van :
1° een werkverlating;
2° een werkweigering of het zich niet aanmelden bij een werkgever;
3° het zich niet aanmelden bij de bevoegde Dienst voor Arbeidsbemiddeling en/of beroepsopleiding;
4° [2 de stopzetting of de mislukking van een individueel actieplan in de zin van artikel 51, § 1, tweede lid, 6°;]2
(5° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever [1 ...]1;
6° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de voormelde wet van 23 december 2005, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005;]1
7° (het feit als werknemer van 45 jaar of meer, geen outplacementbegeleiding te vragen waarop hij recht heeft in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002.)) <KB 2006-03-09/42, art. 3, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 15, B), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
[1 het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt.]1
[6 De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen. De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen. De beperking van het recht bestaat erin dat de werknemer enkel nog gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd, het recht op de uitkeringen behoudt. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
De in het tweede lid bedoelde vraag is onherroepelijk en dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen, ingaand de dag volgend op de dag waarop de beslissing tot uitsluiting in toepassing van het eerste lid, 1°, in toepassing van artikel 146, vierde lid, 1°, ter kennis van de werkloze is gebracht.]6
§ 2. De werknemer kan het recht op uitkeringen verliezen indien hij werkloos is of wordt ten gevolge van :
1° een werkverlating in de zin van artikel 51, § 1, tweede lid, 1°, met het opzet uitkeringen aan te vragen;
2° een werkweigering of het zich niet aanmelden bij een werkgever, in de zin van artikel 51, § 1, tweede lid, 3°, met het opzet uitkeringen te blijven genieten;
3° [2 de weigering deel te nemen of mee te werken aan een individueel actieplan in de zin van artikel 51, § 1, tweede lid, 5°]2
(4° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacement georganiseerd door de werkgever [1 ...]1, in de zin van artikel 51, § 1, tweede lid, 7°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;
5° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de voormelde wet van 23 december 2005, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005, in de zin van artikel 51, § 1, tweede lid, 8°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;]1
6° (het feit als werknemer van 45 jaar of meer, geen outplacementbegeleiding te vragen waarop hij recht heeft in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002, in de zin van artikel 51, § 1, tweede lid, 9°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten.)) <KB 2006-03-09/42, art. 4, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 15, D), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
[1 7° het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt, in de zin van artikel 51, § 1, tweede lid, 10°, met het opzet uitkeringen te kunnen genieten of te kunnen blijven genieten;]1
```

### unemployment-royal-decree-1991 p-bda56b4668a578b4f09f46c6 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
[5 8° het feit dat de niet-toeleidbare werkzoekende in de zin van artikel 27, 19°, die werkloosheidsuitkeringen of inschakelingsuitkeringen krijgt, weigert om op een positieve manier mee te werken aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.]5
De werknemer verliest het recht op uitkeringen wanneer hij opnieuw werkloos wordt in de zin van § 1 binnen het jaar na de gebeurtenis die aanleiding heeft gegeven tot een beslissing in toepassing van § 1, genomen voor de datum van de nieuwe gebeurtenis.
(De werknemer die gerechtigd is op of in aanmerking komt voor het brugpensioen en die beschikbaar moet zijn voor de algemene arbeidsmarkt verliest eveneens het recht op uitkeringen wanneer hij opnieuw werkloos wordt ingevolge de weigering van een passende dienstbetrekking in de zin van § 1, 2°, nadat reeds een beslissing werd genomen in toepassing van § 1, 2°, zonder dat daarbij artikel 53bis, § 1 werd toegepast, ongeacht de duur van de periode gelegen tussen de twee gebeurtenissen die aanleiding geven tot die beslissingen.) <KB 2006-03-09/42, art. 4, 147; Inwerkingtreding : 31-03-2006>
[6 De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.]6
[6 Voor de toepassing van het vierde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.]6
[4 § 3. De werknemer kan uitgesloten worden van het genot van de uitkeringen gedurende 4 weken indien hij werkloos is of wordt in de zin van artikel 51, § 1, tweede lid, 11°.]4
----------
(1)<KB 2009-04-22/02, art. 20, 181; Inwerkingtreding : 07-04-2009>
(2)<KB 2014-06-26/02, art. 4, 229; Inwerkingtreding : 01-07-2014>
(3)<KB 2018-01-18/19, art. 3, 276; Inwerkingtreding : 19-02-2018>
(4)<KB 2019-04-07/08, art. 2, 284; Inwerkingtreding : 29-04-2019>
(5)<KB 2019-05-06/04, art. 4, 286; Inwerkingtreding : 01-07-2019>
(6)<W 2025-07-18/06, art. 118, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-6d035117cfc1fabf4bf70f88 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 53.[1 § 1. De beslissing genomen in toepassing van de artikelen 52 of 52bis door de directeur ingevolge een ontslag of werkverlating in de zin van artikel 51, heeft uitwerking vanaf de dag waarop het werkloosheidsbureau kennis kreeg van dit feit. In geval van ontslag of werkverlating gevolgd door een uitkeringsaanvraag, wordt de datum van de uitkeringsaanvraag beschouwd als de dag waarop het werkloosheidsbureau kennis kreeg van het feit.
De beslissing heeft echter maar uitwerking te rekenen vanaf de maandag die volgt op de afgifte ter post van de brief waarbij zij ter kennis gegeven wordt aan de werkloze, wanneer deze beslissing niet genomen is binnen een termijn van één maand en tien dagen die ingaat de dag volgend op deze waarop het werkloosheidsbureau kennis kreeg van het feit, of in geval van een feit gevolgd door een uitkeringsaanvraag, bedoeld in het eerste lid, de dag volgend op deze waarop het werkloosheidsbureau het volledig dossier ontving.
In afwachting van de beslissing bedoeld in de vorige leden, kan de directeur opdracht geven tot de schorsing van de betaling van de uitkeringen vanaf de voornoemde dag van uitwerking, indien de schorsing aan de uitbetalingsinstelling ter kennis wordt gegeven in de loop van de maand waarin het werkloosheidsbureau kennis heeft gekregen van de feiten en vóór de derde werkdag die voorafgaat aan "de theoretische betaaldatum". De schorsing wordt evenwel ambtshalve opgeheven indien er geen beslissing genomen is binnen de termijn bedoeld in het tweede lid.
In afwijking tot het derde lid, indien de schorsing niet is ter kennis gegeven vóór de derde werkdag die voorafgaat aan "de theoretische betaaldatum", gaat de schorsing in :
1° indien de kennisgeving plaatsvindt binnen de drie laatste werkdagen, die voorafgaan aan "de theoretische betaaldatum" : de eerste dag van de maand die volgt op de kennisgeving;
2° indien de kennisgeving plaatsvindt buiten de periode bedoeld in punt 1° : de eerste dag van de maand van de kennisgeving.
Voor de toepassing van het derde en vierde lid geldt het volgende :
1° "de theoretische betaaldatum" is de eerste kalenderdag van de maand die volgt op de maand van de kennisgeving van de beslissing. In voorkomend geval wordt deze dag vervangen door de dag waarop de vervroegde betaling is toegelaten in toepassing van artikel 161, vierde lid;
2° de termijn van drie werkdagen omvat alle dagen behalve de zaterdagen, zondagen, feestdagen en hun vervangingsdagen.
Wanneer de werkloze, die van mening is lichamelijk of mentaal niet of niet meer geschikt te zijn voor het uitoefenen van een bepaalde dienstbetrekking, in de zin van artikel 33 van het ministerieel besluit van 26 november 1991 houdende de toepassingsregelen van de werkloosheidsreglementering, opgeroepen wordt voor een medisch onderzoek in de zin van artikel 141, wordt de termijn van één maand en tien dagen verlengd met tien dagen. Indien het medisch onderzoek in toepassing van artikel 141, tweede lid, wordt uitgesteld, wordt de termijn van één maand en tien dagen ten belope van de duur van het uitstel verlengd.
Indien het verhoor van de werkloze wordt verdaagd, wordt de termijn van één maand en tien dagen op evenredige wijze verlengd.
De beslissing bedoeld in de voorgaande leden heeft evenwel ten vroegste uitwerking na het verstrijken van de periode van zes maanden bedoeld in artikel 55, 2° of 4°, of de periode van drie maanden bedoeld in artikel 131bis, § 4.
§ 2. De beslissing, genomen in toepassing van de artikelen 52 of 52bis door de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, heeft uitwerking vanaf de eerste dag van de vierde week volgend op de week waarin de gewestinstelling de beslissing meedeelt aan de werkloze en aan de Rijksdienst.
§ 3. Wanneer meerdere in dit artikel bedoelde beslissingen, terzelfder tijd moeten ingaan, wordt de totale duur van de uitsluiting bekomen door samentelling van de periodes van uitsluiting. Wanneer een periode van uitsluiting zou moeten ingaan tijdens een andere periode van uitsluiting, gaat ze in nadat deze laatste verstreken is.
De ziekteperiode verlengt op evenredige wijze de duur van de uitsluiting op grond van de artikelen 52 en 52bis.
In afwijking van het vorige lid wordt de verlenging met de ziekteperiode evenwel beperkt tot een periode van maximaal 3 jaar berekend van datum tot datum.
De gewestinstelling bedoeld in § 2 maakt in zijn beslissing die zij aan de werkloze meedeelt, melding van de principes vermeld in het eerste en het tweede lid.]1
----------
(1)<KB 2015-07-17/06, art. 3, 242; Inwerkingtreding : 01-08-2015>
```

### unemployment-royal-decree-1991 p-3522d3b158d4ae868d796e01 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 51.<KB 2000-06-29/32, art. 1, 089; Inwerkingtreding : 01-08-2000> § 1. De werknemer die werkloos is of wordt wegens omstandigheden afhankelijk van zijn wil kan uitgesloten worden van het genot van de uitkeringen overeenkomstig de artikelen 52 tot 54.
Onder " werkloosheid wegens omstandigheden afhankelijk van de wil van de werknemer " wordt verstaan :
1° het verlaten van een passende dienstbetrekking zonder wettige reden;
2° het ontslag dat het redelijke gevolg is van een foutieve houding van de werknemer;
3° het zich zonder voldoende rechtvaardiging niet aanmelden bij een werkgever, indien de werkloze door de bevoegde Dienst voor Arbeidsbemiddeling opgeroepen werd zich bij de werkgever aan te melden, of de weigering van een passende dienstbetrekking;
4° het zich zonder voldoende rechtvaardiging niet aanmelden bij de bevoegde Dienst voor Arbeidsbemiddeling en/of beroepsopleiding, indien de [7 volledig]7 werkloze door deze dienst werd opgeroepen om zich aan te melden;
5° [2 de weigering van de werkloze deel te nemen of mee te werken aan een individueel actieplan bedoeld in artikel 27, eerste lid, 14°, hem voorgesteld door de bevoegde gewestelijke dienst voor arbeidsbemiddeling;]2
6° [2 de stopzetting of de mislukking van het in 5° bedoelde individuele actieplan ten gevolge van een foutieve houding van de werkloze;]2
(7° het feit als werknemer van 45 jaar of meer te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door de werkgever [1 ...]1 (, voor zover het aanbod geschiedt op grond van een reglementaire verplichting); <KB 2008-07-13/32, art. 1, 1°, 174; Inwerkingtreding : 01-01-2008>
8° [1 het feit als werknemer zich niet in te schrijven, wanneer hij daartoe verplicht is, binnen de termijnen bepaald krachtens artikel 34 van de wet van 23 december 2005 betreffende het generatiepact, bij een tewerkstellingscel waaraan de werkgever deelneemt of niet ingeschreven te zijn gebleven in die tewerkstellingscel gedurende de periode bepaald krachtens hetzelfde artikel 34 van de voormelde wet van 23 december 2005;]1
9° (het feit als werknemer van 45 jaar of meer, zijn werkgever niet schriftelijk in gebreke te stellen wanneer deze geen outplacementbegeleiding heeft aangeboden in toepassing van artikel 13 van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, binnen de termijnen en conform de procedure bepaald in de CAO nr. 82 gesloten in de Nationale Arbeidsraad op 10 juli 2002;)) <KB 2006-03-09/42, art. 1, 147; Inwerkingtreding : 31-03-2006> <KB 2007-03-28/30, art. 14, B), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18> <KB 2008-07-13/32, art. 1, 2°, 174; Inwerkingtreding : 01-01-2008>
[1 10° het feit te weigeren mee te werken aan of in te gaan op een aanbod tot outplacementbegeleiding georganiseerd door een tewerkstellingscel waaraan de werkgever deelneemt;]1
[5 11° - het zich niet hebben ingeschreven als werkzoekende binnen een periode van twee maand te rekenen vanaf :
a) de dag waarop de werknemer gedurende de opzeggingstermijn minstens gedeeltelijk vrijgesteld werd van prestaties;
b) de dag van aanvang van de periode, gedekt door de vergoeding die in toepassing van artikel 46, § 1, eerste lid, 5° of 7°, als loon wordt beschouwd;]5
[6 12° het feit dat de niet-toeleidbare werkzoekende in de zin van artikel 27, 19°, die werkloosheidsuitkeringen of inschakelingsuitkeringen krijgt, weigert om op een positieve manier mee te werken aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.]6
De bepalingen inzake werkverlating en ontslag zijn niet van toepassing :
1° wanneer de werknemer vóór zijn uitkeringsaanvraag een nieuwe dienstbetrekking heeft uitgeoefend gedurende ten minste [4 dertien]4 weken;
2° [9 wanneer de werknemer een passende dienstbetrekking heeft verlaten en hem in toepassing van artikel 55, 2° of 4°, gedurende een periode van ten minste zes maanden geen uitkering werd toegekend]9, op voorwaarde dat de werknemer aantoont dat zijn voormalige werkgever niet bereid is hem opnieuw tewerk te stellen.
[1 ...]1.
```

### unemployment-royal-decree-1991 p-f160718850a5fbc60d2b2d9e (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
(Voor de toepassing van het tweede lid, 8° worden tewerkstellingsperiodes gelijkgesteld met een periode van inschrijving in de tewerkstellingscel.) <KB 2007-03-28/30, art. 14, D), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
(In afwijking van het tweede lid, 9° [1 ...]1 wordt de werknemer niet beschouwd als werkloos afhankelijk van zijn wil indien hij het bewijs levert dat hij onmiddellijk na het einde van zijn arbeidsovereenkomst het werk heeft hervat als loontrekkende bij een nieuwe werkgever of als zelfstandige voor rekening van een opdrachtgever gedurende een ononderbroken periode van minstens twee maanden, gerekend van datum tot datum.
Voor de toepassing van het vorige lid wordt verstaan onder :
1° nieuwe werkgever : iedere werkgever andere dan de werkgever die de vorige arbeidsovereenkomst heeft beëindigd of dan een werkgever behorend tot de technische bedrijfseenheid, zoals bedoeld in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven en in de uitvoeringsbesluiten van deze wet, waartoe die werkgever behoort die de vorige arbeidsovereenkomst heeft beëindigd;
2° opdrachtgever : iedere opdrachtgever andere dan de werkgever die de vorige arbeidsovereenkomst heeft beëindigd of dan een werkgever behorend tot de technische bedrijfseenheid, zoals bedoeld in artikel 14 van de wet van 20 september 1948 houdende organisatie van het bedrijfsleven en in de uitvoeringsbesluiten van deze wet, waartoe die werkgever behoort die de vorige arbeidsovereenkomst heeft beëindigd.) <KB 2007-03-28/30, art. 14, E), 162; Inwerkingtreding : 06-04-2007; zie ook art. 18>
(Achtste lid opgeheven) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
Voor de toepassing van het tweede lid, 7° en 9° [1 ...]1 wordt onder outplacementbegeleiding verstaan de outplacementbegeleiding op kosten van de onderneming die minstens voldoet aan de normen van de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002, gesloten in de Nationale Arbeidsraad en algemeen verbindend verklaard bij koninklijk besluit van 20 september 2002.
[1 Voor de toepassing van het tweede lid, 10° wordt onder outplacementbegeleiding verstaan de outplacementbegeleiding bedoeld in artikel 6 van het koninklijk besluit van 9 maart 2006 betreffende het activerend beleid bij herstructureringen.]1
Voor de toepassing van het tweede lid, 8° [1 en 10°, en het achtste]1 en het laatste lid wordt onder tewerkstellingscel verstaan de tewerkstellingscel zoals bedoeld in Titel IV, hoofdstuk 5, activerend beleid bij herstructureringen, van de wet van 23 december 2005 betreffende het generatiepact.
[5 De in het tweede lid, 11°, bedoelde periode van twee maanden wordt verlengd met het aantal dagen dat begrepen is in :
1° een werkhervatting als loontrekkende of in een beroep waardoor de werknemer niet onder de sociale zekerheid, sector werkloosheid, valt;
2° een arbeidsongeschiktheid in de zin van de wetgeving op de verplichte verzekering voor geneeskundige verzorging en uitkeringen;
3° een uitputting van betaalde vakantie waarop de werknemer aanspraak kan maken;
4° een voorlopige hechtenis of vrijheidsberoving.]5
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
(...) <KB 2008-07-13/32, art. 1, 3°, 174; Inwerkingtreding : 01-01-2008>
[2 Een opleiding voorgesteld in de tewerkstellingscel, een beroepsopleiding [8 , de uitnodiging om deel te nemen aan een informatiesessie over de Samenlevingsdienst bedoeld in de wet van 15 mei 2024 tot invoering van een Samenlevingsdienst, door de bevoegde dienst voor arbeidsbemiddeling aan de jongere die, op het tijdstip van de uitnodiging, tussen de 18 en de 25 jaar oud is en is ingeschreven als werkzoekende sinds minstens 2 kalenderjaren]8 en een opleiding in een andere landstaal worden voor de toepassing van dit artikel gelijkgesteld met een betrekking.]2
§ 2. [3 Na advies van het beheerscomité bepaalt de Minister :
1° de criteria van de passende dienstbetrekking;
```

### unemployment-royal-decree-1991 p-022fba141e97389b000c39a9 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
2° de procedure welke door de Rijksdienst dient te worden gevolgd in geval van betwisting over de lichamelijke of mentale geschiktheid van de werknemer om een dienstbetrekking uit te oefenen.
De werknemer die geschikt wordt verklaard conform de procedure bedoeld in 2°, of conform de procedure die toepasselijk is bij de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instelling bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen, wordt naargelang het geval beschouwd als werkloze wegens omstandigheden afhankelijk van zijn wil in de zin van § 1, tweede lid, 1° of 3°.
De werknemer die conform de procedure die toepasselijk is bij de gewestinstelling die ingevolge artikel 6, § 1, IX, 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen bevoegd is voor het controleren van de passieve beschikbaarheid van werklozen als arbeidsgeschikt wordt beschouwd in de zin van artikel 60, wordt beschouwd als werkloze wegens omstandigheden afhankelijk van zijn wil in de zin van § 1, tweede lid, 7°.]3
----------
(1)<KB 2009-04-22/02, art. 19, 181; Inwerkingtreding : 07-04-2009>
(2)<KB 2014-06-26/02, art. 3, 229; Inwerkingtreding : 01-07-2014>
(3)<KB 2015-07-17/06, art. 2, 242; Inwerkingtreding : 01-08-2015>
(4)<KB 2018-01-18/19, art. 1, 276; Inwerkingtreding : 19-02-2018>
(5)<KB 2019-04-07/08, art. 1, 284; Inwerkingtreding : 29-04-2019>
(6)<KB 2019-05-06/04, art. 3, 286; Inwerkingtreding : 01-07-2019>
(7)<KB 2022-09-18/01, art. 1, 307; Inwerkingtreding : 01-09-2022>
(8)<KB 2024-07-09/13, art. 1, 322; Inwerkingtreding : 02-08-2024>
(9)<W 2025-07-18/06, art. 116, 329; Inwerkingtreding : 01-03-2026>
```

### programme-act-2025-07-18 p-3c5cee74ff3fcd54e58f86b9 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 207. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
In afwijking van het vorige lid, treden de afdelingen 1 tot 3 slechts in werking vanaf 1 maart 2026.
In afwijking van de vorige leden, treedt artikel 151 in werking vanaf 1 januari 2026.
```

### programme-act-2025-07-18 p-8349ff01b7b8f63703482921 (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 208. Artikel 118, 1°, is van toepassing in geval van het verlaten van een passende dienstbetrekking na 28 februari 2026.
```

### programme-act-2025-07-18 p-4de7135462e293a6ead7e7a4 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 209. De jonge werknemer die is toegelaten tot het recht op inschakelingsuitkeringen vóór 1 maart 2026 en wiens einddatum van het recht op inschakelingsuitkeringen gelegen is na 30 juni 2025, behoudt zijn recht tot de einddatum zoals vastgesteld overeenkomstig artikel 63 van het voormelde koninklijk besluit van 25 november 1991, zoals van toepassing tot 28 februari 2026.
Voor de jonge werknemer bedoeld in het eerste lid en in afwijking van dat lid, dooft het recht op inschakelingsuitkeringen uit ten laatste op 31 december 2025.
Wanneer voor de jonge werknemer bedoeld in het eerste lid, als gevolg van de toepassing van het tweede lid, de periode tussen de datum van de eerste toelating tot het recht op inschakelingsuitkeringen en de datum waarop het recht eindigt, minder dan 12 maanden bedraagt, dooft het recht evenwel uit 12 maanden na de datum van de eerste toelating.
```

### programme-act-2025-07-18 p-1cfe11039c3103b368e30d37 (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 117. In artikel 52, § 3, van hetzelfde koninklijk besluit, vervangen bij koninklijk besluit van 2 oktober 1992 en gewijzigd bij koninklijk besluit van 18 januari 2018, worden de volgende wijzingen aangebracht:
1° het tweede lid wordt vervangen als volgt:
"De uitsluiting eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.";
2° het derde lid wordt vervangen als volgt:
"Voor de toepassing van het tweede lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.".
```

### programme-act-2025-07-18 p-04b99fcf9255da731af3644c (cited by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 118. In artikel 52bis van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 2 oktober 1992, vervangen bij koninklijk besluit van 29 juni 2000, en laatstelijk gewijzigd bij koninklijk besluit van 6 mei 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt aangevuld met drie leden die luiden als volgt:
"De beslissing tot uitsluiting voorzien in het eerste lid, 1°, kan, op vraag van de werknemer eenmalig worden vervangen door een beperking van het recht op uitkeringen. De werknemer moet daartoe op het ogenblik van de werkverlating een beroepsverleden van minstens 3120 arbeidsdagen en gelijkgestelde dagen aantonen. De beperking van het recht bestaat erin dat de werknemer enkel nog gedurende een periode van maximaal zes maanden, te rekenen vanaf de datum waarop na de werkverlating het recht op uitkeringen wordt gevraagd, het recht op de uitkeringen behoudt. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
Voor de werkloze die gedurende de eerste drie maanden van de periode waarvoor de uitkeringen in toepassing van het voorgaande lid werden toegekend, een opleiding in een knelpuntberoep heeft aangevat, en onder de voorwaarde dat deze opleiding succesvol wordt voleindigd, wordt het recht op uitkeringen éénmalig met maximaal zes maanden verlengd. Die periode van zes maanden wordt, in voorkomend geval, beperkt tot de periode waarvoor in toepassing van de artikelen 63, § 2, of 114, § 1, het recht op uitkeringen is verworven.
De in het tweede lid bedoelde vraag is onherroepelijk en dient door het werkloosheidsbureau te worden ontvangen binnen een termijn van dertig dagen, ingaand de dag volgend op de dag waarop de beslissing tot uitsluiting in toepassing van het eerste lid, 1°, in toepassing van artikel 146, vierde lid, 1°, ter kennis van de werkloze is gebracht.";
2° in paragraaf 2 wordt het vierde lid vervangen als volgt:
"De uitsluiting bedoeld in de voorgaande leden eindigt pas wanneer de werknemer opnieuw voldoet aan de toelaatbaarheidsvoorwaarden voorzien in de artikelen 30 of 33.";
3° in paragraaf 2 wordt het vijfde lid vervangen als volgt:
"Voor de toepassing van het vierde lid wordt nochtans geen rekening gehouden met de arbeidsdagen en gelijkgestelde dagen, die voorafgaan aan de gebeurtenis die tot de toepassing van deze paragraaf aanleiding gaf.".
```

### programme-act-2025-07-18 p-a987f09d0f8c94e4846be11d (context by lk-cc8ee435-4894-407d-942e-a2125643734b)

```text
Art. 119. In artikel 53bis van hetzelfde koninklijk besluit, ingevoegd bij koninklijk besluit van 29 juni 2000 en gewijzigd bij koninklijk besluit van 17 juli 2015, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden "en voor zover artikel 52bis, § 2, niet van toepassing is" ingevoegd tussen de woorden "artikel 51" en het woord "kan";
2° in paragraaf 2, worden de woorden "en voor zover artikel 52bis, § 2, niet van toepassing is," ingevoegd tussen de woorden "artikel 51" en het woord "kan".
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

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb)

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

### social-security-act-1969 p-07a31f6a647d23be01194a45 (context by lk-d2d29385-e7e0-4b73-afc3-e60fb1dbccfb; excerpt; retrieve the complete passage with source.passages)

```text
Voor de toepassing van diezelfde bepaling wordt beschouwd geen schuldenaar te zijn ten overstaan van een Fonds voor bestaanszekerheid, de werkgever :
- die valt onder bevoegdheid van het paritair comité voor het bouwbedrijf (PC 124);
- waarvan alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van de Patronale Dienst voor Organisatie voor Kontrole van de Bestaanszekerheidsstelsels (PDOK), hetzij doordat die gegevens ter beschikking zijn via de Kruispuntbank voor Sociale Zekerheid nadat ze door de werkgever via de Multifunctionele Aangifte (DmfA) aan de RSZ zijn toegezonden en door deze laatste gevalideerd, hetzij doordat de werkgever, die niet aan de DmfA is onderworpen, de vereiste aangiftes aan de PDOK heeft bezorgd;
- die niet meer dan 70,00 EUR verschuldigd is als verschuldigde bijdrage voor de financiering van de getrouwheids- en weerverletzegels.]11
[5 [11 § 3/2.]11 Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 3 eerste en tweede lid, niet of niet volledig werd verricht, zullen [8 de opdrachtgever,]8 de aannemer bedoeld in § 7, eerste lid, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventue
[... 418 more characters]
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987 p-e5de4690e307dfe89bd5fd83 (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-1be59d853ac438320f9e79d5 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
Art. 8ter. [1 � 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1� de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2� door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
� 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comit� voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
� 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anci�nniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comit� voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comit� voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
� 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
� 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### nar-cao-108-temporary-work-coordinated p-1665b32ff343c23563a0ccf7 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 1. Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor
uitzendarbeid bij eenzelfde gebruiker, die elk een looptijd van vierentwintig uur niet overschrijden, en die
elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag en/of door de gewone in-
activiteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers
waartoe de uitzendkracht behoort.
```

### nar-cao-108-temporary-work-coordinated p-a4066e06c352bcce4773202e (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 2. Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de
nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden bewezen
door de gebruiker.
[§ 3. De nood aan flexibiliteit wordt door de gebruiker bewezen voor zover en in de mate dat het werkvolume
bij de gebruiker afhankelijk is van externe factoren of het werkvolume sterk fluctueert of gekoppeld is
aan de aard van de opdracht.]1
Commentaar
Het begrip "gewone inactiviteitsdag", bedoeld in § 1, zoals het al is opgenomen in artikel 6 van de wet van 4
januari 1974 betreffende de feestdagen, heeft volgens het arrest van het Hof van Cassatie van 22 september 1980
betrekking op de inactiviteitsdagen die eigen zijn aan de arbeidsregeling die van toepassing is in de onderneming
of in een van de afdelingen van de onderneming, en niet op de gewone inactiviteitsdagen die eigen zijn aan de
arbeidsregeling die voor elke werknemer individueel geldt.
Afdeling II - Informatieverstrekking, raadpleging en betwistingen
Onderafdeling I - Gebruiker met een ondernemingsraad of een vakbondsafvaardiging
[Artikel 34
```

### nar-cao-108-temporary-work-coordinated p-37146261ce389e1db803172b (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 1. De ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging, wordt elk
semester door de gebruiker geïnformeerd over het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid.
1
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 1).
cao 108/17. 24.07.2018
In dit kader wordt één keer bij het begin van elk semester volgende informatie van het afgelopen semester
ter beschikking gesteld van de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vak-
bondsafvaardiging, ongeacht de concrete datum van het sociaal overleg:
1° Gedetailleerde informatie over het gebruik van opeenvolgende dagcontracten:
- Het aantal opeenvolgende dagcontracten in voorgaand semester
- Het aantal uitzendkrachten dat in voorgaand semester met een opeenvolgend dagcontract werd te-
werkgesteld.
2° Het door de gebruiker volgens artikel 33 aan te leveren bewijs voor de nood aan flexibiliteit om ge-
bruik te maken van opeenvolgende dagcontracten, wordt statistisch onderbouwd en kan aangevuld
worden met elementen die aantonen dat de gebruiker alternatieven heeft onderzocht voor het gebruik
van opeenvolgende dagcontracten.
3° Op uitdrukkelijk verzoek van de werknemersvertegenwoordigers van de ondernemingsraad, of bij ont-
stentenis, de vakbondsafvaardiging, worden deze geïnformeerd over het aantal uitzendkrachten per
schijf van opeenvolgende dagcontracten.
```

### nar-cao-108-temporary-work-coordinated p-e0a8e7dc3ebd6aace781b787 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 3. Indien het beroep op uitzendarbeid de bij de vorige paragraaf bedoelde globale termijn van achttien
maanden overschrijdt of de termijnen overschrijdt die krachtens de bij dezelfde paragraaf bedoelde pro-
cedure verkort zijn, moet de procedure bedoeld bij artikel 5, § 2 van deze overeenkomst worden nage-
leefd.
Voor de toepassing van die procedure is de in artikel 5 bedoelde werkgever de gebruiker.
Commentaar
Voor de toepassing van dit artikel dient in herinnering te worden gebracht :
- eensdeels dat, overeenkomstig artikel 21 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de
uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, de uitzendbureaus
alleen dan uitzendkrachten ter beschikking van gebruikers mogen stellen en deze alleen dan uitzendkrachten
mogen tewerkstellen wanneer het gaat om de uitvoering van een in artikel 1 van die wet bedoelde of
toegelaten tijdelijke arbeid;
- anderdeels dat, wanneer een beroep wordt gedaan op uitzendarbeid om te beantwoorden aan een tijdelijke
vermeerdering van werk voor een periode die zes maanden, mogelijk te verlengen met twaalf maanden,
overschrijdt, de procedure van artikel 5, § 2 van deze overeenkomst van toepassing is.
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met twaalf maanden is
ingegeven door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van
zes maanden tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling
uitzendarbeid voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-250f2dee20ae3823a1c11069 (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
Artikel 11
Wanneer de uitzendarbeid betrekking heeft op ondernemingen die ressorteren onder het paritair comité nr. 124
voor het bouwbedrijf, moeten de navolgende bijzondere voorwaarden en modaliteiten in acht worden genomen
wat de duur en de procedure van die tijdelijke arbeid betreft.
```

### nar-cao-108-temporary-work-coordinated p-3f42e6502d22a659f9a8bdda (cited by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 1. Tussen het uitzendbureau en de uitzendkracht kan er geen dagcontract voor uitzendarbeid worden
gesloten.
```

### nar-cao-108-temporary-work-coordinated p-b0b869de6fdacfd6e283e798 (context by lk-d5f1d418-7564-4529-bf2d-5db80521a4df)

```text
§ 2. In geval van tijdelijke vermeerdering van werk mag de duur van de tewerkstelling van de uitzendkracht
in de bouwsector in hetzelfde bouwbedrijf geen zes maanden overschrijden.
cao 108/9. 24.07.2018
```

### unemployment-royal-decree-1991 p-38184e3c1e59d60eb11b386a (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 36sexies.[1 De werkzoekende van wie het recht op inschakelingsuitkeringen in toepassing van artikel 63 is vervallen, krijgt recht op beschermingsuitkeringen als hij ten laatste op het moment waarop het recht op inschakelingsuitkeringen vervalt, voldoet aan de volgende voorwaarden :
1° hij heeft een specifiek of aangepast begeleidingstraject gevolgd zoals vermeld in artikel 58, § 1, derde lid, 1° of 2°, met minstens een functionele balans, evenals acties, indien nodig intensieve acties, gericht op het verminderen van de impact van de factoren die de integratie op de arbeidsmarkt belemmeren of op het bevorderen van de socioprofessionele inschakeling;
2° hij werd in de loop of na afloop van het traject bedoeld in 1°, geïdentificeerd en erkend als niet-toeleidbare werkzoekende in de zin van artikel 27, 19°;
3° hij werkt op een positieve manier mee aan de specifieke begeleidingsacties die zijn aangepast aan zijn statuut van niet-toeleidbare werkzoekende en die de bevoegde gewestelijke dienst voor arbeidsbemiddeling hem voorstelt.
In afwijking van artikel 42, kan de werkzoekende bedoeld in het eerste lid na een onderbreking van de vergoeding opnieuw recht hebben op beschermingsuitkeringen als op het moment van de uitkeringsaanvraag de volgende voorwaarden zijn vervuld :
1° hij heeft in de periode van drie jaar vóór zijn uitkeringsaanvraag minstens één beschermingsuitkering gekregen;
2° hij voldoet opnieuw aan de voorwaarden in het eerste lid, 1° tot 3°;
3° hij werd niet eerder uitgesloten van het recht op beschermingsuitkeringen in toepassing van artikel 63bis, tweede lid, 2°.]1
----------
(1)<KB 2019-05-06/04, art. 2, 286; Inwerkingtreding : 01-07-2019>
Art. 36sexies_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 56, 273; Inwerkingtreding : 01-01-2018>
Art. 36sexies_WAALS_GEWEST.
<Opgeheven bij DWG 2017-02-02/24, art. 28, 268; Inwerkingtreding : 01-07-2017>
Art. 36sexies_DUITSTALIGE_GEMEENSCHAP.
<Opgeheven bij DDG 2016-04-25/10, art. 34,1°, 252; Inwerkingtreding : 01-07-2016>
Art. 36sexies_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven door ORD 2016-03-10/16, art. 19, 250; Inwerkingtreding : 01-01-2018>
Onderafdeling 3. - Arbeids- en gelijkgestelde dagen.
```

### unemployment-royal-decree-1991 p-630609f8f0500581af69a94f (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 37.§ 1. (Voor de toepassing van [7 dit besluit]7 worden als arbeidsprestaties in aanmerking genomen de normale werkelijke arbeid en de meerprestaties zonder inhaalrust verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming waarvoor gelijktijdig :
) <KB 2001-06-10/60, art. 62, 097; Inwerkingtreding : 01-01-2003>
1° een loon werd betaald dat ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik;
2° op het uitbetaalde loon de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht.
[1 Als de loon- en arbeidstijdgegevens op globale wijze per kwartaal worden meegedeeld aan de dienst bevoegd voor de inning van de bijdragen voor sociale zekerheid, en als de ligging van de arbeidsprestaties en het ermee overeenstemmend loon binnen een kwartaal niet kan worden vastgesteld, worden de arbeidsprestaties en het ermee overeenstemmend loon die gelegen zijn in het kwartaal waarin een referteperiode aanvangt en/of waarin de referteperiode eindigt, geacht gelegen te zijn in de referteperiode.]1
[6 ...]6
Na advies van het beheerscomité bepaalt de Minister:
1° volgens welke regelen de arbeidsprestaties in arbeidsdagen worden omgezet;
2° onder welke voorwaarden de krachtens het eerste lid, 1°, uitgesloten arbeidsprestaties in aanmerking komen wanneer het loon wordt geregulariseerd;
3° (onder welke voorwaarden de krachtens het eerste lid, 1°, uitgesloten arbeidsprestaties in aanmerking komen wanneer het loon niet kan worden geregulariseerd ingevolge het in gebreke blijven van de gewezen werkgever;) <KB 2007-03-01/31, art. 1, 161; Inwerkingtreding : 01-01-2006>
4° onder welke voorwaarden de inhoudingen voor de sociale zekerheid geacht worden te zijn verricht;
5° onder welke voorwaarden de regularisaties van bijdragen voor de sociale zekerheid, die nodig zijn wegens der ontoereikendheid of het ontbreken van de verschuldigde bijdragen, in aanmerking kunnen worden genomen.
§ 2. [4 De in het buitenland verrichte arbeid komt slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[5 § 2/1. [7 ...]7]5
§ 3. [3 Voor de toepassing van de vorige paragrafen wordt de vergoeding ontvangen door de leerling in het kader van een leerovereenkomst niet beschouwd als een loon dat voldoet aan § 1, 1°.]3
§ 4. In afwijking van § 1 komen de arbeidsprestaties van een diamantbewerker niet in aanmerking indien zij verricht werden in een werkplaats die niet is aangenomen overeenkomstig het koninklijk besluit van 17 april 1970 betreffende de aanneming van de werkplaatsen van de diamantnijverheid.
----------
(1)<KB 2012-07-23/01, art. 2, 206; Inwerkingtreding : 01-11-2012>
(2)<KB 2014-02-07/08, art. 2, 224; Inwerkingtreding : 01-04-2014>
(3)<KB 2014-07-01/09, art. 4, 237; Inwerkingtreding : 01-07-2015>
```

### unemployment-royal-decree-1991 p-ad824186f22202cae0ad4d51 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
(4)<KB 2016-09-11/03, art. 2, 255; Inwerkingtreding : 01-10-2016>
(5)<KB 2018-12-12/04, art. 1, 282; Inwerkingtreding : 01-01-2019>
(6)<KB 2022-07-30/10, art. 2, 305; Inwerkingtreding : 01-10-2022>
(7)<W 2025-07-18/06, art. 107, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-91ca336f898d1309dc37b3c6 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 38.§ 1. [7 Voor de toepassing van dit besluit worden met arbeidsdagen gelijkgesteld:
1° de dagen wettelijke vakantie en de dagen vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, indien ze aanleiding hebben gegeven tot betaling van vakantiegeld, alsook de dagen gedekt door vakantiegeld gelegen in een periode van volledige werkloosheid;
2° de feest- of vervangingsdagen waarvoor door de werkgever een loon werd betaald;
3° de dagen van arbeidsongeschiktheid met gewaarborgd loon tweede week en de dagen van arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de collectieve arbeidsovereenkomsten nr. 12bis of nr. 13bis;
4° de dagen inhaalrust;
5° de niet gepresteerde dagen gelegen in een arbeidsovereenkomst en waarvoor een loon werd uitbetaald dat in toepassing van artikel 37, § 1, ten minste gelijk is aan het minimumloon vastgesteld door een wets- of reglementsbepaling of een collectieve arbeidsovereenkomst die de onderneming bindt of, bij gebreke daaraan, door het gebruik en waarop de voorgeschreven inhoudingen voor de sociale zekerheid, met inbegrip van de sector werkloosheid, werden verricht;
6° de dagen waarvoor de werknemer een moederschapsuitkering geniet, de periode van arbeidsverbod bedoeld in artikel 39, tweede lid, van de arbeidswet van 16 maart 1971 of de dagen in het kader van het vaderschaps- of het adoptieverlof bedoeld in artikel 30, § 2, of 30ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
7° de dagen staking, de dagen lock-out en de dagen tijdelijke werkloosheid ingevolge staking of lock-out;
8° de dagen van uitoefening van de functie van rechter in sociale zaken;
9° de dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen;
10° de dagen waarvoor een uitkering als tijdelijk werkloze bedoeld in artikel 27, 2°, a), werd toegekend.
De met arbeidsdagen gelijkgestelde dagen worden in dezelfde mate in aanmerking genomen en op dezelfde wijze berekend als de arbeidsdagen die eraan voorafgaan.]7
§ 2. [4 De dagen waarop de werknemer niet in staat is geweest zijn arbeid in het buitenland te verrichten ten gevolge van een situatie bedoeld in § 1, komen slechts in aanmerking binnen de grenzen van bilaterale en internationale verdragen en voor zover de werknemer, na de in het buitenland verrichte arbeid, tijdvakken van arbeid als loontrekkende heeft vervuld krachtens de Belgische regeling gedurende ten minste drie maanden.]4
[6 § 2/1. [7 ...]7]6
[3 § 3. [7 ...]7]3
----------
(1)<KB 2010-08-18/17, art. 1, 193; Inwerkingtreding : 08-05-2007>
(2)<KB 2012-10-24/03, art. 1, 208; Inwerkingtreding : 01-11-2012>
(3)<KB 2014-07-08/13, art. 2, 233; Inwerkingtreding : 01-01-2015>
(4)<KB 2016-09-11/03, art. 3, 255; Inwerkingtreding : 01-10-2016>
```

### unemployment-royal-decree-1991 p-145af015f50c2b846f46d071 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
(5)<KB 2017-10-08/07, art. 3, 270; Inwerkingtreding : 16-11-2017>
(6)<KB 2018-12-12/04, art. 2, 282; Inwerkingtreding : 01-01-2019>
(7)<W 2025-07-18/06, art. 108, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-66a1ec8a420b5b91584dcf33 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 40.
<Opgeheven bij W 2025-07-18/06, art. 110, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-a48d7b463b579f023ff88acf (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 41.[1 In afwijking van artikel 38, komen de dagen waarvoor een werkloosheidsuitkering in toepassing van artikel 108 werd toegekend, niet in aanmerking om in toepassing van artikel 30 toegelaten te worden tot het recht op werkloosheidsuitkeringen.]1
----------
(1)<W 2025-07-18/06, art. 111, 329; Inwerkingtreding : 01-03-2026>
Afdeling 2. - Vrijstelling van wachttijd.
```

### unemployment-royal-decree-1991 p-a1ce8706e68be2c9c2d54e9d (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 42.[1 De werknemer die opnieuw uitkeringen aanvraagt als volledig werkloze, is vrijgesteld van de wachttijd en kan opnieuw toegelaten worden tot het stelsel waarin hij laatst werd vergoed, indien hij een uitkeringsaanvraag verricht tijdens de periode waarin hij recht op uitkeringen heeft in toepassing van artikel 63, § 2, of artikel 114, in voorkomend geval verlengd in toepassing van artikel 63, § 3, of artikel 116, §§ 1 en 2.]1
----------
(1)<W 2025-07-18/06, art. 112, 329; Inwerkingtreding : 01-03-2026>
```

### unemployment-royal-decree-1991 p-fc3a9502768c8b100693f879 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 38bis.
<Opgeheven bij W 2025-07-18/06, art. 109, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Overgang naar een andere uitkering.
```

### unemployment-royal-decree-1991 p-73df3713619ef354e1a36938 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 107. (De deeltijdse werknemer met behoud van rechten, niet bedoeld in artikel 106, kan in geval van tijdelijke werkloosheid uitkeringen genieten voor de uren van tijdelijke werkloosheid.) <KB 1995-11-22/31, art. 35, 051; Inwerkingtreding : 01-01-1996>
Het aantal uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 6) / S
Wanneer de decimale breuk van het bekomen resultaat minder dan 0,25 bedraagt, wordt het resultaat naar de lagere eenheid afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,25 zonder 0,75 te bereiken, wordt het resultaat naar 0,50 afgerond; wanneer die breuk gelijk is aan of meer bedraagt dan 0,75, wordt het resultaat naar de hogere eenheid afgerond.
```

### unemployment-royal-decree-1991 p-4b3fd2bdf70af1226cbb3f35 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 108. De vrijwillig deeltijdse werknemer kan in geval van tijdelijke werkloosheid halve uitkeringen genieten voor de uren van tijdelijke werkloosheid.
Het aantal halve uitkeringen wordt per maand bekomen door toepassing van de formule:
(P x 12) / S
De decimale breuk van het bekomen resultaat wordt hetzij naar de hogere, hetzij naar de lagere eenheid afgerond, naargelang zij al dan niet 0,50 bereikt.
```

### unemployment-royal-decree-1991 p-b411e7b8c53a3c70aa0db990 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 108bis.
<Opgeheven bij W 2025-07-18/06, art. 166, 329; Inwerkingtreding : 01-03-2026>
Onderafdeling 4. - Bijzondere bepalingen.
```

### unemployment-ministerial-decree-1991 p-3654ebd1fdee8e8983b1961d (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 6.[1 De lijst van diploma's en getuigschriften en attesten bedoeld in [2 artikel 36, § 1, eerste lid, 2°, c)]2 van het koninklijk besluit, is opgenomen als bijlage bij dit besluit.]1
----------
(1)<MB 2015-09-23/06, art. 1, 107; Inwerkingtreding : 01-09-2015>
(2)<W 2025-07-18/06, art. 193, 134; Inwerkingtreding : 01-03-2026>
HOOFDSTUK V. - Bepalingen ter uitvoering van artikel 37 van het koninklijk besluit, betreffende de toelaatbaaheidsvoorwaarden.
Afdeling I. - Berekening van arbeidsdagen en gelijkgestelde dagen.
Onderafdeling I. - Algemene regelen.
```

### unemployment-ministerial-decree-1991 p-da09357910d233b4492d5997 (cited by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 7. (Voor een ononderbroken voltijdse tewerkstelling gedurende een volledig kwartaal worden 78 arbeidsdagen in rekening gebracht.
In de gevallen niet bedoeld in het eerste lid wordt voor een voltijdse tewerkstelling het aantal arbeidsdagen bekomen door toepassing van de volgende formule :
A/R x 6, waarbij
A overeenstemt met het aantal dagen waarop arbeidsprestaties werden verricht overeenkomstig artikel 37 van het koninklijk besluit
R overeenstemt met de gemiddelde wekelijkse arbeidsduur uitgedrukt in dagen,
en waarbij het aldus bekomen aantal dagen gemiddeld per kwartaal 78 niet mag overschrijden.
Voor een deeltijdse tewerkstelling wordt het aantal arbeidsdagen bekomen door het aantal arbeidsuren te delen door één zesde van deze van de maatpersoon. Het bekomen quotiënt wordt afgerond naar de hogere eenheid. Het aldus bekomen aantal dagen mag echter gemiddeld per kwartaal 78 niet overschrijden.
Wordt toepassing gemaakt van de bepaling van artikel 37, § 1, tweede lid, van het koninklijk besluit, dan mag het aantal dagen dat in rekening wordt gebracht voor het kwartaal waarin de referteperiode aanvangt, niet meer bedragen dan het aantal dagen berekend vanaf de dag waarop de referteperiode aanvangt tot de laatste dag van het betreffende kwartaal, met uitsluiting van de zondagen.) <MB 2003-01-10/34, art. 1, 061; Inwerkingtreding : 01-07-2006>
Voor de toepassing van dit artikel wordt onder arbeidsuren verstaan de uren waarmee rekening werd gehouden voor de berekening van de bijdragen voor de sociale zekerheid, sector werkloosheid.
(Lid 4 opgeheven) <MB 2001-06-14/34, art. 1, 053; Inwerkingtreding : 01-01-2001>
```

### unemployment-ministerial-decree-1991 p-8b6a0c31386ce5dd72746892 (context by lk-dd6ff8da-5af0-4b61-9ba5-da6c7370e6cf)

```text
Art. 8. <MB 2003-01-10/34, art. 2, 061; Inwerkingtreding : 01-07-2006> Voor de vrijwillig deeltijdse werknemer wordt het aantal halve arbeidsdagen bekomen door het aantal dagen berekend overeenkomstig deze afdeling te vermenigvuldigen met twee. Het aldus bekomen aantal halve arbeidsdagen mag echter gemiddeld per kwartaal 78 niet overschrijden.
Onderafdeling II. - Bijzondere regelen.
```

